-- =============================================================================
-- 0125: the practice café has what the tutorials practise with
-- =============================================================================
-- Plan 13, item 3 (docs/TUTORIALS.md). A practice café is made with:
--
--   * a customer on account (a hotel the café sells to), so quotes,
--     invoices and delivery notes can be practised where those parts are on;
--   * a dollar rate a manager used, so paying in dollars is practised within
--     its band;
--   * a meal deal (an espresso and a croissant), to sell at the till.
--
-- And ten more tasks for the till, each ticked when done in practice: a split
-- payment, paid in dollars, a customer's points, service and tips, bills
-- joined, a pre-order, a meal deal, the customer's screen, the kitchen's
-- screen, courses and seats. A screen that is only looked at is ticked when
-- it is opened while practising (practice_screen_seen).
--
-- Nothing recorded changes; a practice café made before gets it when it is
-- made fresh (Practice → Start again).
-- =============================================================================

do $$
begin
  if to_regprocedure('practice_seed_0124(uuid)') is null then
    alter function practice_seed(uuid) rename to practice_seed_0124;
  end if;
end $$;

-- 0120's practice café, with a customer on account (0125).
create or replace function practice_seed(p_member uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_twin uuid := practice_seed_0124(p_member); v_fake uuid; v_deal uuid; v_slot uuid;
begin
  select business_id into v_fake from app_user where id = v_twin;
  insert into customer (business_id, full_name, phone, notes, on_account, credit_limit, terms_days)
  values (v_fake, 'Hotel Lana (practice)', '+9647500000000', 'A hotel the café sells to', true, 2000000, 30);
  insert into fx_rate (business_id, currency, rate, reason)
  values (v_fake, 'USD', 1500, 'The practice café''s rate');
  insert into deal (business_id, name, name_ar, name_ckb, is_active)
  values (v_fake, 'Coffee and croissant', 'قهوة وكرواسون', 'قاوە و کرواسان', true) returning id into v_deal;
  insert into deal_price (deal_id, channel, price) values (v_deal, 'dine_in', 3500), (v_deal, 'takeaway', 3500);
  insert into deal_slot (deal_id, position) values (v_deal, 1) returning id into v_slot;
  insert into deal_slot_variant (slot_id, product_variant_id)
  select v_slot, v.id from product_variant v join product p on p.id = v.product_id
   where p.business_id = v_fake and p.name = 'Espresso';
  insert into deal_slot (deal_id, position) values (v_deal, 2) returning id into v_slot;
  insert into deal_slot_variant (slot_id, product_variant_id)
  select v_slot, v.id from product_variant v join product p on p.id = v.product_id
   where p.business_id = v_fake and p.name = 'Croissant';
  return v_twin;
end $$;

-- -----------------------------------------------------------------------------
-- A screen looked at while practising
-- -----------------------------------------------------------------------------
create table if not exists practice_screen_seen (
  app_user_id uuid not null references app_user(id) on delete cascade,
  path        text not null check (path ~ '^/[a-z0-9/_-]{0,80}$'),
  seen_at     timestamptz not null default now(),
  primary key (app_user_id, path)
);
alter table practice_screen_seen enable row level security;
alter table practice_screen_seen force row level security;

-- (anyone practising) The screen open now, for the tasks only looked at.
create or replace function practice_seen(p_path text) returns void
language plpgsql security definer set search_path = public as $$
declare m app_user := practice_member();
begin
  if not practicing() or p_path !~ '^/[a-z0-9/_-]{0,80}$' then return; end if;
  insert into practice_screen_seen (app_user_id, path) values (m.id, p_path)
  on conflict (app_user_id, path) do update set seen_at = now();
end $$;

-- -----------------------------------------------------------------------------
-- Ten more tasks for the till
-- -----------------------------------------------------------------------------
-- 0124's list, with the till's tutorials (0125).
create or replace function practice_task_list()
returns table (task text, permission text, sort int)
language sql immutable set search_path = public as $$
  values ('open_drawer', 'sale.create', 10), ('sell_card', 'sale.create', 20), ('sell_cash', 'sale.create', 30),
         ('split_pay', 'sale.create', 32), ('dollars', 'sale.create', 34), ('loyalty', 'sale.create', 36),
         ('service_tip', 'sale.create', 38), ('deal_sale', 'sale.create', 39),
         ('discount', 'discount.apply', 40), ('table_bill', 'sale.create', 50),
         ('kitchen_send', 'sale.create', 52), ('kitchen_screen', 'sale.create', 53),
         ('reservation', 'sale.create', 54), ('courses', 'sale.create', 55), ('join_bills', 'sale.create', 56),
         ('preorder', 'sale.create', 58),
         ('refund', 'sale.refund', 60),
         ('void', 'sale.void', 70), ('close_drawer', 'sale.create', 80), ('customer_screen', 'sale.create', 85),
         ('batch', 'production.record', 90),
         ('waste', 'waste.record', 100), ('count', 'inventory.count', 110),
         ('approve_count', 'inventory.adjust.approve', 120), ('order', 'purchase.create', 130),
         ('receive', 'purchase.receive', 140), ('transfer', 'stock.transfer', 150),
         ('expense', 'expense.record', 160), ('price', 'recipe.edit', 170),
         ('quote', 'credit.manage', 172), ('delivery_note', 'credit.manage', 174),
         ('reports', 'cost.view', 180)
$$;

do $$
begin
  if to_regprocedure('practice_task_met_0124(text, uuid)') is null then
    alter function practice_task_met(text, uuid) rename to practice_task_met_0124;
  end if;
end $$;

-- 0120's check of a task done, with the till's tutorials (0125).
create or replace function practice_task_met(p_task text, p_twin uuid) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
  b uuid := (select business_id from app_user where id = p_twin);
  m uuid := (select app_user_id from practice_twin where twin_id = p_twin);
begin
  if b is null then return false; end if;
  return case p_task
    when 'split_pay' then exists (select 1 from sales_order o where o.business_id = b
                                    and (select count(*) from sales_tender t where t.sales_order_id = o.id) >= 2)
    when 'dollars' then exists (select 1 from sales_tender where business_id = b and currency = 'USD')
    when 'loyalty' then exists (select 1 from loyalty_ledger where business_id = b)
    when 'service_tip' then exists (select 1 from sales_order where business_id = b and tip_amount > 0)
    when 'deal_sale' then exists (select 1 from sales_order_line where business_id = b and sale_deal_id is not null)
    when 'kitchen_screen' then exists (select 1 from kitchen_ticket where business_id = b and status = 'done')
    when 'courses' then exists (select 1 from pos_tab_line l join pos_tab t on t.id = l.tab_id
                                  where t.business_id = b and l.course is not null)
    when 'join_bills' then exists (select 1 from pos_tab where business_id = b and cancel_reason_code = 'moved')
    when 'preorder' then exists (select 1 from pre_order where business_id = b)
    when 'customer_screen' then exists (select 1 from practice_screen_seen
                                          where app_user_id = m and path = '/pos/customer')
    else practice_task_met_0124(p_task, p_twin)
  end;
end $$;

revoke execute on function practice_seed_0124(uuid), practice_seed(uuid), practice_task_met_0124(text, uuid),
  practice_task_met(text, uuid)
  from public, anon, authenticated;
revoke execute on function practice_seen(text) from public, anon;
grant execute on function practice_seen(text) to authenticated;
