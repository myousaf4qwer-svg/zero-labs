-- ZERO LABS / Default-deny execution for future browser-facing database functions
-- Applied to Supabase project zzteqqeidiznjvjvpimy.
-- New API functions must explicitly grant EXECUTE to their intended role.

begin;

-- PostgreSQL grants EXECUTE on new functions to PUBLIC by default.
-- Remove that implicit grant for functions created by the app migration role.
alter default privileges for role postgres
  revoke execute on functions from public, anon, authenticated;

-- Keep the exposed and private application schemas explicitly default-deny.
alter default privileges for role postgres in schema public
  revoke execute on functions from public, anon, authenticated;
alter default privileges for role postgres in schema app_private
  revoke execute on functions from public, anon, authenticated;

commit;
