-- =============================================================================
-- 0124: products and prices in every plan; tutorials that follow what is on
-- =============================================================================
-- Plan 13, item 3 (docs/TUTORIALS.md), as the owner approved it:
--
--   1. Products and prices come with the till, so a Starter café changes its
--      own prices and adds its own products. Recipe editing ("recipe.edit")
--      belongs to a part of its own, "menu", which is on when the till or
--      the recipes are. What only recipes do (recipe lines, batch recipes,
--      target margins) still needs the recipes part.
--   2. Courses and seats are kept on a bill only while the courses part is
--      on; the till already hides them when it is off.
--   3. A practice task is shown only when its role can do it, every part it
--      needs is on, and its own switch is on (loyalty, packing, deals …).
--      Today only four tasks checked their part, so a supplier (no till) was
--      given the till's tasks, which the practice café then refused.
--   4. The "change a price" task asks for recipe editing, which changing a
--      price needs, not for settings.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Products and prices with the till
-- -----------------------------------------------------------------------------
-- 0108's permission_part: recipe editing is the "menu" (0124).
create or replace function permission_part(p_permission text) returns text
language sql immutable set search_path = public as $$
  select case
    when p_permission in ('sale.create', 'sale.void', 'sale.refund', 'discount.apply', 'discount.approve') then 'till'
    when p_permission = 'recipe.edit' then 'menu'
    when p_permission = 'production.record' then 'recipes'
    when p_permission in ('purchase.create', 'purchase.receive', 'purchase.approve') then 'purchasing'
    when p_permission in ('payroll.run', 'payroll.view', 'attendance.edit', 'staff.manage') then 'staff'
    when p_permission in ('accounting.post', 'accounting.period.lock', 'accounting.period.unlock') then 'accounting'
    when p_permission in ('credit.manage') then 'wholesale'
    when p_permission in ('stock.transfer') then 'branches'
  end
$$;

-- 0109's part_on, and the menu: on when the till or the recipes are (0124).
create or replace function part_on(p_business uuid, p_part text) returns boolean
language sql stable security definer set search_path = public as $$
  select case when p_part = 'menu' then part_on(p_business, 'till') or part_on(p_business, 'recipes')
  else coalesce((
    select case
      when not (part_catalogue() -> p_part -> 'plans') ? b.plan then false
      when part_catalogue() -> p_part ->> 'stage' = 'pilot' and not b.pilot then false
      else coalesce((select bp.enabled from business_part bp where bp.business_id = b.id and bp.part = p_part),
                    (part_catalogue() -> p_part -> 'on_for') ? b.business_type)
    end
      from business b where b.id = p_business), true) end
$$;

-- A part's name, the menu's too (it is not a part of the catalogue).
create or replace function part_label(p_part text) returns text
language sql immutable set search_path = public as $$
  select coalesce(part_catalogue() -> p_part ->> 'label',
                  case p_part when 'menu' then 'Products and prices' end, p_part)
$$;

-- 0109's require_permission, naming the menu when it is off (0124).
create or replace function require_permission(variadic p_any text[]) returns uuid
language plpgsql stable security definer set search_path = public as $$
declare m app_user; p text; v_off text; v_state text;
begin
  m := current_member();
  if m.id is null then
    raise exception 'Sign in to continue' using errcode = '28000';
  end if;
  if two_step_pending() then
    raise exception 'Finish signing in: type the code from your authenticator app' using errcode = '28000';
  end if;
  v_state := subscription_state(m.business_id);
  if v_state = 'closed' then
    raise exception 'This business is closed. Its owner can still download its data'
      using errcode = '42501';
  end if;
  foreach p in array p_any loop
    if current_has_permission(p) and (v_state <> 'read_only' or permission_reads(p)) then
      return m.business_id;
    end if;
  end loop;
  if v_state = 'read_only' and exists (select 1 from unnest(p_any) x where current_has_permission(x)) then
    raise exception 'The payment is overdue: the system only shows what is kept until it is paid'
      using errcode = '42501';
  end if;
  -- Held by their role, but the part is off for this business (0108).
  select permission_part(x) into v_off from unnest(p_any) x
   where permission_part(x) is not null and not part_on(m.business_id, permission_part(x))
     and exists (select 1 from user_role ur join role_permission rp on rp.role = ur.role
                  where ur.app_user_id = m.id and rp.permission = x)
   limit 1;
  if v_off is not null then
    raise exception '%', format('That part is off for this business: %s', part_label(v_off))
      using errcode = '42501';
  end if;
  raise exception 'You do not have permission to do this (needs %)', array_to_string(p_any, ' or ')
    using errcode = '42501';
end $$;

-- Whether a recipe has lines in it (a list of lines, or none).
create or replace function recipe_has_lines(p_lines jsonb) returns boolean
language sql immutable set search_path = public as $$
  select jsonb_typeof(p_lines) = 'array' and jsonb_array_length(p_lines) > 0
$$;

-- What only recipes do needs the recipes part (0124). Each is the earlier
-- function under its old name, with the check first.
do $$
begin
  if to_regprocedure('new_recipe_version_0123(uuid, jsonb, date)') is null then
    alter function new_recipe_version(uuid, jsonb, date) rename to new_recipe_version_0123;
    alter function change_product_recipe__run(uuid, jsonb, date) rename to change_product_recipe__run_0123;
    alter function cancel_scheduled_recipe__run(uuid, text) rename to cancel_scheduled_recipe__run_0123;
    alter function set_modifier_recipe__run(uuid, uuid, jsonb) rename to set_modifier_recipe__run_0123;
    alter function save_batch_recipe__run(uuid, text, jsonb, numeric, text, jsonb, text, boolean, integer)
      rename to save_batch_recipe__run_0123;
    alter function set_target_margin(uuid, uuid, numeric) rename to set_target_margin_0123;
    alter function create_product__run(text, jsonb, jsonb, text, text, uuid, text) rename to create_product__run_0123;
    alter function add_variant__run(uuid, text, jsonb, jsonb, uuid, text, text, text, text)
      rename to add_variant__run_0123;
    alter function save_modifier__run(uuid, uuid, text, integer, boolean, jsonb, jsonb, text, text)
      rename to save_modifier__run_0123;
    alter function save_tab__run(uuid, int, jsonb, text, uuid, numeric, numeric, text, text, uuid)
      rename to save_tab__run_0123;
  end if;
end $$;

create or replace function new_recipe_version(p_recipe uuid, p_lines jsonb, p_effective_from date default null)
returns uuid language plpgsql security definer set search_path = public as $$
begin
  perform require_part(current_business_id(), 'recipes');
  return new_recipe_version_0123(p_recipe, p_lines, p_effective_from);
end $$;

create or replace function change_product_recipe__run(p_variant uuid, p_lines jsonb, p_effective_from date default null)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  perform require_part(current_business_id(), 'recipes');
  return change_product_recipe__run_0123(p_variant, p_lines, p_effective_from);
end $$;

create or replace function cancel_scheduled_recipe__run(p_version uuid, p_reason text)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform require_part(current_business_id(), 'recipes');
  perform cancel_scheduled_recipe__run_0123(p_version, p_reason);
end $$;

create or replace function set_modifier_recipe__run(p_modifier uuid, p_variant uuid, p_lines jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  perform require_part(current_business_id(), 'recipes');
  return set_modifier_recipe__run_0123(p_modifier, p_variant, p_lines);
end $$;

create or replace function save_batch_recipe__run(p_recipe uuid, p_name text, p_output jsonb, p_yield numeric,
                                                  p_yield_unit text, p_lines jsonb, p_instructions text,
                                                  p_is_active boolean, p_shelf_life_hours integer)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  perform require_part(current_business_id(), 'recipes');
  return save_batch_recipe__run_0123(p_recipe, p_name, p_output, p_yield, p_yield_unit, p_lines, p_instructions,
                                     p_is_active, p_shelf_life_hours);
end $$;

create or replace function set_target_margin(p_product uuid, p_category uuid, p_percent numeric)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  perform require_part(current_business_id(), 'recipes');
  return set_target_margin_0123(p_product, p_category, p_percent);
end $$;

-- A product or a size without the recipes part: no recipe lines, and it takes
-- no stock because recipes are not in the plan (0124).
create or replace function create_product__run(p_name text, p_prices jsonb, p_recipe jsonb default '[]',
                                               p_name_ar text default null, p_name_ckb text default null,
                                               p_category uuid default null, p_no_stock_reason text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b uuid := current_business_id();
begin
  if b is not null and not part_on(b, 'recipes') then
    if recipe_has_lines(p_recipe) then perform require_part(b, 'recipes'); end if;
    p_no_stock_reason := coalesce(nullif(trim(p_no_stock_reason), ''), 'Recipes are not in this plan');
  end if;
  return create_product__run_0123(p_name, p_prices, p_recipe, p_name_ar, p_name_ckb, p_category, p_no_stock_reason);
end $$;

create or replace function add_variant__run(p_product uuid, p_name text, p_prices jsonb default '{}',
                                            p_recipe jsonb default null, p_copy_from uuid default null,
                                            p_no_stock_reason text default null, p_name_ar text default null,
                                            p_name_ckb text default null, p_rename_existing text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b uuid := current_business_id();
begin
  if b is not null and not part_on(b, 'recipes') then
    if recipe_has_lines(p_recipe) then perform require_part(b, 'recipes'); end if;
    if p_copy_from is null then
      p_no_stock_reason := coalesce(nullif(trim(p_no_stock_reason), ''), 'Recipes are not in this plan');
    end if;
  end if;
  return add_variant__run_0123(p_product, p_name, p_prices, p_recipe, p_copy_from, p_no_stock_reason,
                               p_name_ar, p_name_ckb, p_rename_existing);
end $$;

create or replace function save_modifier__run(p_modifier uuid, p_group uuid, p_name text, p_sort integer default 0,
                                              p_is_active boolean default true, p_prices jsonb default null,
                                              p_recipe jsonb default null, p_name_ar text default null,
                                              p_name_ckb text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if recipe_has_lines(p_recipe) then perform require_part(current_business_id(), 'recipes'); end if;
  return save_modifier__run_0123(p_modifier, p_group, p_name, p_sort, p_is_active, p_prices, p_recipe,
                                 p_name_ar, p_name_ckb);
end $$;

-- -----------------------------------------------------------------------------
-- 2. Courses and seats only while the part is on
-- -----------------------------------------------------------------------------
-- 0110's save_tab__run: with courses off, a line's course and seat are not kept (0124).
create or replace function save_tab__run(p_tab uuid, p_version int, p_lines jsonb, p_label text default null,
                                         p_table uuid default null, p_discount_percent numeric default null,
                                         p_discount_amount numeric default null, p_discount_reason text default null,
                                         p_discount_note text default null, p_approval uuid default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b uuid := current_business_id();
begin
  if jsonb_typeof(p_lines) = 'array' and b is not null and not part_on(b, 'courses') then
    select coalesce(jsonb_agg(case when jsonb_typeof(l) = 'object' then l - 'course' - 'seat' else l end
                              order by o), '[]'::jsonb)
      into p_lines from jsonb_array_elements(p_lines) with ordinality as x(l, o);
  end if;
  return save_tab__run_0123(p_tab, p_version, p_lines, p_label, p_table, p_discount_percent, p_discount_amount,
                            p_discount_reason, p_discount_note, p_approval);
end $$;

-- -----------------------------------------------------------------------------
-- 3. Practice tasks that follow what is on
-- -----------------------------------------------------------------------------
-- 0120's list, the price task asking for recipe editing (0124).
create or replace function practice_task_list()
returns table (task text, permission text, sort int)
language sql immutable set search_path = public as $$
  values ('open_drawer', 'sale.create', 10), ('sell_card', 'sale.create', 20), ('sell_cash', 'sale.create', 30),
         ('discount', 'discount.apply', 40), ('table_bill', 'sale.create', 50),
         ('kitchen_send', 'sale.create', 52), ('reservation', 'sale.create', 54),
         ('refund', 'sale.refund', 60),
         ('void', 'sale.void', 70), ('close_drawer', 'sale.create', 80), ('batch', 'production.record', 90),
         ('waste', 'waste.record', 100), ('count', 'inventory.count', 110),
         ('approve_count', 'inventory.adjust.approve', 120), ('order', 'purchase.create', 130),
         ('receive', 'purchase.receive', 140), ('transfer', 'stock.transfer', 150),
         ('expense', 'expense.record', 160), ('price', 'recipe.edit', 170),
         ('quote', 'credit.manage', 172), ('delivery_note', 'credit.manage', 174),
         ('reports', 'cost.view', 180)
$$;

-- The parts a tutorial needs on, besides its permission's own part
-- (docs/TUTORIALS.md). Every tutorial of the list is here, recorded or not.
create or replace function practice_task_parts(p_task text) returns text[]
language sql immutable set search_path = public as $$
  select case
    when p_task in ('open_drawer', 'sell_card', 'sell_cash', 'split_pay', 'dollars', 'discount', 'table_bill',
                    'join_bills', 'loyalty', 'service_tip', 'packing', 'preorder', 'deal_sale', 'sale_day',
                    'scan_weigh', 'phone_orders', 'offline', 'till_lock', 'customer_screen', 'use_by_sale',
                    'close_drawer', 'approve_pin', 'refund', 'void', 'force_close', 'offline_refused',
                    'service_charge', 'packing_setup', 'sale_days', 'phone_menu', 'usd_band', 'usd_rate')
      then array['till']
    when p_task = 'clock' then array['staff']
    when p_task in ('kitchen_send', 'kitchen_screen') then array['till', 'kitchen']
    when p_task = 'kitchen_stations' then array['kitchen']
    when p_task = 'courses' then array['till', 'courses']
    when p_task = 'reservation' then array['till', 'reservations']
    when p_task in ('batch', 'markdown') then array['recipes']
    when p_task in ('product_new', 'price', 'deal_setup', 'labels') then array['menu']
    when p_task = 'sell_as_is' then array['menu', 'quotes']
    when p_task in ('order', 'receive', 'buying_list', 'supplier_bill', 'supplier_refund') then array['purchasing']
    when p_task = 'transfer' then array['branches']
    when p_task in ('schedule', 'hours_fix', 'clock_setup', 'payroll', 'tip_share', 'social_insurance')
      then array['staff']
    when p_task in ('journal', 'bank', 'period_lock', 'period_unlock', 'equipment', 'fx_reval', 'statements')
      then array['accounting']
    when p_task in ('on_account', 'credit_note') then array['wholesale']
    when p_task = 'price_list' then array['wholesale', 'price_lists']
    when p_task in ('quote', 'delivery_note') then array['wholesale', 'quotes']
    else array[]::text[]
  end
$$;

-- A tutorial's own switch, where it has one: on for this business (0124).
create or replace function practice_task_switch_on(p_business uuid, p_task text) returns boolean
language sql stable security definer set search_path = public as $$
  select case p_task
    when 'loyalty' then loyalty_is_on(p_business)
    when 'loyalty_adjust' then loyalty_is_on(p_business)
    when 'packing' then exists (select 1 from packing_item where business_id = p_business and is_active)
    when 'deal_sale' then exists (select 1 from deal where business_id = p_business and is_active)
    when 'sale_day' then exists (select 1 from sale_day where business_id = p_business and stopped_at is null
                                  and ends_on >= business_local_date(p_business, now()))
                      or exists (select 1 from time_price where business_id = p_business and stopped_at is null)
    when 'scan_weigh' then exists (select 1 from product_variant
                                    where business_id = p_business and is_active
                                      and (barcode is not null or sold_by_weight))
    when 'phone_orders' then exists (select 1 from public_menu where business_id = p_business and enabled
                                       and (to_till or online))
    when 'till_lock' then coalesce((rule_value(p_business, 'till_lock_minutes', null, null, null) #>> '{}')::int, 0) > 0
    when 'use_by_sale' then exists (select 1 from item where business_id = p_business and is_active
                                     and coalesce(expiry_mode, 'none') <> 'none')
    when 'social_insurance' then exists (select 1 from social_insurance_setup
                                          where business_id = p_business and enabled)
    when 'fx_reval' then exists (select 1 from purchase_invoice where business_id = p_business
                                  and coalesce(usd_amount, 0) > 0 and cancelled_at is null)
    else true
  end
$$;

-- Whether a person sees a tutorial: their role can do it ("owner": only the
-- owner), its parts are on, and its switch is (0124).
create or replace function practice_task_shown(p_user uuid, p_task text, p_permission text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from app_user u where u.id = p_user
                   and case when p_permission = 'owner'
                            then exists (select 1 from user_role ur where ur.app_user_id = u.id and ur.role = 'owner')
                            else exists (select 1 from user_role ur join role_permission rp on rp.role = ur.role
                                          where ur.app_user_id = u.id and rp.permission = p_permission)
                                 and (permission_part(p_permission) is null
                                      or part_on(u.business_id, permission_part(p_permission)))
                       end
                   and (select coalesce(bool_and(part_on(u.business_id, p)), true)
                          from unnest(practice_task_parts(p_task)) p)
                   and practice_task_switch_on(u.business_id, p_task))
$$;

-- 0120's tasks, each only where it is shown (0124).
create or replace function practice_tasks() returns jsonb
language plpgsql security definer set search_path = public as $$
declare m app_user := practice_member(); w uuid; x record; v jsonb := '[]';
begin
  select twin_id into w from practice_twin where app_user_id = m.id;
  for x in select l.task, l.sort from practice_task_list() l
            where practice_task_shown(m.id, l.task, l.permission)
            order by l.sort loop
    if w is not null and not exists (select 1 from practice_task_done d where d.app_user_id = m.id and d.task = x.task)
       and practice_task_met(x.task, w) then
      insert into practice_task_done (app_user_id, task) values (m.id, x.task) on conflict do nothing;
    end if;
    v := v || jsonb_build_object('task', x.task,
      'done_at', (select done_at from practice_task_done d where d.app_user_id = m.id and d.task = x.task));
  end loop;
  return jsonb_build_object('started', w is not null,
    'started_at', (select started_at from practice_twin where app_user_id = m.id), 'tasks', v);
end $$;

-- 0120's team, each person's tasks only those shown to them (0124).
create or replace function practice_team() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare m app_user := practice_member();
begin
  if not exists (select 1 from user_role ur join role_permission rp on rp.role = ur.role
                  where ur.app_user_id = m.id and rp.permission = 'staff.manage') then
    raise exception 'You do not have permission to do this (needs %)', 'staff.manage' using errcode = '42501';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('id', p.id, 'name', p.full_name, 'roles', p.roles,
             'tasks', p.total, 'done', p.done, 'started_at', p.started_at, 'last_done_at', p.last_done)
           order by p.full_name)
      from (select u.id, u.full_name,
                   (select jsonb_agg(distinct ur.role) from user_role ur where ur.app_user_id = u.id) as roles,
                   (select count(*) from practice_task_list() l
                     where practice_task_shown(u.id, l.task, l.permission)) as total,
                   (select count(*) from practice_task_done d join practice_task_list() l on l.task = d.task
                     where d.app_user_id = u.id and practice_task_shown(u.id, l.task, l.permission)) as done,
                   (select started_at from practice_twin where app_user_id = u.id) as started_at,
                   (select max(done_at) from practice_task_done where app_user_id = u.id) as last_done
              from app_user u
             where u.business_id = m.business_id and u.is_active and u.auth_user_id is not null) p), '[]'::jsonb);
end $$;

-- -----------------------------------------------------------------------------
-- Grants: only set_target_margin is called by the app; the rest are inside.
-- -----------------------------------------------------------------------------
revoke execute on function
  new_recipe_version_0123(uuid, jsonb, date), new_recipe_version(uuid, jsonb, date),
  change_product_recipe__run_0123(uuid, jsonb, date), change_product_recipe__run(uuid, jsonb, date),
  cancel_scheduled_recipe__run_0123(uuid, text), cancel_scheduled_recipe__run(uuid, text),
  set_modifier_recipe__run_0123(uuid, uuid, jsonb), set_modifier_recipe__run(uuid, uuid, jsonb),
  save_batch_recipe__run_0123(uuid, text, jsonb, numeric, text, jsonb, text, boolean, integer),
  save_batch_recipe__run(uuid, text, jsonb, numeric, text, jsonb, text, boolean, integer),
  set_target_margin_0123(uuid, uuid, numeric),
  create_product__run_0123(text, jsonb, jsonb, text, text, uuid, text),
  create_product__run(text, jsonb, jsonb, text, text, uuid, text),
  add_variant__run_0123(uuid, text, jsonb, jsonb, uuid, text, text, text, text),
  add_variant__run(uuid, text, jsonb, jsonb, uuid, text, text, text, text),
  save_modifier__run_0123(uuid, uuid, text, integer, boolean, jsonb, jsonb, text, text),
  save_modifier__run(uuid, uuid, text, integer, boolean, jsonb, jsonb, text, text),
  save_tab__run_0123(uuid, int, jsonb, text, uuid, numeric, numeric, text, text, uuid),
  save_tab__run(uuid, int, jsonb, text, uuid, numeric, numeric, text, text, uuid),
  part_label(text), recipe_has_lines(jsonb),
  practice_task_parts(text), practice_task_switch_on(uuid, text), practice_task_shown(uuid, text, text)
  from public, anon, authenticated;
revoke execute on function set_target_margin(uuid, uuid, numeric) from public, anon;
grant execute on function set_target_margin(uuid, uuid, numeric) to authenticated;
