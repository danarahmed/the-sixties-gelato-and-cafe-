# Selling the system to other cafés: the plan

Written 4 November 2026 from the owner's question "what about selling plan".
Nothing here is started; each part waits for the owner's word. Supabase
(the hosting and its plan) is the owner's to decide, and is talked about
when the owner is ready.

## The five questions

### 1. Each café's own data (the most important)

Where each customer café's records live, so that no café can ever see
another's.

- **Now:** the database already keeps cafés apart: every record belongs to a
  café, and the rules stop one café reading another's. Practice (0096) proves
  it: each practice café is a real separate café in the same database.
- **The choice:**
  - one shared system for every café: cheaper, one update for all, but a
    problem touches everyone;
  - a separate copy for each café: fully separate and safest, more work per
    customer.
- **Recommended:** a separate copy for the first few customers, safest while
  learning; it can become one shared system later.

### 2. A new café setting itself up without you

From nothing to selling, alone.

- **Now:** much is there: the café's details and places on Settings, the setup
  checklist on the Dashboard, pasting a menu, Practice, the ? help, the tours
  and the videos.
- **Missing:**
  - a "create your café" sign-up for a brand-new owner (today a café is
    created in the database);
  - a ready starter menu they can change;
  - removing what is The Sixty's own.

### 3. Your brand, and theirs

Whose name is on the app.

- **Now:** the app carries "The Sixty's" in places (its name, the mark, the
  colours).
- **The choice:**
  - a neutral product name with each café's own logo (the receipt already
    prints each café's logo);
  - or keep your brand and sell it as yours.
- **Decided (the owner, 29 November 2026):** the system is sold under the
  company's own name, with each café's own logo on its receipts. The name
  OVIRA was **dropped on 8 December** (its .com taken, other companies under
  it); a new name is being chosen. See `docs/OPEN_PLANS.md`, plan 14.

### 4. How you charge

- **The choices:**
  - a monthly fee per café, possibly more with more branches;
  - a one-time price plus a yearly fee for support;
  - a free trial, for example 30 days.
- **Then the system needs** to know each café's plan and payment, and to
  limit a café whose payment has stopped.
  - **Built (0108, 0109):** each café's plan on the administrators' page
    (Settings → Businesses and plans), and its "paid until" day; 7 days'
    grace after it, then read-only, then closed. Any period is a "paid until"
    date, so monthly, three months, six months or a year needs nothing new.

#### The prices (proposed 8 December 2026; the owner to change)

**Not decided.** A starting point, to be tried with the first cafés and
looked at again after six months.

**Others in Iraq (their own sites, December 2026):**

- Enab (Sulaymaniyah): a menu with ordering, 25,000 IQD a month; with a till
  and sales reports, 50,000 IQD a month.
- Mabiaati: a till program, 350,000 IQD once, no monthly fee.
- Foodics (the region's large system): about $53–70 a month and up, about
  80,000–105,000 IQD.

These are mostly tills or menus. The system is a till with stock, recipes, buying,
staff, payroll and the books, so it is priced above a simple till and close
enough to the local prices that cafés here say yes.

**What it costs to run:** Supabase Pro and Vercel Pro, about $45 a month
(about 68,000 IQD), the same for one café or ten. One café on Complete covers
it.

**In dinars, the way cafés here pay:**

| Plan | What it has | Monthly | 3 months (5% off) | 6 months (10% off) | A year (2 months free) |
|---|---|---|---|---|---|
| **Starter** | The till, products and prices, the menu on phones; one branch | 50,000 | 140,000 | 270,000 | 500,000 |
| **Complete** | Starter, and stock, recipes, buying, staff, payroll, the books, reports; one branch | 100,000 | 285,000 | 540,000 | 1,000,000 |
| **Business** | Everything: branches, a central kitchen, the restaurant and supplier parts | 175,000 | 500,000 | 945,000 | 1,750,000 |
| Each branch more | On the Business plan | 75,000 | 215,000 | 405,000 | 750,000 |

- **Setting up and training, once:** about 150,000 IQD, for the first visit
  (the café's details, staff, menu, stock, the first shift with them). Not
  charged to the first friendly cafés.
- **Three months, six months and a year are paid at the start;** that is why
  they cost less.
- **The first one or two cafés:** a free first month, for honest feedback and
  the right to name them to other cafés.
- **Paid outside the system** (cash or transfer); the administrator then sets
  the "paid until" day.

### 5. Support and responsibility

- **The question:** who answers when a customer's till stops at 9 pm, and who
  is responsible for their data.
- **What is needed:**
  - a way for customers to reach you (the app already has "Something's
    wrong?" reports);
  - updates that do not break their café;
  - backups (with Supabase, later);
  - simple terms of use and a privacy promise.

## Recommended order

1. Decide questions 1, 3 and 4 together: they shape everything else.
2. Sell to one or two friendly cafés at a low price, and learn from them.
3. Build what they show is missing (most likely the sign-up of question 2),
   then sell more widely.

## Plans for small and big cafés: one system, parts switched per café (6 November 2026)

Nothing is removed and no "small version" is ever built or kept apart. Every
café runs the same app and the same database; a small café has some parts
switched off. (Built in `0108`: the plan, the type of business and the parts;
the administrators' screen is Settings → Businesses and plans.)

**How it works:**

1. **One system, one code, for everyone.**
2. **Each café has a plan** (for example Starter, Complete, Business), and a list
   says which parts each plan includes:

   | Part                                                    | Starter | Complete | Business |
   | ------------------------------------------------------- | ------- | -------- | -------- |
   | Till, menu, tables, offline sales                       | ✅      | ✅       | ✅       |
   | Stock, counts, daily reports, help, practice            | ✅      | ✅       | ✅       |
   | Recipes and costing, production, use-by                 | –       | ✅       | ✅       |
   | Purchasing and suppliers                                | –       | ✅       | ✅       |
   | Staff, clock-in, payroll                                | –       | ✅       | ✅       |
   | Full accounting screens (journals, bank, balance sheet) | –       | ✅       | ✅       |
   | Several branches, central kitchen, transfers            | –       | –        | ✅       |
   | Priority support, on-site setup                         | –       | –        | ✅       |

3. **Switched off in two places:** the screens do not show what the plan does
   not include (a simpler app, easier to learn), and the database refuses those
   functions for that café, the same way it already refuses a cashier a
   manager's work, so nothing is unlocked without paying.
4. **Upgrading is one click:** the owner changes the café's plan and the new
   parts appear at once; nothing installed, nothing lost.

**The books still run underneath.** A Starter café does not see the accounting
screens, but every sale, delivery and count still posts its journals, as now.
So an upgraded café has its whole history from day one; its simple reports stay
right, since they read the same complete records; and a downgrade loses
nothing (the hidden parts become hidden or read-only, and return on upgrade).

**Another way to divide plans:** by size (branches, tills, how far back reports
go). Recommended: by parts _and_ by branches, as in the table, since a small
café does not need payroll or a central kitchen, and a simpler app suits it.

**What it takes to build (a moderate job, not a rebuild):**

- a plan on each café, and the list of what each plan includes;
- the menus and pages reading that list;
- the database checking it, in the same place it already checks permissions;
- a screen in the owner's admin console (plan 9) to change a café's plan.
