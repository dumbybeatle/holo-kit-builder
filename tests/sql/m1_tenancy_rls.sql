-- RLS tests for M1. Run via tests/sql/run_m1_local.sh (local throwaway Postgres only).
\set ON_ERROR_STOP on
CREATE OR REPLACE FUNCTION pg_temp.as_user(_uid text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN PERFORM set_config('request.jwt.claim.sub', coalesce(_uid,''), false); END $$;
GRANT EXECUTE ON FUNCTION pg_temp.as_user(text) TO anon, authenticated;

\set A '''aaaaaaaa-0000-0000-0000-000000000001'''
\set B '''bbbbbbbb-0000-0000-0000-000000000002'''
\set E '''eeeeeeee-0000-0000-0000-000000000003'''
\set V '''cccccccc-0000-0000-0000-000000000004'''
\set ORG '''11111111-0000-0000-0000-000000000001'''

-- Static privilege checks
DO $$ BEGIN
  ASSERT NOT has_table_privilege('anon','public.organizations','SELECT,INSERT,UPDATE,DELETE'), 'anon has org privilege';
  ASSERT NOT has_table_privilege('anon','public.organization_members','SELECT,INSERT,UPDATE,DELETE'), 'anon has member privilege';
  ASSERT NOT has_table_privilege('authenticated','public.organizations','DELETE'), 'authenticated may DELETE orgs';
  ASSERT has_table_privilege('authenticated','public.organization_members','DELETE'), 'member DELETE grant expected (policy-limited)';
  ASSERT NOT has_function_privilege('anon','public.is_org_member(uuid)','EXECUTE'), 'anon exec is_org_member';
  ASSERT NOT has_function_privilege('anon','public.has_org_role(uuid,text)','EXECUTE'), 'anon exec has_org_role';
  ASSERT NOT EXISTS (SELECT 1 FROM pg_proc p, aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a
     WHERE p.pronamespace='public'::regnamespace AND a.grantee = 0 AND a.privilege_type='EXECUTE'), 'a public function is executable by PUBLIC';
  ASSERT NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='organizations' AND cmd='DELETE'), 'org DELETE policy exists';
END $$;

SET ROLE authenticated;
SELECT pg_temp.as_user(:A);
INSERT INTO public.organizations (id, owner_id, name) VALUES (:ORG, :A, 'Org A');

-- 1. owner create + auto owner membership; cannot create for others
DO $$ BEGIN
  ASSERT (SELECT count(*) FROM public.organizations) = 1, 'A should see org A';
  ASSERT (SELECT count(*) FROM public.organization_members WHERE role='owner') = 1, 'exactly one owner member';
  ASSERT (SELECT role FROM public.organization_members WHERE user_id = auth.uid()) = 'owner', 'A should be owner member';
  BEGIN
    INSERT INTO public.organizations (owner_id, name) VALUES ('bbbbbbbb-0000-0000-0000-000000000002', 'Fake');
    RAISE EXCEPTION 'FAIL: created org for another user';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;

-- 4a. owner adds editor + viewer; cannot add a second owner
INSERT INTO public.organization_members (organization_id, user_id, role) VALUES (:ORG, :E, 'editor'), (:ORG, :V, 'viewer');
DO $$ BEGIN
  BEGIN
    INSERT INTO public.organization_members (organization_id, user_id, role)
    VALUES ('11111111-0000-0000-0000-000000000001', 'bbbbbbbb-0000-0000-0000-000000000002', 'owner');
    RAISE EXCEPTION 'FAIL: inserted second owner';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
END $$;

-- 2. outsider B: no read, no write, cannot self-join
SELECT pg_temp.as_user(:B);
DO $$ DECLARE n int; BEGIN
  ASSERT (SELECT count(*) FROM public.organizations) = 0, 'B must not see org A';
  ASSERT (SELECT count(*) FROM public.organization_members) = 0, 'B must not see members of A';
  UPDATE public.organizations SET name = 'Hacked' WHERE id = '11111111-0000-0000-0000-000000000001';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'B must not update org A';
  UPDATE public.organization_members SET role = 'viewer';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'B must not update members';
  DELETE FROM public.organization_members;
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'B must not delete members';
  BEGIN DELETE FROM public.organizations; RAISE EXCEPTION 'FAIL: B delete org';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN
    INSERT INTO public.organization_members (organization_id, user_id, role)
    VALUES ('11111111-0000-0000-0000-000000000001', 'bbbbbbbb-0000-0000-0000-000000000002', 'viewer');
    RAISE EXCEPTION 'FAIL: B added itself';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;

-- 3. editor and viewer: read only
SELECT pg_temp.as_user(:E);
DO $$ DECLARE n int; BEGIN
  ASSERT (SELECT count(*) FROM public.organizations) = 1, 'editor sees org';
  ASSERT (SELECT count(*) FROM public.organization_members) = 3, 'editor sees co-members';
  BEGIN
    INSERT INTO public.organization_members (organization_id, user_id, role)
    VALUES ('11111111-0000-0000-0000-000000000001', 'bbbbbbbb-0000-0000-0000-000000000002', 'viewer');
    RAISE EXCEPTION 'FAIL: editor invited';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  DELETE FROM public.organization_members WHERE role <> 'owner';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'editor must not remove members';
  UPDATE public.organization_members SET role = 'viewer' WHERE role = 'editor';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'editor must not change roles';
  UPDATE public.organizations SET name = 'Renamed';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'editor must not update org';
  BEGIN DELETE FROM public.organizations; RAISE EXCEPTION 'FAIL: editor delete org';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
SELECT pg_temp.as_user(:V);
DO $$ DECLARE n int; BEGIN
  ASSERT (SELECT count(*) FROM public.organization_members) = 3, 'viewer sees co-members';
  UPDATE public.organization_members SET role = 'editor' WHERE user_id = auth.uid();
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'viewer must not self-promote';
  UPDATE public.organizations SET name = 'Renamed';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'viewer must not update org';
END $$;

-- 4b. owner manages; owner protected; owner_id immutable; org not deletable
SELECT pg_temp.as_user(:A);
DO $$ DECLARE n int; BEGIN
  UPDATE public.organizations SET name = 'Org A Renamed';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 1, 'owner renames org';
  UPDATE public.organization_members SET role = 'viewer' WHERE user_id = 'eeeeeeee-0000-0000-0000-000000000003';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 1, 'owner demotes editor';
  UPDATE public.organization_members SET role = 'editor' WHERE user_id = 'eeeeeeee-0000-0000-0000-000000000003';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 1, 'owner promotes viewer to editor';
  BEGIN
    UPDATE public.organization_members SET role = 'owner' WHERE user_id = 'eeeeeeee-0000-0000-0000-000000000003';
    RAISE EXCEPTION 'FAIL: promoted to owner';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
  BEGIN
    UPDATE public.organization_members SET role = 'editor' WHERE user_id = auth.uid();
    RAISE EXCEPTION 'FAIL: owner demoted';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
  BEGIN
    UPDATE public.organization_members SET user_id = 'bbbbbbbb-0000-0000-0000-000000000002' WHERE user_id = 'eeeeeeee-0000-0000-0000-000000000003';
    RAISE EXCEPTION 'FAIL: member user_id changed';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
  BEGIN
    DELETE FROM public.organization_members WHERE user_id = auth.uid();
    RAISE EXCEPTION 'FAIL: owner removed';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
  BEGIN
    UPDATE public.organizations SET owner_id = 'bbbbbbbb-0000-0000-0000-000000000002';
    RAISE EXCEPTION 'FAIL: owner_id changed';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
  BEGIN DELETE FROM public.organizations; RAISE EXCEPTION 'FAIL: owner deleted org';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  DELETE FROM public.organization_members WHERE user_id IN ('eeeeeeee-0000-0000-0000-000000000003','cccccccc-0000-0000-0000-000000000004');
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 2, 'owner removes editor and viewer';
  ASSERT (SELECT count(*) FROM public.organization_members WHERE role='owner') = 1, 'still one owner';
END $$;

-- 5. anon: no access at all
RESET ROLE; SET ROLE anon; SELECT pg_temp.as_user(NULL);
DO $$ BEGIN
  BEGIN PERFORM 1 FROM public.organizations; RAISE EXCEPTION 'FAIL: anon read orgs';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN PERFORM 1 FROM public.organization_members; RAISE EXCEPTION 'FAIL: anon read members';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN INSERT INTO public.organizations (owner_id, name) VALUES ('aaaaaaaa-0000-0000-0000-000000000001','X'); RAISE EXCEPTION 'FAIL: anon insert';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN PERFORM public.is_org_member('11111111-0000-0000-0000-000000000001'); RAISE EXCEPTION 'FAIL: anon exec';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
\echo 'M1 RLS TESTS PASSED'
