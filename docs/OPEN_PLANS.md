# Open plans

Plans the owner has kept to decide later. Nothing here is started; each waits
for the owner's word. When the owner asks for "the unfinished plans", this is
the list.

## How to give them back: by necessity, not by number

The owner's rule (6 November 2026): when the plans are asked for, give them in
the order they should be done, the most necessary first, not in the order of
their numbers. Weigh the order again each time (what is done, what changed);
the order below is the one recommended on 6 November.

**How they are given (the owner, 7 November):** one whole plan at a time, the
most necessary first; the owner checks it and says whether it needs changing
before the next one is given. The order of whole plans: **7** (security),
**1** (Supabase), **11** (going live and what else was missing), **3** (use-by),
**8** (speed), **6** (the books), **5** (the six points), **9** (many cafés),
**10** (every business), **4** (videos in each language), **2** (selling).
Checked so far: plan 7, plan 1 (7 November), plan 11, plan 3, plan 8 (8 November), plan 6, plan 5, plan 9, plan 10, plan 4 (12 November); plan 2 kept for before selling. **All plans checked.**
**Plan 12** (running it every day, 17 November) is new and not yet checked: given when the owner asks for "the running plan".
**Plan 13** (what the owner finds while checking) is open: things are added as the owner says them, and none is started until the owner says "start".
**Plan 14** (marketing and the brand, 17 November) is new and not yet checked: given when the owner asks for "the marketing plan".
**Plan 15** (Talabat through UrbanPiper, 29 November) is kept for later: not started until the owner says so, and its first step is the owner's question to UrbanPiper.
**Plan 16** (Talabat's monthly statements read in full, 29 November) is kept for later: not started until the owner says so. It needs nothing from UrbanPiper, and it is how a café that does not use UrbanPiper works with Talabat.

The steps across the plans, in the order they are done (the owner, 8 November:
the technical side and the system's logic first; what is not technical is kept
apart, for before selling):

1. **Plan 9's safety net:** a test copy of the system and database changes
   applied automatically, not pasted by hand. Every later step is safer for it.
2. **Plan 1, D:** a nightly copy of the database and its files kept outside
   Supabase, encrypted, 30 nights and one a month for a year, an email if a
   night fails.
3. **Plan 3 and plan 5 B, use-by:** set once per item, bought goods with
   use-by dates, the till warning or refusing expired stock. Food safety.
4. **Plan 7, the fixes:** 6 Zod, 7 the page policy, 8 phone clock-in near or
   inside the shop, 9 alerts, 10 the idle lock (on or off), 11 the database
   tidying, 12 the sales kept offline.
5. **Plan 8, steps 1–2, speed:** measure from the café, then make the slow parts
   fast (the daily brief, the alerts, the heavy reports, the sign-in check).
6. **Plan 8, step 4: the till that never waits for the internet** (really
   important to the owner, 8 November).
7. **Plan 6, the books' blockers,** with **plan 5 A**: two-currency bills;
   accounts the owner adds (banks, loans); tax as an option.
8. **Plan 5, the rest:** C packing at the till, F the cashier scorecard, E sale
   days, D the target margin.
9. **Plan 10, step 1, the foundation:** plans, switches and the type of
   business, so every part after it plugs in (with the selling plan's section
   on plans for small and big cafés).
10. **Plan 9, the rest of running many cafés:** one shared system, the owner's
    admin console, "report a problem", support access with permission.
11. **Plan 10, the restaurant parts, then the supplier parts,** each tried by a
    friendly business while it is built.
12. **Plan 6, the important items** (payroll deductions and payslips, points as
    owed, report comparisons and budgets) and **its smaller gaps.**
13. **Plan 11, item 4: what the café's customers see** (QR menu and the order
    built on the customer's phone, scanned by the waiter by default, WhatsApp receipts and messages, the café's own online ordering, a
    customer screen), as switched parts.
14. **Plan 4 and plan 10, step 5:** the videos in each language with a voice, and practice,
    help and videos for each type of business.
15. **Plan 11, item 6: the practice café as the demo** shown to customers.
16. **Plan 8, step 5:** a closer region, only if the measurements show it.

**Kept apart, for before selling (the owner's word):**

- Plan 7, items 1–5: the second step for everyone; the password and PIN (keep
  reminding); the accounts' second step; backups; the Supabase sign-in
  settings; and the outside penetration test.
- Plan 1: Supabase Pro and Vercel Pro (C, restore to any minute, when there
  are many cafés).
- Plan 11, items 1, 2, 3, 5 and 7: going live at The Sixty's, the legal and
  business basics, the human code review, the hardware kit, the discipline
  while building.
- Plan 9, the people part: who does what, people step by step, the day to day
  (one WhatsApp Business number, three levels of urgency, weekly updates, a
  written agreement), what could go wrong, Claude's limits.
- Plan 2: selling.

## 1. Supabase and the café's daily use

The owner decides when (the owner, 7 November: "before selling I will upgrade
Supabase"). See docs/guides/backup-restore.md.

**Today (both on free plans):**

- Supabase Free: **no backups at all**; the project sleeps after a week without
  use; a small shared computer (the spikes of 3–5 seconds, plan 8); 500 MB of
  database (28 MB used).
- Vercel Hobby: **not allowed for commercial use**; logs kept one hour; slow
  first pages after a quiet while.

**The choices:**

- A. Stay free: fine while everything is a test; real records with no backup
  could all be lost at once.
- B. **Supabase Pro** (about $25 a month): a backup every day, kept 7 days; no
  sleeping; its own small computer; 8 GB of database and 100 GB of files;
  email support. Recommended.
- C. On top of B, later if wanted: restore to any minute (point-in-time
  recovery), an add-on of about $100 a month more; worth it once many cafés pay.
- D. With B: a **nightly copy kept outside Supabase** (for example the owner's
  Google Drive), so the books survive even a problem with the Supabase account.
- **Vercel Pro** (about $20 a month): required before any café pays; logs kept
  longer, fewer slow first pages.

**The recommendation on timing:** upgrade Supabase **before going live at The
Sixty's** (plan 11), not only before selling: from that day the books are real,
and a day's sales, stock and accounts with no backup are the largest risk.
Vercel Pro can wait until the first café pays.

**After upgrading, Claude does:** checks that the daily backup runs; a restore
drill on a copy (the guide's steps), then every three months; the nightly
outside copy (D) if chosen; plan 7 items 4–5 (leaked passwords, sign-up off,
passwords of 10 or more) with the owner; and plan 9's safety net (a test copy
and database changes applied automatically, which needs a Supabase access
token the owner creates).

**Day to day after that:** nothing for the owner; once a month a look that the
backups ran (Claude can check); every three months the restore drill.

**The owner's decisions (7 November 2026):** agreed; the upgrade **only before
selling** (little technical work, kept for later). **D: kept in the plan, to
be done** (useful before and after the upgrade: a copy outside Supabase, kept
longer than Pro's 7 days). **C: kept until there are many cafés; the owner says when.** Noted: going live at The Sixty's (plan 11) comes before
selling, so the real books would have no Supabase backup until then; D can run
on the free plan too and would cover that time.

## 2. Selling the system to other cafés

docs/SELLING_PLAN.md: each café's own data, a new café setting itself up,
the brand, how to charge, support, and plans for small and big cafés (one
system, parts switched per café). Decide questions 1, 3 and 4 first, then
one or two friendly cafés.

## 3. Use-by: two gaps (4 November 2026)

What is made on Production has a use-by, a label, warnings (orange within a
day, red past it, on the Dashboard and the phone), oldest sold first, and
markdowns suggested. Two gaps:

1. **The till sells a batch past its use-by without a word** when it is all
   that is left. To decide: the till **warns** the cashier, or **refuses**
   unless a manager approves.
2. **No use-by without a shelf life.** A recipe's "how long it keeps" is
   optional, so a batch of it has no use-by and no warning; bought goods
   (milk, croissants) have none at all. To decide: make the shelf life
   required on recipes, and give a delivery's lines an optional use-by.

**The owner's decisions (8 November 2026), with plan 5 B:**

1. **Expired stock never reaches the cashier: it is caught before.**
   - Warnings ahead of time, on Today for those at the counter and in the
     kitchen, on the Dashboard and the phone: "goes off tomorrow", "goes off
     today", with what to do (sell first, mark down, use in production, or
     record as waste). How far ahead is set per café (a day by default).
   - Each morning a short list on Today: "take these off the shelf", and at
     closing: "these go off tonight".
   - On the till, a product whose stock left is near or past its use-by is
     marked on its tile, so the cashier sees it before choosing it.
   - The last guard, if one is sold all the same: **warn or refuse**, a setting
     per café (warn by default; refuse needs a manager's PIN).
2. **Recipes:** how long it keeps is **required**, or ticked **"doesn't go
   off"**.
3. **Bought goods:** each item **must choose one** of three:
   - **doesn't go off** (cups, sugar);
   - **keeps X days from delivery**: each delivery's line takes its use-by from
     it;
   - **the exact date on each delivery**: the receiving person must type the
     date printed on the pack.
     The use-by of a delivered lot can be **edited afterwards** (the pack read
     again, a date mistyped), by those allowed, with a reason, on the audit trail,
     so a date is never pushed back quietly.

## 4. The practice videos in each language (4 November 2026)

**Not done yet** (found on 17 November): only the read-aloud tick was built;
the three recordings wait in plan 13, item 2.

The videos of the practice tasks were recorded with the app in English; in
Arabic or Kurdish only the captions change, and the screens in the video stay
English. The fix: record each video three times, with the app in English,
Arabic and Kurdish (right to left for the last two), and play the one in the
person's language, its captions with it. About 11 MB in all instead of 4.
tests/e2e/videos.e2e.mjs already records them; it needs the language set
for each run, and src/lib/help/videos.ts a file per language.

**The owner's decisions (12 November 2026):** all agreed: the three languages,
and **a voice too**, reading each step in the person's language beside the
captions. English and Arabic voices can be generated; good Sorani Kurdish voices
are rarer, so Kurdish may be read by a person from the written steps (Claude
gives the script), or generated if a good Sorani voice is found.

## 5. Six points from the owner (6 November 2026): what exists, what to build

The owner chooses which to do first; then all six are done in turn.

**A. A supplier bill in dollars and dinars.**
Today: dollars exist only at the till (0043): a daily rate set by a manager with
a reason, a dollar drawer, exchanges, and differences to 6950. Bills and supplier
payments are in dinars only.
Plan: a bill can owe part in USD and part in IQD. The books stay in dinars; the
dollar part is turned into dinars at the day's rate when the bill is booked (so
stock and costs are in dinars), and the dollar amount is kept beside it. The
supplier's balance shows both: "owes $300 + 450,000 IQD". A payment in dollars
comes from the dollar drawer or safe; any change in the rate between the bill and
the payment goes to 6950 Exchange differences. Ageing, statements and the payables
report show both currencies.

**B. Use-by set once, for made and bought goods.**
Today: a batch's use-by comes from its recipe's shelf life, set once on the recipe.
Bought stock has no use-by (`item.track_expiry` exists but is unused;
`item.keeps_days` is for buying quantities only).
Plan: on each item, "Goes off: keeps N days from delivery" (set once; cups and
sugar left off). On delivery every lot gets its use-by from it, and the person can
change it when the package shows another date. Then everything bought has the same
alerts, phone warnings, first-to-expire order and waste report as batches. With
plan 3: the till warns (or refuses, the owner's choice) when an expired lot would
be sold.

**C. Packing counted at the till.**
Today: a recipe line can apply to one channel only (a cup for takeaway), and add-ons
can carry stock. Neither fits a bag that holds one thing or five.
Plan: the owner sets a Packing list once (small bag, big bag, cup carrier, box),
each linked to a stock item, free or charged. The pay screen shows a Packing row
with big + and − buttons; for takeaway and delivery it starts at one small bag,
changed with one tap; dine-in starts at none. The stock is taken and its cost goes
to the sale's cost. Cups and lids stay in recipes (one per drink). A report shows
packing used per day and per order, and by person.

**D. Cold brew: the bottle in its cost.**
Today: this already works. A recipe line can be any stock item, packaging included
(a bottle, a cap, a label); the cost on Menu costing is the concentrate (a batch)
plus the bottle, cap and label, and the margin is the price less that cost.
Plan (small): a target margin per product or category, a suggested price from it,
and a warning when a cost rise (the bottle's price) takes a product below its target.

**E. A sale day for everything.**
Today: markdowns on near-expiry batches (0079), time prices per size (0089),
deals, and a cashier's discount with a reason. There is no café-wide sale.
Plan: the owner sets "N% off, from this day to that day" (hours optional), for all
items or with some categories left out. The till shows a banner and the new
prices; the receipt shows the saving; reports show full price and the discount
apart. It ends by itself. It does not add on top of another discount: the bigger
one wins.

**F. Comparing cashiers.**
Today: Sales analysis by "Who took the money"; each drawer's over or short; the
exceptions (voids, refunds, discounts) by person; the watch list; tips.
Plan: one Cashier scorecard for a period: sales, bills, average bill, items per
bill, add-ons per bill, sales per hour worked (from the clock), voids, refunds and
discounts, and drawer over or short. Ranked fairly: per hour worked and against
the same hours of the day, since a Friday evening sells more than a Tuesday morning.

**The owner's decisions (12 November 2026):**

- **A:** agreed: books in dinars; every dollar line keeps its dollar amount and
  rate beside the dinars; a supplier's balance and statement in two columns
  (USD and IQD), the dollar debt followed in dollars, a dollar debt payable in
  dinars at a rate typed then, the difference to 6950 by itself; a "show in
  dollars" view on reports (a view only); what is still owed in dollars valued
  again at month close at a rate typed once (optional, on by default), the
  difference recorded (IAS 21).
- **C:** agreed, with:
  - free to the customer, a cost to the business: each order's packing cost is
    kept **for the order as a whole** (not split over its products), at what
    each packing item cost (its average cost from deliveries), in a cost
    account of its own (Packaging), so reports show it per order, per way of
    selling (takeaway, delivery, each platform), per cashier and per day;
  - **cups and lids counted as packing like the rest**, not in recipes: each
    takeaway drink adds its cup and lid to the packing row by itself, changed
    with a tap, so no extra clicks;
  - the + / − row, one small bag by default for takeaway and delivery, and the
    report: agreed.
- **D:** agreed.
- **E:** agreed; how its books work explained (below).
- **F:** agreed; **cashiers do not see it** (owner and managers only).

**E, the books of a sale day (explained 12 November):** a 10,000 product at 20%
off: sales 10,000 (4000), discount 2,000 (4100, taken off sales), money in
8,000; the profit and loss shows net sales 8,000. Its cost (say 3,000) does not
change, so its margin goes from 7,000 (70%) to 5,000 (62.5%). The service
charge is worked on the price after the discount, points on what was paid, a
refund gives back what was paid. Each sale day is named and its discounts kept
under its name, with a report of what it brought: what was sold during it
against the same days before, the discount given, and the profit gained or
lost.

## 6. The books: every gap before they are guaranteed to anyone (6 November 2026)

What the books already do is strong (double entry posted by every record, nothing
edited, months locked, the year closed, stock at average cost with the cost of
each sale, waste, count and price differences on their own accounts, cash
sessions, cards, platforms, the bank, prepaid expenses, equipment, payroll, tips,
deposits, customer and supplier accounts, and "Do the books tie?"). What is
lacking, in the order it matters:

**Blockers (before the system is guaranteed to a customer):**

1. **Never run with real money.** Every record is a test. Run the café on it for
   2–3 real months, close each month, and have an outside accountant check the
   trial balance and balance sheet against the bank statement, the safe and a full
   stock count.
2. **No backups.** The free plan keeps none, and no restore has been drilled (with
   plan 1, the owner's call).
3. **Supplier bills in dinars only.** Bills and payments in dollars, or both
   (plan 5 A).
4. **Balance-sheet accounts added only by a migration.** The owner cannot add a
   second bank account, a loan, or another asset or debt; there is one bank
   (1020) and no loan account. Plan: add them from Chart of Accounts, placed by
   their kind; more than one bank, each reconciled; loans with their repayments
   and interest.
5. **No tax.** Out of scope by request. Plan: tax as an option per café (sales tax
   or VAT on sales, tax on purchases where it is claimed back, the rate set by the
   owner, a tax report for each period).

**Important (a customer can start without them):** 6. **Payroll:** no deductions the law asks for (social security and the like)
worked out; no payslip; no leave, holidays or sick days; overtime only by the
day. 7. **Loyalty points** are a discount when taken, not a liability while held.
Plan: book points as owed as they are earned (optional, per café). 8. **Cards and platforms typed by hand:** totals come from the terminal's report,
the bank's file or the platform's statement; nothing from the bank or the
platform itself (Talabat needs a partner account). 9. **Reports:** no comparison with last month or last year, no budget against
actual, no cash flow by the indirect method, no notes; a year of dates at most
for the cash flow and the analysis. 10. **No monitoring:** no error alerts or uptime checks, and no channel for alerts
or the daily brief (WhatsApp and email chosen, not set up). 11. **Smaller gaps:** - a supplier's refund in cash needs a journal by hand; - no back-dated supplier credits; a bill is dated no earlier than its delivery; - one dollar only, at a rate typed by a manager; dollars are not revalued at
month end; - money moved through the till or the safe is dated the day it moves; - a prepaid expense is changed only by cancelling it and recording it again;
a month's share is a whole month, released by a press, not by itself; - a payroll is shared between places by where people work, not their hours; - an approval limit on purchase orders by total only, with no second approver.

**Before selling:** do not promise a "guarantee" in absolute words. Promise what is
true (every record double-entry, balanced, locked and traceable), back it with
support, and have a lawyer write the terms (with plan 2).

**The owner's decisions (8 November 2026):**

1. **Tax:** not known yet; the system must be able to take it later: tax built
   in, switched off, its kind and rates set by the café when the time comes.
2. **Payroll, social insurance (optional per café, on or off):** two parts,
   both paid to the government: **12% of the salary paid by the company** (its
   cost: Dr a social insurance cost, Cr social insurance owed) and **5% of the
   salary deducted from the person's pay** (Cr social insurance owed); paying
   the government clears what is owed (Dr owed, Cr bank or safe). On the
   payslip, the payroll and a monthly report of what is owed.
3. **Loyalty points as money owed:** optional per café.
4. The smaller gaps: **accepted** (a supplier's cash refund as its own button;
   back-dated supplier credits and bills dated as the supplier dated them,
   within open months; a prepaid expense's months released by themselves and
   editable before the first is posted; payroll shared between places by the
   hours clocked at each); social insurance also on or off **per person** (a
   trial period); **not done: g** (purchase order limits by supplier or month,
   a second approver). _d_ and _c_ decided (12 November), below.
   - _d, as it is:_ the drawer closed yesterday 20,000 short (posted to 6300);
     the ice paid from it yesterday, recorded today, lowers what today's drawer
     should hold, so today's count is 20,000 over (6300 again). The month is
     right (6300 nets to nothing, the ice is a cost) but each day's drawer
     shows one short and one over. _Proposed:_ when the day it was paid is
     closed with a short, the late payment explains that short: the cost is
     dated that day, the short cleared (Dr the cost, Cr 6300), today's drawer
     untouched; a payment larger than the short, or a day with none, is
     recorded today as now.
   - _c, a live rate:_ public rate services give the Central Bank's official
     rate, not the market rate cafés take dollars at; the market rate is posted
     daily by exchange sites and channels with no steady service to read it
     from. _Proposed:_ each morning the system fetches a reference rate and
     shows it beside the manager's; one tap takes it, or the manager types the
     market rate; a warning when the two differ by more than a set percentage.
     A market-rate source added later if a reliable one is found.
   - **Decided (12 November):** _d_ **to be fixed as proposed** (the late payment
     explains that day's short, up to its amount, on the audit trail). _c_:
     **no daily rate**: the rate changes by the minute, so **every record that
     needs it takes its own rate, typed at the time** (a dollar payment at the
     till, an exchange, a bill or a payment in dollars); the last rate used is
     offered to start from; a warning when it is far from the last one; each
     record keeps its rate. Recommended safeguard: a cashier may type a rate
     within a small band of the last one a manager used; beyond it, a
     manager's PIN; a report of the rates each person used.
5. **Service charge:** already built (0090): a percentage set for each way of
   selling (dine-in, takeaway, the café's own delivery; never a platform), so
   dine-in only is the percentage on dine-in and none on the rest; shown on the
   bill and the receipt, apart from the products; kept in 4300 Service charge.
   For now it stays the café's own; later, as an option, it can be kept as owed
   to the government (a debt account) instead.

## 7. Security: every gap found (6 November 2026)

Checked: the code, and the live database read-only (its grants, row-level
security, storage rules, users, and Supabase's security advisors). Not done:
an attack on the live site; that needs the owner's word or an outside tester.

What holds: no one signed in can write to a table; row-level security is on
for every table; each of the 332 functions a signed-in person can call checks
their permission first; a stranger who signs up sees nothing; a second step,
once turned on, is enforced by the database itself; approval PINs are hashed
and lock after five wrong tries; records are never edited or deleted; files
are private by café; the six functions open to the public each need a key
kept as a hash; practice only lowers what a person can do; no secret is in
the code or its history; no service-role key is used.

**Done on 6 November:** Next.js 15.5.26 → 15.5.29 (a critical hole in its
image service and a Server Actions crash), sharp 0.35.5, PostCSS 8.5.32 (made
the version Next uses), source-map-js 1.2.2.

**Urgent (the owner's own hands):**

1. Turn on the second step for the owner and every manager: none of the 6
   users has one (checked 6 November).
2. Change the owner's password and the approval PIN 4096: both have been
   written in chats.

**High:** 3. A second step and strong passwords on the Supabase, Vercel, GitHub and email
accounts: each one opens everything, outside the app's controls. 4. Backups (with plan 1): nothing can be restored today. 5. Leaked-password protection is off (Supabase Auth; may need the paid plan).
Open sign-up off; passwords of 10 characters or more (Supabase settings, not
readable from here). 6. Zod 3 can be made to use up memory by a huge input (fixed in 4.6.6, a major
version: every form's checks are retested).

**Medium:** 7. The page policy (CSP) limits framing and plug-ins but not scripts: add
`script-src` with a nonce for the two inline scripts, and `connect-src` to
the café's Supabase address. 8. Phone clock-in can be relayed: a colleague at the shop sends the six-digit
code to someone at home. Add a check that the phone is on the shop's Wi-Fi
or near the shop (the owner chooses), and flag clock-ins far apart in time
from the screen's code being shown. 9. No alerts: no error monitoring, no uptime checks, no warning of many failed
sign-ins or of a sign-in from a new country. 10. Shared tills stay signed in: an idle lock that asks the cashier's PIN after
a few minutes, so a sale is never rung up under someone else's name.

**Low (tidying):** 11. 43 helper functions without a fixed `search_path` (none runs with raised
rights); `citext` in the public schema. **Done:** `0099` fixed the rarely
called ones; `0122` the last 24 (measured: 1 to 4 millionths of a second a
call, so the earlier worry that it would slow every sale did not hold);
`0123` moves `citext` to `extensions`. 12. Sales kept offline stay in that browser until sent.

**Before selling:** an outside penetration test by a security firm, and its
report kept for customers' IT people.

**The owner's decisions (7 November 2026):**

- 1. The second step: set up when everything is finished and the system is
     ready to sell.
- 2. The password and PIN: the owner changes them later; keep reminding.
- 3. The accounts' second step: at selling time.
- 4. Backups: with the Supabase upgrade before selling.
- 5. Leaked passwords, sign-up, password length: later, with 4.
- 6, 7, 11: explained; none slows the system (Zod 4 checks faster than Zod 3; the
  page policy is a header the browser reads, and the signed-in pages are made
  fresh already; a fixed search_path and moving citext change no speed);
  **to be fixed** (the owner, 7 November).
- 12. Sales kept offline: **to be fixed** (the till shows how many wait to be
      sent and warns before signing out or closing; the manager is told when a till
      has kept sales too long; what is kept is encrypted on the device).
- 8. Phone clock-in: the phone must be **near the shop or inside it** (its
     location, within a distance the owner sets); **not** tied to the shop's Wi-Fi.
- 9. Alerts: **to be fixed** (error monitoring, uptime checks, many failed
     sign-ins, a sign-in from a new country).
- 10. The idle lock on shared tills: **optional, switched on or off** in
      Settings (with the minutes).

## 8. Speed: as fast as possible, staying on Supabase and Vercel (6 November 2026)

**Decision so far:** no physical server at the café. It would be fast inside the
café, but brings power cuts, a disk with no backup, no access from home or the
phone, branches that cannot see each other, and an IT job at every café sold to.

**What was measured (live, read-only, 6 November):**

- The database (Supabase, eu-central-1) and the app (Vercel, fra1) are both in
  Frankfurt: a few milliseconds apart. Iraq to Frankfurt adds about 0.1–0.2 s a
  request.
- The till is quick: a sale 0.06–0.17 s in the database, the menu about 0.05 s,
  open bills about 0.04 s.
- The slow parts:
  - `daily_brief` 0.6 s on average, 5.5 s at worst; `current_alerts` 0.5 s, 3.7 s
    at worst; both run each time the dashboard opens.
  - `report_reconciliation` 0.24 s (3.1 s at worst), `report_sales_analysis`
    0.14 s (3.0 s at worst), `menu_costing` 0.11 s (1.7 s at worst),
    `report_purchasing`, `report_purchases`, `period_close_checklist`,
    `report_staff`, `report_profit_and_loss_by_place` 0.2–0.3 s each.
  - The spikes of seconds come from the free plan's small shared computer.
  - Free plans: Supabase sleeps after a week unused; Vercel starts cold after a
    quiet while (0.5–2 s on the first page).
  - The middleware checks the sign-in before every page, and for anyone without
    a second step it asks about it again, which can be a trip to Frankfurt each
    time.

**The plan, in order:**

1. **Measure from the café.** A small Speed page: the trip from the device to
   the app, the app to the database, and each function's time on the page just
   opened (Server-Timing), saved so the owner can send it. The owner says which
   screens feel slow and how many seconds.
2. **Make my slow code fast (free).**
   - The daily brief and the alerts worked out every few minutes in the
     background (pg_cron) and kept; the dashboard reads what was kept, at once.
   - The heavy reports looked at one by one (indexes, fewer passes over the
     sales); their figures for closed days kept, not worked out again.
   - The sign-in check: the newer signing keys, so the token is checked on the
     spot without a trip; the second-step question asked once a session, not on
     every page.
   - Every page loads its data in parallel, shows its frame at once and fills in
     (loading states), and links fetch the next page ahead.
3. **Paid plans (with plan 1):** Supabase Pro (about $25 a month: no sleeping,
   its own computer, daily backups) and Vercel Pro (about $20 a month: far fewer
   cold starts). Removes the random spikes.
4. **A till that never waits for the internet.** Every till action (tables,
   discounts, customers, dollars, refunds) done on the device at once and sent
   to the cloud in the background, with the database still checking each one as
   it arrives. Local-server speed for the cashier, and the till keeps working
   when the internet drops. The largest piece of work; it matters most for
   selling to other cafés.
5. **A closer region (Vercel Dubai, and a Supabase region near it) only if the
   measurements show it.** Iraqi traffic often goes through Europe anyway, and
   moving the database means a new project.

**Recommended:** 1 and 2 first (free), 3 with the Supabase decision, then 4.

**Why the cloud, not a server in the café (recommended 6 November 2026):**

|                        | Supabase + Vercel (paid)                              | A server in the café                                                    |
| ---------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------- |
| The cashier's speed    | Fast once the till works offline (step 4)             | Very fast inside the café                                               |
| From home or a phone   | The same everywhere                                   | Slow or impossible unless opened to the internet (a risk)               |
| Power cuts             | Not affected                                          | Down with the power; needs a UPS and generator; data can be damaged     |
| Backups                | Daily, by themselves (Supabase Pro)                   | Someone does them and tests them, every day                             |
| A broken machine       | Theirs, replaced in minutes                           | Ours: days without the system                                           |
| Security updates       | Done for us                                           | We patch the server, the database and the network                       |
| Branches               | All see the same books at once                        | Each still reaches the server over the internet                         |
| Selling to other cafés | Set up in minutes; one update reaches all             | A server to install, visit and repair at each                           |
| Cost                   | About $45 a month ($25 Supabase Pro + $20 Vercel Pro) | About $800–2,000 at first (PC, UPS, backup disk), then time and repairs |

**What staying on the cloud needs, in order:**

1. Supabase Pro: its own computer (no spikes of seconds), no sleeping, daily
   backups (which plan 7 needs anyway).
2. Vercel Pro: far fewer cold first pages, and logs kept longer for finding
   problems.
3. Step 2 above: my slow code made fast (free).
4. Step 4 above: the till that never waits for the internet.
5. Monitoring: the owner told when the site is down or errors appear (with
   plan 7, item 9).
6. A second internet line at the café, such as a 4G router, so the books sync
   when the main line is down (cheap; covers most outages).

**The owner's decisions (8 November 2026):** everything kept. The Speed page is
**for the system's administrators only** (the owner and Claude, at the level of
the whole system, plan 9's admin console), never for the cafés and shops it is
sold to: a café owner is not an administrator. The **till that never waits for
the internet is really important** to the owner: moved up the order. The 4G
backup line explained (below).

**The 4G backup line:** a second internet line from a mobile network, so the
café stays online when the main line drops.

- _How:_ a router that takes two lines (the main line and a 4G SIM) and switches
  to the 4G one by itself within seconds when the main one fails, and back when
  it returns (a "dual-WAN" or "failover" router); or, simpler and cheaper, a
  separate 4G router the devices are moved to by hand.
- _Cost:_ about $80–200 for a two-line router, or $40–80 for a plain 4G router;
  a data plan of about $10–20 a month.
- _Data:_ the app uses little once loaded (a sale is a few kilobytes); about
  1–3 GB a month for a till.
- _Rules:_ a different company from the main line (one fault takes down one, not
  both); the router and modem on the UPS; the router near a window for signal;
  tried once a month by unplugging the main line.
- _With the offline till:_ the offline till covers short drops for selling;
  the 4G line keeps everything else online (the other screens, Talabat's tablet,
  the phones' warnings). Card terminals usually have their own SIM.
- It is hardware, not software: the café's purchase; a good part of the
  hardware kit (plan 11, item 5) when selling.

**When a server in the café would be chosen instead:** only where the internet
is down for days, not hours, or a law requires the data to stay in the
country. Nothing in the system ties it to the cloud: the database can be moved
later if that ever happens.

## 9. Running many cafés: support, maintenance and people (6 November 2026)

The owner is not a software engineer. The aim: most problems never need one.

**Honest answer:** with the first 3–10 cafés, the owner and Claude can run it,
if the system is built so most problems never need an engineer. From the first
paying café there should still be one human developer on call (freelance, a
small retainer). Later, people are hired, mostly from cafés, not engineers.

**The kinds of work, and who does each:**

| Work                                 | How often      | Who                                                                                                                             |
| ------------------------------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Selling and setting up a café        | Each new one   | The owner, with a setup wizard (details, menu imported from Excel, staff invited); practice mode, help and videos already exist |
| Training staff                       | Each new one   | The app (practice, ? help, videos) and the owner's one-hour visit or call                                                       |
| "How do I…?"                         | Daily at first | The owner with the help pages; later a support person                                                                           |
| The café's own mistakes              | Weekly         | The café, in the app (every correction exists); the owner guides                                                                |
| A real bug                           | Sometimes      | Claude: the owner sends a screenshot and what happened; fixed, tested, sent; every café gets it at once                         |
| Supabase or Vercel down              | Rare           | No one can fix it; wait; the offline till sells (plan 8); the owner tells the cafés                                             |
| Printers, tablets, drawers, internet | Often          | A local hardware technician as a partner; a list of tested devices                                                              |
| Accounting questions                 | Monthly        | A partner accountant                                                                                                            |
| A security problem                   | Rare           | Claude and the backup developer, with a written playbook                                                                        |

**What could go wrong, and how it is handled:**

| Problem                                                 | What is done                                                                                              |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| A till cannot sell                                      | It sells offline (plan 8); answered within 15 minutes; system or their internet checked                   |
| An update breaks something                              | Every change through the full tests and a test copy first; Vercel rolls back in one click (the owner can) |
| A café spoils its data                                  | Nothing is truly deleted; corrections by reversal; daily backups (Pro)                                    |
| Someone's account hacked                                | Deactivated in People; two-step and the audit trail show what they did                                    |
| The owner's Supabase or Vercel account locked or hacked | Two-step on everything; a second trusted person with emergency access                                     |
| The owner sick or away                                  | The support person and the backup developer have written steps and access                                 |
| Claude makes a mistake in code                          | Tests catch most; nothing untested is pasted; rollback undoes the rest                                    |
| A café disputes a figure                                | "Do the books tie?" and the audit trail show who did what, when                                           |
| A café wants its own feature                            | If every café gains, built for all (behind a switch); if not, no, or charged for                          |
| A café stops paying                                     | Read-only, then closed; they can export their data                                                        |

**What to build before selling, so it stays manageable:**

1. One shared system for all cafés (below).
2. Database changes applied automatically, not pasted by hand into each.
3. A test copy of the system: every change tried there first.
4. The owner's admin console: every café on one page (last sale, errors, internet
   trouble, payments, who needs help).
5. "Report a problem" reaching the owner with the screen, the time and the error.
6. Support access only with the café's permission, recorded.
7. Monitoring: the owner told before the café calls (plan 7 item 9, plan 8).
8. Backups and restoring one café (Supabase Pro).

**People, step by step:** now the owner and Claude; before the first paying café
a freelance developer on a small retainer (Next.js and Supabase), a partner
accountant and a local hardware technician; at about 10–20 cafés a support person
who has worked in cafés; at about 30–50 a full-time developer.

**Day to day:** one WhatsApp Business number plus the in-app reports; three levels
of urgency (cannot sell: 15 minutes; a wrong figure: the same day; a question:
within a day); updates once a week with a short "what's new" to all cafés; a
written agreement with each café (what is supported, response times, who owns
the data, limits of responsibility); start small (the owner's café 2–3 months,
then 2–3 friendly cafés at a discount for 2–3 months, then sell).

**Claude's limits:** works only when a session is open (no 2 a.m. calls, no
watching alone: hence monitoring and the backup developer); remembers only what
is written in the project between sessions (hence these plans); can make
mistakes (tests catch most; a human developer can check in an emergency). Every
account in the owner's name, with two-step, and a second trusted person with
emergency access.

**The four questions answered (6 November):**

1. _Separate systems per café, or one shared?_
   - Separate: one café can differ, a problem cannot spread, data is easy to hand
     over; but every update is done once per café, the copies drift apart, each
     bug is fixed several times, it costs more, and someone must remember who
     has which version.
   - Shared: one update reaches every café, one place to watch, back up and
     support, the cheapest, and already built so (every record carries its café;
     the database refuses one café another's data); but a bad update reaches all
     (hence the test copy and rollback), an outage reaches all (the offline till
     sells), a very large café could slow others (a bigger plan, or moved out),
     and one café's data is removed by a script.
   - **Recommended: shared.**
2. _In a shared system, can one café be changed and not the others?_ Yes, as
   settings, not separate code: settings per café (most differences already are);
   feature switches per café (built for all, on only where asked); and a pilot
   group that gets a new version a few days before the rest. Not code for one café
   alone: make it a switch, or charge for it.
3. _Paid once or per café?_ Shared: once, growing with use, not with the number
   of cafés. Supabase Pro about $25 a month (a small database computer, 8 GB of
   database, 100 GB of files, daily backups), its computer raised as cafés grow
   (Small about $15 more, Medium about $60 more); Vercel Pro about $20 a month per
   person on the team, not per café. **Vercel's free plan does not allow
   commercial use: Pro before any café pays.** Separate: about $10 or more per
   café per month more for each Supabase project. About $45–60 a month up to ten
   cafés, $60–110 for 10–30, $110–200 for 30–60 (prices to be checked on the
   pricing pages before deciding).
4. _Will they run out of space?_ No, for years. The live database is 28 MB today,
   mostly the system itself. A sale with everything it records is about 5–10 KB:
   a busy café (300 bills a day) about 0.5–1 GB a year; 20 busy cafés 10–20 GB a
   year (8 GB included, then about $0.125 a GB a month). Photos and documents are
   10 MB at most, usually 0.2–1 MB: 100 GB is about 100 café-years. Vercel's
   allowance (about 1 TB a month on Pro) is far beyond what tills and reports use.
   The real limit is the database computer's speed, raised a step at a time.

**The owner's decisions (12 November 2026):** all agreed. The technical part is
built with the technical steps: one shared system; the safety net (a test copy,
database changes applied by themselves); the owner's admin console (every café
on one page, the Speed page for administrators only, each café's plan and
switches); "report a problem" with the screen, the time and the error; support
access only with the café's permission, recorded; restoring one café's data; **a
new version to a pilot group of 1–2 cafés first** (wanted); a café that stops
paying: **7 days' grace**, then read-only, then closed, its data exportable at
any time. **The people part is kept for before selling** (who does what, people
step by step, day to day, what could go wrong, Claude's limits).

## 10. One flexible system for every business (6 November 2026)

The owner's decision: build one system that works for cafés, bakeries,
restaurants and suppliers, made complete for all of them; at selling time,
parts are only switched on or off. Configure, never customise.

**It does not spoil what is built, by these rules:**

1. New parts are new (tables, functions, screens beside the old); nothing
   existing is rewritten for them, as with every migration so far.
2. Everything new starts switched off: The Sixty's keeps working as today.
3. Every change passes all the tests before it goes live (1,020 unit tests,
   75 browser suites, 93 database tests).
4. The three changes that touch the core are known: selling stock items
   directly (the sale engine), station printing (printing), price lists per
   customer (pricing). For each, today's behaviour stays the default, with
   extra tests.

**What "no more updates" can mean:** no system goes without updates (bugs, laws
and tax, devices, platform files, requests). The aim: about 90% of what a new
business needs is switches and settings, no code; the other 10% is built once,
for everyone, behind a switch; never a version for one customer.

**What fits today:** cafés with a kitchen, fast food, casual restaurants and
bakeries (tables, open and split bills, split payments, sizes and add-ons,
deals, time prices, service charge, tips, recipes and costing, production,
use-by, delivery platforms, pre-orders, branches and a central kitchen,
approvals, offline sales); and much of a supplier (stock by place, transfers,
counts, purchasing, suppliers, returns, batches, barcodes, selling by weight,
wholesale customers on account with limits, terms, invoices and payments
(0077), full books).

**Missing for a full-service restaurant:**

- a kitchen screen, or printers per station (grill, cold kitchen, bar): today
  one ticket prints on the till's own printer;
- waiters ordering on their phones at the table;
- courses (starter, main, dessert), each sent when it is time;
- moving and joining tables, seat numbers;
- reservations and a waiting list;
- a menu engineering report (what sells well and earns well) as one report.

**Missing for a supplier or a business with inventory only:**

- selling stock items directly (today all that is sold is a menu product);
- a price list per customer (today only a percentage off the menu);
- quotes and sales orders before the invoice;
- delivery notes, drivers and routes;
- customer returns and credit notes for wholesale;
- selling by the carton or case;
- use-by for bought goods (plan 5 B);
- a setup with no till at all;
- tax on invoices (plan 6).

**How they fit the plans:** two choices for each business, by the same switches:

1. The type of business, chosen at setup, deciding what is shown by default:
   Café (as today); Bakery (café, production, wholesale on account);
   Restaurant (café, kitchen screens, waiter phones, courses, reservations);
   Supplier (stock, purchasing, wholesale sales, delivery notes, the books;
   no till, tables or menu screens).
2. The size of plan (Starter, Complete, Business: the selling plan), deciding
   how much of that type, and how many branches or warehouses.
   The books, the security and the updates are the same for all.

**The order to build it:**

1. The foundation: plans, switches and the type of business.
2. The base every business needs: plans 3, 5, 6, 7, 8 and 9.
3. The restaurant parts.
4. The supplier and wholesale parts.
5. Practice tasks, help and videos for each type of business.

**The caution:** building everything first is a long time with no income and no
real users of the new parts. The middle path: the foundation first, then each
part tried by one friendly restaurant and one friendly supplier, for free, while
it is built. Everything is still built before selling.

**The owner's decisions (12 November 2026):** all agreed. Asked: an order the
customer builds on their own phone from the menu, shown as a QR code the waiter
scans: **added** (with plan 11, item 4, below).

## 11. What the other plans did not cover (6 November 2026)

1. **Going live at The Sixty's** (the real start of everything; the other plans
   say "run 2–3 months with real money" but not how to change over safely):
   - a date: a quiet day at the start of a month, so the first month's books are
     clean;
   - the test records cleared, keeping the set-up (`supabase/remediation/
start-fresh.sql`);
   - opening balances on day one: the till's and the safe's cash, the bank, a
     full opening count of every item (or the first sales are costed at
     nothing), what is owed to suppliers, the equipment;
   - each person's own login, practice finished before day one, the second step
     for managers;
   - two weeks with the old way kept beside it, the day's sales and cash
     compared each day;
   - a daily checklist for the first month, and the first month's close checked
     with the accountant.
2. **Legal and business basics before selling:** the company registered; the
   system's name and brand registered; terms of service (what is included, who
   owns the data (the café), the limits of responsibility, cancelling); a
   privacy policy (customers' phone numbers, staff details and pay: what is
   kept, why, for how long); how long the law asks records to be kept (the
   accountant says; the system deletes none); professional liability insurance
   where it can be had.
3. **An independent code review by a human developer** (a week or two), besides
   plan 7's penetration test: someone other than Claude knows the system, finds
   what was missed, and starts as the backup developer of plan 9.
4. **What the café's customers see** (what often wins the sale): a QR menu and
   ordering from the table; receipts, points, offers and birthdays by WhatsApp;
   the café's own online ordering for pickup and delivery (no 20–30%
   commission); a customer screen at the till. Parts behind plan 10's switches,
   and good add-ons to charge for.
   **The order built on the customer's phone (the owner, 12 November):** a QR on
   the table opens the café's menu in the phone's browser (no app; in the
   café's languages, with photos, sizes, add-ons, notes). Two ways, a switch per
   café:
   - **A (the default): a QR to the waiter.** "Ready" shows a QR holding the
     order (the exact item codes, sizes, add-ons, quantities and a check
     number) and a short code to type if the camera fails; the waiter scans it
     with a phone or the till; it lands on that table's bill; the waiter checks
     it with the customer and confirms; only then does it go to the kitchen or
     the bar.
   - **B (optional): straight to the till**, as an order waiting for staff to
     accept.
     A scan reads whole or not at all, never half or wrong. Prices always come
     from the system, never from the QR (a forged code changes no price); what
     changed since the customer chose (sold out, a new price) is shown to the
     waiter before confirming. Customers without a smartphone order as before.
5. **A tested hardware kit:** a short list of devices tried with the system
   (receipt printer, cash drawer, barcode scanner, label printer for batches and
   use-by, tablet, kitchen printer), sold as a kit with setup at a margin; a
   small UPS for the till and the router (power cuts).
6. **Sales materials:** the practice café as the demo; a simple website with
   short videos in three languages; The Sixty's own story after going live, in
   real numbers.
7. **Discipline while building:** no new features in the first two weeks of real
   use, only fixes; one change at a time on the live system, with a short note
   of what changed. From now on.

**The owner's decisions (8 November 2026):** items 1, 2, 3, 5 and 7 kept for
later, before selling, apart from the technical plans; item 6 only its first
point (the practice café as the demo); items 4 and 6's demo to be worked on.

## 12. Running it every day without stopping (17 November 2026)

The system is built; what was missing is what keeps it running. Found on 16 and
17 November, after `0098` was passed over on the live database (a change pasted
by hand, with nothing keeping track). Each item says what it is for, who does
what, and what it costs. **Not yet checked by the owner**: to be brought up
when the owner asks for "the running plan".

**What it covers, and what it does not.** With A to E done, the worst cannot
happen unseen: losing the data, a database change skipped or wrong, a broken
change reaching the café, the system down with nobody told, the project paused.
What stays: the café's own internet (F), Supabase or Vercel having a bad day
(wait; nothing is lost with C), a mistake no test catches (K), someone getting
into an account (I), and nobody to call at night (J).

**In the order to do them:**

- **A. Tests that run by themselves.** Today the tests run only when Claude
  runs them in a session; there is nothing on GitHub.
  - GitHub runs types, lint, the unit tests and the database tests on every
    change, and a change that fails cannot be merged. The browser tests run
    every night and before a release (they take about an hour).
  - Claude sets it up. Nothing from the owner. Free (a private repository has
    2,000 minutes a month free; to be watched).
- **B. Told when it is down.** The alerts live inside the app: when the app or
  the database is down, so are they.
  - A small "is it well?" address that answers only when the app reaches the
    database (Claude). An outside service asks it every minute and messages the
    owner's phone when it fails, and again when it is back.
  - The owner makes a free account with such a service (UptimeRobot or Better
    Stack) and gives it their phone; Claude gives the address to watch.
- **C. Backups.** Plan 1: Supabase Pro (about $25 a month), a nightly copy kept
  outside Supabase, and a restore practised on a copy, then every three months.
  - **Before the first real sale**, not only before selling.
  - The outside copy may go to the owner's Google Drive or to Cloudflare's
    storage (R2, free up to 10 GB); the owner chooses.
- **D. Database changes that cannot be skipped.**
  - **D1, now, nothing needed from the owner:** every migration writes its own
    line in a table as it is applied, and a check lists what the live database
    is missing, in order. `0098` could not have been passed over.
  - **D2, with Supabase Pro:** a test copy of the live database; each change is
    applied to the copy first, then to the live one, in order, by itself. The
    owner makes a Supabase access token for it (plan 9's safety net).
- **E. The right plans for a business.** Supabase Pro comes with C. **Vercel
  Pro** (about $20 a month) before any café pays: the free plan does not allow
  commercial use and keeps its logs one hour.
- **F. When the internet or the system stops: a sheet at the counter.** The
  till keeps quick sales and table bills and sends them later; nothing else
  works without the internet.
  - One printed page in English, Kurdish and Arabic: what still works, what to
    write on paper (deliveries, counts, clocking in), how to enter it
    afterwards, who to call. Claude writes it; the owner prints it.
- **G. How a change goes live.** One change at a time; tests (A), the test copy
  (D2), then the live system **at a quiet hour, never during service**; Claude
  checks it afterwards and writes one line of what changed.
  - The app goes back to the version before in one press (Vercel). The
    database does not: that is what C is for.
- **H. Looked after on a rhythm.**
  - Every week, ten minutes: the backups ran, no errors, Supabase's warnings.
    Claude can do it by itself on a schedule and message the owner only when
    something is wrong.
  - Every month: the libraries the system is built on are brought up to date
    (nothing does this today), through A.
  - Every three months: the restore practice (C).
- **I. Security (plan 7, items 1 to 5).** The second step on every account
  (the app, Supabase, Vercel, GitHub, the email); the owner's password and the
  approval PIN 4096; leaked-password protection and sign-up off in Supabase; a
  "not a robot" check (Cloudflare Turnstile, free) on sign-in and on the phone
  order form; the outside security test before selling.
- **J. Someone to call.** Claude works only when a session is open. Before
  other cafés depend on the system: one technical person who can be called in
  an emergency (the human code review, plan 11, is the time to find them), and
  plan 9's people part.
- **K. A month of real trading at The Sixty's**, with the month closed in the
  books, before selling (plan 11). No new features in its first two weeks.
- **L. The system's own address.** Before selling: a domain of the brand's
  (about $10 a year), pointed at Vercel, and `support@` forwarded to the
  owner's inbox. Cloudflare for the domain, the forwarding, C's storage and
  I's check; **not** its shield in front of the site (Vercel has its own, and
  two do not sit well together), unless the system is attacked.

**Who starts what:** A, B's address, D1 and F need nothing from the owner. C,
D2 and E wait for Supabase Pro and Vercel Pro. B's account, I, J and L are the
owner's to start.

**Staying on Supabase and Vercel:** weighed on 17 November and kept. The big
clouds need a full-time engineer; a rented server makes backups and failures
the owner's own; the system is built deep into Supabase (sign-in, permissions,
about a thousand functions, files, nightly jobs), so moving is months of work
for nothing a café would notice. The data is ordinary PostgreSQL and can be
taken out at any time. To be weighed again if plan 8's measurements are bad,
if many cafés make the cost grow, or if either changes its prices or rules.

## 13. What the owner finds while checking (opened 17 November 2026)

The owner is going through the system. Each thing found is added here as it is
said; **nothing is started until the owner says "start"**, and then they are
worked on together. Given back when the owner asks for "the checking plan".

1. **A meal deal shows what it costs, and suggests a price** (17 November).
   Making a deal (Products → Meal deals) only asks for a price; what the deal
   costs and gives away is seen afterwards, in Reports, once it has sold.
   While the deal is being made, as the price is typed:
   - the full price of what is in it, and what it costs to make;
   - what the deal gives away, in dinars and as a percentage;
   - the margin left at that price, in red below the target margin (`0105`) or
     below cost;
   - a suggested price: the lowest that keeps the target margin, rounded to a
     clean number;
   - for "any of a category", a range, from the cheapest choice to the dearest.

   Only for those who may see costs (`cost.view`), as elsewhere.

2. **The practice videos with the system itself in each language** (17
   November; plan 4, agreed on 12 November and **not done**: step 14 only added
   a tick that reads the captions aloud with the device's own voice).
   - Today: one recording a task, 18 of them, made on 4 November with the app
     in English. In Kurdish or Arabic only the captions change.
   - Each video recorded three times, the app in English, Arabic and Kurdish
     (right to left for the last two); the one in the person's language is
     played. `tests/e2e/videos.e2e.mjs` records them; it needs the language set
     for each run, and `src/lib/help/videos.ts` a file for each language.
   - Videos for the four tasks that have none (`kitchen_send`, `reservation`,
     `quote`, `delivery_note`).
   - The voice: English and Arabic generated. **No Kurdish voice for now**
     (the owner, 17 November): few devices have a Sorani voice. In Kurdish the
     video plays with the Kurdish screens and captions, and no voice.

3. **The tutorials follow what is switched on, and there is one for
   everything** (17 November; the owner's answers that day).
   - **The rule:** a feature that is off has no tutorial shown, whether it is
     off because it is not in the plan or because it was switched off; turned
     on, its tutorial appears with it.
   - **Which tutorials:** the practice tasks and their videos. The "?" help
     and the first-time tours stay as they are.
   - **How far:** a practice task and a video for **each of the 12 parts**,
     and for **each optional feature a café can switch on** inside them (the
     menu on customers' phones and orders from phones, loyalty points, social
     insurance, tax, dollars, meal deals, prices by the hour, sale days,
     packing, the service charge, price lists, quotes and delivery notes,
     courses and seats, the kitchen, reservations, customers on account,
     payroll, budgets, and the rest: the full list is drawn up first and shown
     to the owner).
   - **Today:** 22 practice tasks, 18 with a video. Only the four newest
     (`0120`) follow their part; the other 18 show whatever is switched on
     (making a batch shows with recipes off). Most optional features have no
     task at all.
   - Each new video is recorded in the three languages, as item 2.
   - **How deep (the owner, 17 November): advanced, not a first look.** For
     each role, almost every feature and every detail that role may meet in
     its work: not only the usual way, but what goes wrong and what to do
     then (a refusal and why, a manager's approval with their PIN, a mistake
     put right, the internet gone, a price or stock that changed meanwhile).
     Today's tasks are one short video of the usual way each (8 to 21
     seconds). Drawn up role by role, so that each person sees their own.

## 14. Marketing and the brand (17 November 2026)

How the system is named, shown and offered to other cafés. **Not started, and
not yet checked by the owner**: given when the owner asks for "the marketing
plan". It comes after the month of real trading at The Sixty's (plan 12, K):
marketing before then promises what has not yet been seen to work.

**What sells it:** proof before polish. The Sixty's running on it every day,
with real screens and real figures, is the strongest thing to show a café
owner. Made-up screens are never shown as the system.

**In the order to do them:**

1. **The brand's decision (the owner).** **Decided, 29 November 2026: OVIRA**,
   the company's name: **O**perations **V**isible, **I**ntelligent **R**outines
   **A**utomated. A company that automates the work businesses have always done
   by hand; the café system is its first product ("OVIRA for Cafés", then for
   bakeries, restaurants, suppliers), each café's own logo on its receipts as
   now.
   - **Domains, free that day (not yet bought, the owner's to buy):**
     **ovira.app**, the main address ($9.99 the first year, then $15), and
     **ovirahq.com** for email ($6.99, then $12.03); **getovira.com** free too.
     ovira.com and ovira.io are taken.
   - **Before it is fixed:** a lawyer's trademark search (a women's health
     product called Ovira is believed to exist, in another trade), and the
     Instagram handle.
2. **The name and the message (Claude; free).** Names to choose from, checked
   that the domain is free; one sentence of what it is; what it does for each
   kind of business (café, bakery, restaurant, supplier) and for each role; in
   English, Kurdish and Arabic.
3. **The logo and the colours (a designer, ideally local; one fee, not known
   yet).** A clean file that holds on a receipt and on a signboard. Not
   generated: generated logos do not hold up, and Kurdish and Arabic letters
   come out wrong.
4. **The website (Claude; free, on Vercel, with plan 12 L's domain, about $10
   a year).** What it does, the three plans and their prices, "book a demo",
   in the three languages. The demo is the practice café (`docs/guides/demo.md`).
5. **The real screens (Claude; free).** Screenshots and short demo videos of
   the system itself in the three languages, recorded as the tutorials are
   (plan 13, items 2 and 3).
6. **The Sixty's own story (the owner; free).** Photos and short videos in the
   café by phone: the till in use, the day closed, the owner reading the
   figures. What changed since using it, in the owner's words.
7. **Printed and posted (Canva, connected already; free or its small plan).**
   A one-page sheet, a price sheet, post templates for Instagram.
8. **Advertising clips (Higgsfield, with scripts from Claude).** For mood only:
   a busy café, a phone showing a menu, a barista at a till. Real screens (5)
   are laid over them, never made-up ones.
   - The account is on the free plan with no credits (17 November). Plus: $39
     a month, or $27 a month paid by the year ($324); 1,000 credits a month.
     Ultra: $79, or $50 by the year ($600); 3,000. Prices of that day, in a
     sale.
   - **One month of Plus when the clips are wanted, a batch made, then
     cancelled**; not a year. Several tries make one good clip, so far fewer
     finished pieces than the credits suggest.
9. **Reaching cafés.** The first one or two friendly cafés (plan 2), then by
   word of mouth, visits with the demo, Instagram and WhatsApp. To be weighed
   with the owner when 1 to 7 are done.

**What it costs, as far as known:** the domain (about $10 a year), one month
of Higgsfield when wanted ($39), and the designer's fee. The rest is Claude's
work and the owner's time.

## 15. Talabat orders straight into the till, through UrbanPiper (29 November 2026)

**Kept for later, at the owner's word (29 November): not started until the owner
says so.**

**Today:**

- Talabat is a delivery platform in the system: its own prices, packaging,
  button on the till, order numbers and statements.
- An order still arrives on Talabat's tablet. The cashier types it into the
  till with its Talabat number, and the payout is matched to the sale by that
  number (Delivery platforms).
- So the books are right, but each order is typed twice, and a slip is possible.

**UrbanPiper** sits between delivery apps (Talabat among them) and a till: it
passes each order into the till, the order's status back to Talabat, and keeps
Talabat's menu, prices and what is sold out the same as the till's. Foodics
and Odoo reach Talabat this way.

**In the order to do them:**

1. **The owner asks UrbanPiper (before anything is paid or built).**
   - Whether they serve Talabat in Iraq, in Sulaymaniyah. A third party says
     their connector lists Talabat Iraq; this is not confirmed by UrbanPiper.
   - Their price for one café, and for more branches later.
   - Whether they take a new till system (ours) for certification, and how
     long it takes. Their support email: support@urbanpiper.com (their help centre); pos.support@urbanpiper.com, for till makers, is not confirmed.
   - That the café's Talabat account can be linked to UrbanPiper.
2. **Access for the build.** UrbanPiper's test (staging) keys, and their
   developer pages (api-docs.urbanpiper.com) reachable from Claude's working
   environment (the network setting; it could not be read on 29 November).
3. **Built (Claude), each part tested before the next:**
   1. **The places and the menu sent to UrbanPiper:**
      - each branch as an UrbanPiper store;
      - categories, products, sizes, add-ons with their groups;
      - Talabat's own prices, already kept apart in the system.
      - Sent again when the menu or a price changes, and on demand.
   2. **Orders received:**
      - A web address for UrbanPiper's order message, checked to be
        UrbanPiper's (its signature or key), never trusted otherwise.
      - Each order becomes a Talabat sale: its Talabat number, its lines and
        add-ons, Talabat's packaging, paid through the platform, as typed today.
      - Kept once only: the same order sent twice is the same sale (the keyed
        writes already do this).
      - An order for something not on the menu is held for the cashier, not
        guessed.
   3. **The order's status sent back:** accepted (or refused, with the
      reason), ready, out; a cancellation from Talabat voids the sale with
      its reason. The till shows a new Talabat order the way it shows orders
      from phones (`0119`): accept or decline, with a sound.
   4. **Sold out:** an item or a size marked off in the system goes off on
      Talabat, and on again; the store paused when the café is closed.
   5. **When it fails:**
      - UrbanPiper sends an order again when the till did not answer.
      - The till asks for missed orders (their "retry" request).
      - A manager is warned of an order not handled in a few minutes.
      - The Talabat tablet stays at hand as the fallback.
4. **Certification (UrbanPiper's).** Their test orders, menu and status checks
   on staging, then the switch to the live keys.
5. **Tutorials.** "A Talabat order on the till" added to the list
   (docs/TUTORIALS.md), in the three languages; and the settings card, the
   owner's: the keys, the stores, on or off.

**The questions for UrbanPiper (the owner emails them, 30 November).** Their
answers decide whether, and how, steps 2 to 5 are done.

A. **Coverage and price**

1. Is Talabat Iraq live through UrbanPiper today, in Sulaymaniyah (and Erbil,
   Baghdad)? Which other apps in Iraq do you connect (Toters, Lezzoo, Careem)?
2. What does one café pay: setup, monthly per branch, contract length, a trial?
3. Who pays: each café on its own, or us as the till maker for all our cafés?

B. **Our till as a new connection (we make the till system)** 4. How does a new till system become certified: the steps, the time, any fee? 5. Staging (test) keys and a test Talabat store: how are they asked for? 6. One connection for all our cafés: each café with its own UrbanPiper
account and keys, or one partner key for all? How is a café linked, and
unlinked when it leaves? 7. Limits on calls (rate limits), and the formal API documentation and its
versions.

C. **Orders coming in** 8. The order message's fields: the store's id, UrbanPiper's order id, and
**Talabat's own order number as printed on Talabat's statement**. 9. How each message is signed or authenticated, so we can refuse a forged one. 10. Resending: how often and for how long; can the same order come twice
(and with which id to recognise it)? 11. How long the till has to accept an order before Talabat cancels it; can it
be accepted automatically? 12. What comes with each order: item discounts and order discounts; **who
paid each (the café or Talabat)**; whether it is a **Talabat Pro** order and
the Pro discount's share; the delivery fee; packaging or other charges;
tax; paid online or cash on delivery; the customer's note.

D. **The order's status** 13. Which statuses Talabat takes from a till through you (accepted, refused,
ready, picked up, delivered, cancelled), and the refusal reasons allowed. 14. Talabat's rider: do we receive when the rider is assigned, arrives and
picks up? For the café's own riders, how it works. 15. A cancellation by Talabat or the customer after acceptance: is it sent to
us, with its reason, and whether the café is still paid?

E. **The money** 16. Does the order message, or any later message, give **the commission**, the
payment fee, and the **payout** expected for the order? 17. **Refunds and adjustments made after delivery** (missing item, complaint):
are they sent to us, with the order number and the amount charged to the
café? 18. **Disputes:** do you show them, or are they only in Talabat's partner
portal? 19. Is there a payouts or settlement report through your API, by order, that
matches Talabat's statement?

F. **The menu** 20. Talabat's limits on the menu sent through you: add-on groups (minimum and
maximum choices), sizes, images (size, format), names in Arabic and
Kurdish, descriptions. 21. A price for Talabat different from the café's: supported? 22. How long a menu change takes to show on Talabat; does Talabat approve it
first? 23. Item and add-on availability (sold out, back), and hours for a section
(breakfast): supported, and how fast?

G. **The store** 24. Open, closed, busy (longer preparation time), holidays: can the till set
them?

H. **Reliability and support** 25. If our system does not answer, do orders still reach the Talabat tablet,
or the café's UrbanPiper dashboard? Can the tablet stay as a fallback? 26. Your uptime, and support hours in Iraq's time zone, by email or WhatsApp? 27. Where order data is kept, and for how long.

**The owner's concerns (29 November), and how each is met:**

1. **Several cafés on the one database: never mixing their orders.**
   - Every record belongs to one café (`business_id`), and the database refuses
     any person or call another café's rows (row-level security). This is how it
     already sells to more than one café.
   - Each café has its own UrbanPiper account and its own store numbers. An
     incoming order is matched to its café only by the store number it carries
     (`platform_store_map`, one store to one branch of one café, never two),
     and only if it is signed with that café's own key, kept in that café's
     settings.
   - An order whose store is not known, or whose signature does not match, is
     refused and recorded for the system's administrator. It is never put into
     a café by guessing.
   - Each café's menu items are matched to its own sizes
     (`platform_product_map`). An item no café maps is held for the cashier.
   - A test, before it goes live: two cafés, the same Talabat order number in
     each, each landing in its own café only.
2. **Talabat's kinds of money on one order.** Each part is kept apart on the
   order (`platform_order`, designed in `0005`, its columns waiting since):
   - the menu price;
   - the item and order discounts;
   - who paid for a discount, the café or Talabat (`merchant_funded_discount`,
     `platform_funded_discount`, and `promotion.sponsor`);
   - the delivery and service fees;
   - the commission and the card fee;
   - refunds, adjustments, and what Talabat should pay against what it paid.

   **Talabat Pro** (its members' free delivery and discounts) is one of these
   discounts, with Talabat as its payer or shared. A Pro order costs the café
   only its own share, and the books show it as such: the sale at its menu
   price, the café's share of the discount as a discount, Talabat's share as
   money Talabat owes.

3. **What UrbanPiper gives, and what it does not.**
   - **Gives:** the order and its lines, the discounts and charges shown on the
     order, how it was paid, and the cancellations.
   - **Is not known to give, and is asked in step 1:** the commission, the
     Talabat Pro share, and the refunds Talabat makes days later.
   - **Not expected from it:** disputes. These are raised in Talabat's own
     partner portal, between the café and Talabat. They stay there.
   - So **the money is closed by Talabat's own statement**, as now; UrbanPiper
     only makes sure every order is there, with its number and its discounts.
4. **The statement audited, order by order (built with this plan).**
   - The statement is read and matched to each order, as now.
   - Each line is checked against what the order should pay. What the order
     should pay is worked out, not typed: the price, less the café's discounts,
     the commission at the agreed rate, and the fees.
   - The agreed commission rate is kept for each café and each platform, with
     the date it changed.
   - Every difference becomes an issue (`reconciliation_issue`), with its amount:
     - an order paid less than it should be;
     - a commission above the agreed rate;
     - a Pro discount charged to the café that Talabat should have paid;
     - a refund on the statement with no cancelled order;
     - an order missing from the statement;
     - a line with no order.
   - The manager marks each issue as disputed, with the case number Talabat
     gives, or as accepted with a reason. A dispute won shows on a later
     statement as an adjustment and closes its issue.
   - A report gives, for each platform and each month: what was sold, what was
     given away and who paid for it, the commission and fees, what was received,
     and what is still in dispute.

**The payout:** unchanged. Talabat's statement is still matched on Delivery
platforms; with the orders arriving by themselves, every one has its number,
so the matching only gets better. Talabat's commission is the same either way.

**What it costs, as far as known:**

- UrbanPiper's subscription: not known; asked in step 1.
- Claude's work: a few days for step 3, then UrbanPiper's certification time.

**Good:**

- No order typed twice, so no slip.
- Accepted faster.
- Talabat's menu, prices and what is sold out always the same as the till's.

**Against:**

- A monthly cost.
- One more company to depend on.
- UrbanPiper's time to approve.

**Other ways, if UrbanPiper says no or costs too much:**

- Deliverect, which sits between apps and tills the same way.
- Talabat's own connection for tills: Talabat approves till makers, which is
  harder for a single café's system.

## 16. Talabat's monthly statements read in full (29 November 2026)

**Kept for later, at the owner's word (29 November): not started until the owner
says so. Needs nothing from UrbanPiper:** it works from the files Talabat sends
each month.

**What Talabat sends each month (October 2026, read on 29 November):**

- the **Detailed report** (Excel): one line for each order, 53 columns;
- the **balance summary** (PDF): earnings, expenses, what Talabat owes;
- the **statement of account** (PDF): the month's debits and credits;
- an **invoice** for each paid service (for example TBGH-00174709, premium
  listing).

**What October's showed (129 orders, from 21 to 31 October):**

- **The menu value, 2,322,500, left the café 871,995 before the month's
  charges (37.5%), and 471,263 after them.**
- **Discounts paid by the café: 1,053,200, 45% of the menu value.** 103 orders
  had a 50% voucher. The café paid it all on 117 orders, and Talabat paid only
  35,938. This is the largest cost, larger than the commission.
- **Commission:** 336,908, 26% on every order, of the value after the café's
  discount.
- **Talabat Pro:** 40,000 (27 orders, 400 to 2,000 each); the customer paid no
  delivery fee.
- **Cash handling:** 6,397 (0.5% of cash orders; cards none).
- **The month's charges: 402,457.**
  - registration: 100,000;
  - tablet: 200,000;
  - premium listing: 84,607;
  - sponsored deals: 17,850.
- **The documents disagree.**
  - Commission: 336,908 against 332,228.
  - What is owed: 471,263 against 475,943 against 675,943.
  - The statement's first page leaves out the 200,000 tablet fee that its own
    lines include.
  - The 4,680 between them is one charged-cancelled order (4689139816): its
    commission was charged and nothing was paid.
  - One order (4681499187) was given a 115% discount, a total of −2,750, and was
    still charged handling.
  - A few cash orders were charged a handling fee other than 0.5%.

**Today the system:**

- records a Talabat sale at Talabat's menu price, typed with its order number;
- matches a pasted statement by order number, payout, commission and fees.

The voucher is not entered. **The sales and profit reports therefore show
Talabat at full price: about 1,053,200 more than was earned in October.** The
Detailed report, two tables side by side and 53 columns, cannot be read as it
is.

**The tablet's printed bill (seen 29 November, order #510):**

- The bill prints **Talabat's short number (#510)** at the top, and under the
  date **the ten-digit Order Id (4754409587)**, the same number as the Detailed
  report's "Order Id" column.
- It also prints:
  - the items and their prices;
  - the subtotal (38,500);
  - the delivery fee (500) and the service fee (1,000), which are the
    customer's and go to Talabat;
  - **the discount (−7,700)**;
  - the total the customer pays (32,300);
  - cash or card;
  - the pick-up time.
- It does not say who pays the discount, the café or Talabat: only the
  Detailed report does.

**To build, in the order to do them:**

0. **At the till, from today's bill (before the file arrives).**
   - A Talabat sale asks for the ten-digit Order Id, printed under the date. It
     refuses the short #510 with a clear message, so every sale matches its
     line in the month's file.
   - The cashier types the bill's discount (−7,700). The sale is kept at what
     the order really brings, from the day it is made, not only at the month's
     end.
   - The delivery and service fees are not the café's, and are not entered.
   - **For every café that does not use UrbanPiper, this is how its Talabat
     orders come in, for good** (the owner, 29 November: a café may not want
     UrbanPiper, and works by itself). Each café chooses, in its settings, by
     hand or through UrbanPiper (plan 15). A café through UrbanPiper has
     nothing to type; the rest of this plan is the same for both.
   - **Typing kept short:**
     - The Order Id is checked as it is typed: ten digits, not a number
       already used.
     - The discount is typed once, as the bill shows it (−7,700). The till
       works out its percent and shares it over the lines.
     - The items are chosen on Talabat's own menu, with Talabat's prices.
     - The till shows the bill's total beside its own. If they differ, the
       cashier sees it before saving.
   - **The bill read from a photo, without AI (the owner's choice, 29
     November: accurate, not only done).**
     - **Read on the till itself:**
       - Text recognition runs in the browser (open-source OCR, Tesseract).
       - Nothing is sent anywhere, so no running cost.
       - It works offline.
     - The photo is taken inside a frame drawn on the camera. A blurred, dark
       or tilted photo is refused at once, with "take it again".
     - **The bill's fixed layout is read by rules, not guessed:**
       - Talabat's number (#510);
       - the date and time;
       - the ten-digit Order Id under it;
       - cash or card;
       - each line: its price, its name, and its "× n";
       - the subtotal;
       - the delivery fee and the service fee;
       - the discount;
       - the total.
       - The Kurdish and Arabic labels are known words in fixed places.
     - **Item names are matched only against the café's own Talabat menu**, a
       short list, never free text. A name read with a letter wrong is still
       matched, because only one menu item is close to it. When two items are
       equally close, the cashier chooses.
     - **Nothing is saved unless every check passes:**
       - the Order Id is ten digits and not used before;
       - the date is today's;
       - each line's price is that item's Talabat price, times its number;
       - the lines add up to the subtotal;
       - the subtotal, plus the fees, less the discount, is the total.

       What fails is shown to the cashier, marked, to fix. The system never
       guesses a number to make the sums agree.

     - **Accuracy is measured before it is used.**
       - The owner gives 30 to 50 photos of real bills.
       - It is used only if every bill that passes the checks is right, with
         no exception, and most bills pass with nothing to fix.
       - Every bill corrected by a cashier afterwards is counted, so its
         accuracy is known month by month.
     - **The most exact way, where the tablet prints over Wi-Fi:** a small box
       on the café's network takes the place of the printer's address. It
       reads the bill's exact text, with no camera and no recognition, passes
       it on to the printer, and sends the order to the till. It depends on how
       each café's tablet prints, so it is offered where that is so, after
       testing.
     - **AI (Claude) is kept as an option only**, for a café that wants a
       photo read even when it is poor: about 2 to 3 US cents a bill. The same
       checks apply to it.
     - **Built so AI can be added later without rebuilding (the owner, 29
       November).**
       - The reading is one part with a fixed job: a photo in; out comes the
         bill's fields, each with how sure it is:
         - the Order Id;
         - the lines (name, number, price);
         - the subtotal, the fees, the discount, the total;
         - cash or card.
       - The till, the checks, the menu matching, the saving and the monthly
         file use only those fields, and never ask which reader made them.
       - So a reader is chosen in each café's settings: the on-till reader (the
         first and the default), the printer box, or AI. Adding AI later is one
         more reader behind the same door, under the same checks. Nothing else
         changes.
       - The AI's key would be the café's own, kept in its settings, never in
         the code.
       - The same door serves other papers later, read the same way: a
         supplier's invoice, a delivery note, a card terminal's day slip.
   - **Nothing is lost if a step is missed.** The month's file (steps 1 and 2)
     puts right a missing or wrong discount, and lists any Talabat order the
     till has no sale for, for the manager to add.
1. **Read Talabat's Detailed report as it comes.**
   - Its order table is found by its headings, beside the summary table.
   - Each column goes to its place on the order (`platform_order`, its columns
     designed in `0005`):
     - the subtotal;
     - the delivery and service fees, which are the customer's, collected by
       Talabat;
     - the café's and Talabat's share of each voucher;
     - Pro's share and Pro's charge;
     - the partial refunds and their reason;
     - the commissionable value;
     - the commission;
     - the handling fee;
     - the net payment for the order.
   - A file not from this café (another branch id) is refused.
   - Reading the same file twice changes nothing.
2. **Each Talabat sale put right from it.**
   - The café's share of the voucher becomes the sale's discount, so the
     sales, the margin and the reports are what was earned.
   - Talabat's share of the voucher becomes money Talabat owes.
   - The commission, the handling fee and the Pro charge each go to their own
     expense account.
   - A sale with no line in the file, or a line with no sale, is listed.
   - **The till's order number must be Talabat's own order id** (ten digits,
     4669855420): to confirm with the owner that the tablet shows the same.
3. **The month's charges booked from Talabat's invoices.**
   - Each charge to its own account, with the invoice number:
     - registration and tablet as one-time costs;
     - premium listing and sponsored deals as advertising.
   - The statement of account is reconciled as one balance with Talabat: what
     Talabat owes, less its charges, against what it transferred.
4. **Every order checked, its differences listed to dispute (as plan 15, 4):**
   - the commission not at the agreed rate (26%, kept with its date);
   - the handling fee not 0.5% of a cash order;
   - a Pro charge on an order that is not Pro;
   - a charged-cancelled order;
   - a negative total;
   - a partial refund owed by the café;
   - totals that differ between the Detailed report, the balance summary and
     the statement of account.
5. **The real profit of each Talabat order.**
   - From each order: the menu value; less the cost to make each item, from its
     recipe; less its packaging; less the café's discount; less the commission,
     handling and Pro.
   - **What a campaign leaves:** for the 50% voucher, the orders and sales it
     brought against what it cost.
   - **An order made at a loss is shown as one.**
6. **What the orders show:**
   - the hours and days they come (October: 19:00 to 23:00, Thursday most);
   - the areas they come from (Rizgari, Darwaza City, Sarchnar, Bakrajo);
   - the average order, and what the customer paid.

   For the staff schedule, the menu and Talabat's advertising.

7. **The tutorial:** "Talabat's month: the statement read and checked", in the
   three languages (docs/TUTORIALS.md).

**What it is worth:**

- October's Talabat profit was overstated by about 1,053,200.
- The 50% campaign cost the café more than the commission did.
- The 4,680 charged on a cancelled order is recoverable.
- The documents' differences go back to Talabat with figures, not guesses.

**Beyond the plans:** `docs/LIMITATIONS.md` lists many small "what it does
not do" points for each part (most minor; the large ones are in plans 6, 7 and
10). They are weighed when that part is worked on, and real use after going live
will add new ones.
