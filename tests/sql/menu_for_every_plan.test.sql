-- =============================================================================
-- Products and prices in every plan, and tutorials that follow what is on
-- (0124). A Starter café changes its prices and adds products, without
-- recipes; recipe lines and target margins still need the recipes part. A
-- supplier, with no till, still edits its recipes. Practice gives a person
-- only the tutorials whose parts and switches are on.
-- =============================================================================
select test.golden_catalogue();
select test.as_admin();
create temp table res (k text primary key, v jsonb);
grant all on res to public;
create function pg_temp.tasks(p_who text) returns text language sql security definer as $$
  select string_agg(t.task, ',' order by t.sort) from practice_task_list() t
   where practice_task_shown((select id from app_user where email = p_who), t.task, t.permission) $$;
grant execute on function pg_temp.tasks(text) to public;
insert into system_admin (auth_user_id) select auth_user_id from app_user where email = 'owner@example.com';

-- ------------------------------------------------------------ Starter
select test.act_as('owner@example.com');
select set_business_plan('00000000-0000-0000-0000-0000000000b1', 'starter', 'Starting small');
select test.ok((my_profile() -> 'permissions') ? 'recipe.edit', 'Starter: products and prices are held');
select set_price('d1000000-0000-0000-0000-000000000001', 'dine_in', 2750, null, null, gen_random_uuid());
select test.eq((select trim_scale(price)::text from channel_price
                 where product_variant_id = 'd1000000-0000-0000-0000-000000000001' and channel = 'dine_in'
                 order by effective_from desc, created_at desc limit 1), '2750', 'a price is changed');
insert into res select 'p', create_product('Starter lemonade', '{"dine_in": 3000}');
select test.as_admin();
select test.eq((select no_stock_reason from product_variant where id = (select (v ->> 'variant_id')::uuid from res where k = 'p')),
  'Recipes are not in this plan', 'a product is added, taking no stock: recipes are not in the plan');
select test.act_as('owner@example.com');
select test.throws($$select create_product('Starter latte', '{"dine_in": 4000}',
                      '[{"item_id":"c0000000-0000-0000-0000-000000000001","qty":20,"unit_code":"g"}]')$$,
  'That part is off for this business: Recipes and costing, production and use-by', 'a recipe needs the recipes part');
select test.throws($$select set_target_margin(null, null, 70)$$,
  'That part is off for this business: Recipes and costing, production and use-by', 'so does a target margin');
select test.eq(pg_temp.tasks('owner@example.com') like '%price%', true, 'the owner practises changing a price');
select test.eq(position('batch' in pg_temp.tasks('owner@example.com')) = 0
               and position('order' in pg_temp.tasks('owner@example.com')) = 0
               and position('transfer' in pg_temp.tasks('owner@example.com')) = 0, true,
  'and no batch, order or transfer: those parts are off');

-- ------------------------------------------------------------ a supplier
select set_business_plan('00000000-0000-0000-0000-0000000000b1', 'business', 'Back on the Business plan');
select set_business_type('supplier', 'We sell to cafés');
select test.ok((my_profile() -> 'permissions') ? 'recipe.edit', 'a supplier, with no till, still edits its menu');
select test.eq(pg_temp.tasks('cashier@example.com'), null, 'its cashier has no till tutorials: the till is off');
select test.eq(position('open_drawer' in pg_temp.tasks('manager@example.com')) = 0
               and position('quote' in pg_temp.tasks('manager@example.com')) > 0, true,
  'its manager practises quotes, and not the till');

-- ------------------------------------------------------------ the switches
select set_business_type('cafe', 'A café again');
select test.as_admin();
select test.eq(practice_task_switch_on('00000000-0000-0000-0000-0000000000b1', 'phone_orders'), false,
  'orders from phones: no tutorial until they are on');
select test.eq(practice_task_switch_on('00000000-0000-0000-0000-0000000000b1', 'till_lock'), false,
  'the till lock: none while it is off');
select test.eq(practice_task_shown((select id from app_user where email = 'cashier@example.com'), 'parts', 'owner'),
  false, 'an owner''s tutorial is the owner''s');
select test.eq(practice_task_shown((select id from app_user where email = 'owner@example.com'), 'parts', 'owner'),
  true, 'and the owner sees it');
