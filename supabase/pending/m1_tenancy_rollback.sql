-- Reverses M1 only. Touches nothing else.
DROP TABLE IF EXISTS public.organization_members;
DROP TABLE IF EXISTS public.organizations;
DROP FUNCTION IF EXISTS public.is_org_member(uuid);
DROP FUNCTION IF EXISTS public.has_org_role(uuid, text);
DROP FUNCTION IF EXISTS public.organizations_after_insert();
DROP FUNCTION IF EXISTS public.organizations_before_update();
DROP FUNCTION IF EXISTS public.organization_members_guard();
