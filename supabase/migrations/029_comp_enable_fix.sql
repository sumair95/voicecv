-- Production app_settings column is comp_enable (verified 21 Dec 2026), but
-- migrations 020/022 created is_comp_account() referencing comp_enabled.
-- Recreate the function against the real column. Apply manually in Supabase
-- after review; this file alone does not change production.
create or replace function is_comp_account()
returns boolean
language sql
security definer
set search_path = public, auth
as $$
  select
    coalesce((select free_mode from app_settings where id = 1), false)
    or (
      coalesce((select comp_enable from app_settings where id = 1), false)
      and exists (
        select 1
        from comp_accounts c
        join auth.users u on lower(u.email) = c.email
        where u.id = auth.uid()
      )
    );
$$;
