-- RLS tests for M1. Run via tests/sql/run_m1_local.sh (local throwaway Postgres only).
\set ON_ERROR_STOP on
CREATE OR REPLACE FUNCTION pg_temp.as_user(_uid text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN PERFORM set_config('request.jwt.claim.sub', coalesce(_uid,''), false); END $$;

-- users
\set A '''aaaaaaaa-0000-0000-0000-000000000001'''
\set B '''bbbbbbbb-0000-0000-0000-000000000002'''
\set E '''eeeeeeee-0000-0000-0000-000000000003'''

SET ROLE authenticated;
SELECT pg_temp.as_user(:A);
INSERT INTO public.organizations (id, owner_id, name) VALUES ('11111111-0000-0000-0000-000000000001', :A, 'Org A');

DO $$ BEGIN
  -- 1. A sees org A and is auto-added as owner
  ASSERT (SELECT count(*) FROM public.organizations) = 1, 'A should see org A';
  ASSERT (SELECT role FROM public.organization_members WHERE user_id = auth.uid()) = 'owner', 'A should be owner member';
  -- cannot create an org for someone else
  BEGIN
    INSERT INTO public.organizations (owner_id, name) VALUES ('bbbbbbbb-0000-0000-0000-000000000002', 'Fake');
    RAISE EXCEPTION 'FAIL: created org for another user';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;

-- owner adds an editor
INSERT INTO public.organization_members (organization_id, user_id, role)
VALUES ('11111111-0000-0000-0000-000000000001', :E, 'editor');

-- 2. B cannot see or modify org A, nor add itself
SELECT pg_temp.as_user(:B);
DO $$ DECLARE n int; BEGIN
  ASSERT (SELECT count(*) FROM public.organizations) = 0, 'B must not see org A';
  ASSERT (SELECT count(*) FROM public.organization_members) = 0, 'B must not see members of A';
  UPDATE public.organizations SET name = 'Hacked' WHERE id = '11111111-0000-0000-0000-000000000001';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'B must not update org A';
  DELETE FROM public.organizations WHERE id = '11111111-0000-0000-0000-000000000001';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'B must not delete org A';
  BEGIN
    INSERT INTO public.organization_members (organization_id, user_id, role)
    VALUES ('11111111-0000-0000-0000-000000000001', 'bbbbbbbb-0000-0000-0000-000000000002', 'viewer');
    RAISE EXCEPTION 'FAIL: B added itself';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;

-- 3. editor cannot invite or remove members, cannot rename org
SELECT pg_temp.as_user(:E);
DO $$ DECLARE n int; BEGIN
  ASSERT (SELECT count(*) FROM public.organizations) = 1, 'editor sees org';
  ASSERT (SELECT count(*) FROM public.organization_members) = 2, 'editor sees co-members';
  BEGIN
    INSERT INTO public.organization_members (organization_id, user_id, role)
    VALUES ('11111111-0000-0000-0000-000000000001', 'bbbbbbbb-0000-0000-0000-000000000002', 'viewer');
    RAISE EXCEPTION 'FAIL: editor invited';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  DELETE FROM public.organization_members WHERE user_id = 'aaaaaaaa-0000-0000-0000-000000000001';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'editor must not remove members';
  UPDATE public.organization_members SET role = 'viewer' WHERE user_id = auth.uid();
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'editor must not change roles';
  UPDATE public.organizations SET name = 'Renamed';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 0, 'editor must not update org';
END $$;

-- 4. owner manages members; owner row protected; owner_id immutable
SELECT pg_temp.as_user(:A);
DO $$ DECLARE n int; BEGIN
  UPDATE public.organization_members SET role = 'viewer' WHERE user_id = 'eeeeeeee-0000-0000-0000-000000000003';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 1, 'owner changes role';
  BEGIN
    UPDATE public.organization_members SET role = 'owner' WHERE user_id = 'eeeeeeee-0000-0000-0000-000000000003';
    RAISE EXCEPTION 'FAIL: second owner';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
  BEGIN
    DELETE FROM public.organization_members WHERE user_id = auth.uid();
    RAISE EXCEPTION 'FAIL: owner removed';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
  BEGIN
    UPDATE public.organizations SET owner_id = 'bbbbbbbb-0000-0000-0000-000000000002';
    RAISE EXCEPTION 'FAIL: owner_id changed';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM LIKE 'FAIL%' THEN RAISE; END IF; END;
  DELETE FROM public.organization_members WHERE user_id = 'eeeeeeee-0000-0000-0000-000000000003';
  GET DIAGNOSTICS n = ROW_COUNT; ASSERT n = 1, 'owner removes member';
END $$;

-- 5. anon has no access
RESET ROLE; SET ROLE anon; SELECT pg_temp.as_user(NULL);
DO $$ BEGIN
  BEGIN PERFORM 1 FROM public.organizations; RAISE EXCEPTION 'FAIL: anon read orgs';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN PERFORM 1 FROM public.organization_members; RAISE EXCEPTION 'FAIL: anon read members';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN PERFORM public.is_org_member('11111111-0000-0000-0000-000000000001'); RAISE EXCEPTION 'FAIL: anon exec';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
\echo 'M1 RLS TESTS PASSED'
