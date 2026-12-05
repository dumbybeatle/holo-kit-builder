-- M1: minimal multi-tenancy (organizations + members). NOT APPLIED until owner approval.
-- owner_id / user_id are plain UUIDs (auth user ids) without FK to auth.users, per project rule.

CREATE TABLE public.organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 120),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.organization_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
  user_id uuid NOT NULL,
  role text NOT NULL CHECK (role IN ('owner','editor','viewer')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (organization_id, user_id)
);
CREATE INDEX organization_members_user_idx ON public.organization_members (user_id);

-- No DELETE on organizations in M1: removal will be handled later via archiving.
GRANT SELECT, INSERT, UPDATE ON public.organizations TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.organization_members TO authenticated;
GRANT ALL ON public.organizations TO service_role;
GRANT ALL ON public.organization_members TO service_role;
REVOKE ALL ON public.organizations FROM anon;
REVOKE ALL ON public.organization_members FROM anon;
REVOKE ALL ON public.organizations FROM PUBLIC;
REVOKE ALL ON public.organization_members FROM PUBLIC;

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_org_member(_org_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.organization_members
                 WHERE organization_id = _org_id AND user_id = auth.uid())
$$;

CREATE OR REPLACE FUNCTION public.has_org_role(_org_id uuid, _role text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.organization_members
                 WHERE organization_id = _org_id AND user_id = auth.uid() AND role = _role)
$$;

REVOKE EXECUTE ON FUNCTION public.is_org_member(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.has_org_role(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_org_member(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_org_role(uuid, text) TO authenticated;

-- Owner becomes an 'owner' member automatically; owner_id is immutable.
CREATE OR REPLACE FUNCTION public.organizations_after_insert()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.organization_members (organization_id, user_id, role)
  VALUES (NEW.id, NEW.owner_id, 'owner');
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.organizations_after_insert() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.organizations_before_update()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.owner_id IS DISTINCT FROM OLD.owner_id OR NEW.id IS DISTINCT FROM OLD.id THEN
    RAISE EXCEPTION 'owner_id and id are immutable';
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.organizations_before_update() FROM PUBLIC, anon, authenticated;

-- Only one 'owner' member (the org owner); owner row cannot be changed or removed directly.
CREATE OR REPLACE FUNCTION public.organization_members_guard()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _owner uuid;
BEGIN
  IF TG_OP = 'DELETE' THEN
    SELECT owner_id INTO _owner FROM public.organizations WHERE id = OLD.organization_id;
    IF _owner IS NOT NULL AND OLD.user_id = _owner THEN
      RAISE EXCEPTION 'cannot remove the organization owner';
    END IF;
    RETURN OLD;
  END IF;
  SELECT owner_id INTO _owner FROM public.organizations WHERE id = NEW.organization_id;
  IF TG_OP = 'UPDATE' AND (NEW.organization_id <> OLD.organization_id OR NEW.user_id <> OLD.user_id) THEN
    RAISE EXCEPTION 'organization_id and user_id are immutable';
  END IF;
  IF (NEW.role = 'owner') <> (NEW.user_id = _owner) THEN
    RAISE EXCEPTION 'only the organization owner has the owner role';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.organization_members_guard() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER organizations_after_insert AFTER INSERT ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION public.organizations_after_insert();
CREATE TRIGGER organizations_before_update BEFORE UPDATE ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION public.organizations_before_update();
CREATE TRIGGER organization_members_guard BEFORE INSERT OR UPDATE OR DELETE ON public.organization_members
  FOR EACH ROW EXECUTE FUNCTION public.organization_members_guard();

-- organizations policies
CREATE POLICY "Members read their organizations" ON public.organizations
  FOR SELECT TO authenticated USING (public.is_org_member(id) OR owner_id = auth.uid());
CREATE POLICY "Users create organizations they own" ON public.organizations
  FOR INSERT TO authenticated WITH CHECK (owner_id = auth.uid());
CREATE POLICY "Owners update their organization" ON public.organizations
  FOR UPDATE TO authenticated USING (public.has_org_role(id, 'owner')) WITH CHECK (public.has_org_role(id, 'owner'));

-- organization_members policies
CREATE POLICY "Members read co-members" ON public.organization_members
  FOR SELECT TO authenticated USING (public.is_org_member(organization_id));
CREATE POLICY "Owners add members" ON public.organization_members
  FOR INSERT TO authenticated WITH CHECK (public.has_org_role(organization_id, 'owner'));
CREATE POLICY "Owners change member roles" ON public.organization_members
  FOR UPDATE TO authenticated USING (public.has_org_role(organization_id, 'owner'))
  WITH CHECK (public.has_org_role(organization_id, 'owner'));
CREATE POLICY "Owners remove members" ON public.organization_members
  FOR DELETE TO authenticated USING (public.has_org_role(organization_id, 'owner'));
