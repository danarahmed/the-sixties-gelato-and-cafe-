# The tutorial list (plan 13, item 3) — for the owner's approval

Nothing is recorded until the owner approves this list.

**How each tutorial works**

- Every tutorial is a practice task. It is ticked done when the person really does it in the practice café.
- Its video shows the normal way first. Then it shows each **"when it goes wrong"** case listed: what the screen says, and what to do.
- Every video is recorded with the app itself in each language: English, Arabic and Kurdish (right to left). The screens, menus and captions are in that language.
- The voice is in English and Arabic. Kurdish has captions only, for now.

**When a tutorial is shown**
A tutorial is shown only when all three of these are true:

1. The person's role can do the job.
2. Its part is on. A part is off when it is not in the plan or when the owner switched it off.
3. Its own switch is on, where it has one, as listed in "Shown only when".

When the owner switches a part or a setting on, its tutorials appear. When it is switched off, they go.

**Status**

- **Re-record** means a video exists in English only. It is recorded again in all three languages, with the "goes wrong" cases.
- **New** means there is no video yet.

Roles are written short: CA cashier, BA barista, IC inventory counter, PU purchasing, AC accountant, AU auditor, BM branch manager, GM general manager, OW owner.

---

## Progress

Approved by the owner on 29 November 2026, with the recommendations:

- Starter gets products and prices (`0124`).
- The videos are kept in the app.
- The till is recorded first.

**Recorded in English, Arabic and Kurdish: 32.** Each has captions timed to the screen, with the "goes wrong" cases.

- **The till:**
  - open the drawer (1)
  - sell by card (2)
  - sell for cash (3)
  - split a payment (4)
  - paid in dollars (5)
  - discount (6)
  - a table's bill (7)
  - join bills (8)
  - a customer and their points (9)
  - tips (10)
  - pre-orders (12)
  - meal deals at the till (13)
  - close the drawer (20)
  - the customer's screen (18)
- **The restaurant:**
  - send to the kitchen (22)
  - the kitchen screen (23)
  - courses and seats (24)
  - reservations (25)
- **Managers at the till:**
  - refund (27)
  - void (28)
- **Stock:**
  - record a loss (31)
  - count (32)
  - approve a count (33)
- **Production and menu:**
  - record a batch (37)
  - change a price (40)
- **Buying:**
  - order (44)
  - receive (45)
  - send stock to a branch (49)
- **Money:**
  - expense (50)
  - reports (56)
- **Customers on account:**
  - quote to invoice (74)
  - delivery notes (75)

**Still to build and record: 67.** They are taken in the approved order:

- the rest of the till (11, 13a, 14, 15, 16, 17, 19, 21, 26, 29, 30);
- stock and production (34–36, 38, 39, 41–43);
- buying (46–48);
- money and the day (51–55, 57, 58);
- staff (59–64);
- accounting (65–70);
- customers on account (71–73);
- settings (76–91);
- everyone's (92–95).

The tasks of the practice café are named in `practice_task_list` (`0125`); each
tutorial's captions are in `src/lib/help/tutorials.ts`, recorded by
`tests/e2e/tutorials.e2e.mjs`.

## 1. Role by role

The numbers point to the tables in section 2.

### Cashier

- **Till:** 1–20, plus 13a when a sale day, deal or time price is on.
- **Restaurant**, when those parts are on: 22 send to the kitchen, 23 the kitchen screen, 24 courses and seats, 25 reservations.
- **Clock:** 21.
- **Everyone's:** 92–94.

The cashier has no refunds, no voids and no PIN approvals. The cashier sees how to _ask_ for an approval in 6, 19 and 5.

### Barista

- The cashier's list **without 6 (discounts)**.
- **Stock:** 31 record a loss.
- **Production**, when the recipes part is on: 37 record a batch, 38 markdowns.

### Inventory counter

- 32 count stock.
- 21 clock in and out.
- 92–94 everyone's.

### Purchasing

- 44 order.
- 45 receive.
- 46 buying list.
- 47 supplier bills.
- 48 supplier refunds and statements.
- 49 transfers, on the Business plan.
- 35 use-by when receiving.
- 56 reports.
- 21 and 92–94.

### Accountant

- **Money:** 50 expenses, 51 prepaid expenses, 52 delivery platforms, 58 budgets.
- **Staff:** 62 payroll, 63 tip sharing, 64 social insurance.
- **Accounting:** 65 journals, 66 bank, 67 period lock, 68 equipment, loans and accounts, 69 dollar revaluation, 70 statements.
- **Wholesale:** 71 customers on account, 72 credit notes.
- **Reading:** 56 reports, 95 audit trail.
- **Everyone's:** 92–94.

### Auditor

- **Reading:** 56 reports, 70 statements, 95 audit trail.
- **Payroll:** 62 payroll (reading only).
- **Everyone's:** 92–94.

### Branch manager

Everything the cashier and the barista have, and also:

- **At the till:** 26 approve with your PIN, 27 refund, 28 void, 29 force-close a drawer, 30 offline sales that were refused.
- **Stock:** 33 approve a count, 34 the approvals inbox, 35 use-by, 36 stock below zero.
- **Buying:** 44–49.
- **Money:** 50, 52.
- **The day:** 53 start of day, 54 end of day, 55 Today.
- **Staff:** 59 schedule, 60 correct hours, 61 clock screen and phones (linking).
- **Customers:** 71–75 when those parts are on; 87b adjust loyalty points.
- **Dollars:** 88b set the dollar rate.
- **Reading:** 56, 95.

### General manager

Everything the branch manager has, and also:

- **Menu:** 39 products and recipes, 40 change a price, 41 meal deals and time prices, 42 barcodes and labels, 43 sell a stock item as it is.
- **Pay and books:** 51, 58, 62–70 except unlocking a period.
- **Settings:** 77–84 and 89–91.

### Owner

Everything, and the owner-only parts:

- 57 owner's reports.
- 67b unlock a period.
- 76 plan and parts.
- 85 tax.
- 86 menu on customers' phones and phone orders.
- 87 loyalty points as money owed.
- 88 the dollar band.
- 91 support access.

---

## 2. The tutorials

### The till — shown only when the **till** part is on

All of these are for CA, BA, BM, GM and OW.

| #   | Tutorial                         | What it shows                                                                       | When it goes wrong (shown in the video)                                                                                                                  | Shown only when                                            | Status    |
| --- | -------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------- |
| 1   | Open the drawer                  | Count the cash and open the drawer                                                  | Selling before opening: "Open the drawer first". The count is blind: a difference shows at closing, not now                                              | –                                                          | Re-record |
| 2   | Sell, paid by card               | Two lattes, sizes, card                                                             | Wrong size tapped: take the line off before paying                                                                                                       | –                                                          | Re-record |
| 3   | Sell, paid in cash               | Cash and the change to give                                                         | Payments not matching: "The payments come to …, not …"                                                                                                   | –                                                          | Re-record |
| 4   | Split a payment                  | Part cash, part card, part FIB or ZainCash                                          | More than 10 payments; one way to pay typed wrong: take it off                                                                                           | Always (FIB and ZainCash appear only if set up)            | New       |
| 5   | Paid in dollars                  | Type today's rate; the change is in dinars                                          | No rate yet, or a rate outside the band: a manager's PIN. "Dollars are taken in whole dollars"                                                           | –                                                          | New       |
| 6   | Give a discount                  | 10% with a reason                                                                   | Over the cap: ask a manager for their PIN. "The manager approved up to …%: ask again"                                                                    | Role can give discounts                                    | Re-record |
| 7   | A table's bill                   | Open, save, reopen, pay                                                             | "This bill was changed on another till: open it again"                                                                                                   | –                                                          | Re-record |
| 8   | Join or move bills               | Join two tables; move a bill                                                        | "A printed bill is not joined"; "Take the discount off first"                                                                                            | –                                                          | New       |
| 9   | A customer and their points      | Pick or add a customer, earn points, take a reward                                  | No reward when offline                                                                                                                                   | Loyalty switch on                                          | New       |
| 10  | Service charge and tips          | A tip at paying; taking the service charge off one sale                             | No permission to take it off; delivery platform orders take no tip                                                                                       | Service charge part shown only if a service charge is set  | New       |
| 11  | Bags and cups when paying        | Add or remove packing on the pay screen                                             | –                                                                                                                                                        | Packing is set up                                          | New       |
| 12  | Pre-orders and cakes             | Name, pick-up time, deposit; collect it; cancel it (refund or keep the deposit)     | "Say when it is collected"; "A pre-order is collected at the café"                                                                                       | –                                                          | New       |
| 13  | Meal deals at the till           | One tap sells the deal; choose its things                                           | "That deal is not on now" (outside its hours)                                                                                                            | At least one deal is on                                    | New       |
| 13a | Sale days and prices by the hour | The banner; prices changing by themselves                                           | –                                                                                                                                                        | A sale day or a time price exists                          | New       |
| 14  | Scan and weigh                   | Scan a barcode; type a weight                                                       | Barcode not found: search by name                                                                                                                        | A barcode or a weighed item exists                         | New       |
| 15  | Orders from phones               | Accept (it becomes a bill) or decline with a reason; scan the customer's order code | "Say why it is turned down"; "Something on the order is not on the menu now"                                                                             | Menu on phones on, and table or online orders on           | New       |
| 16  | When the internet drops          | Keep selling; it sends by itself when back                                          | No manager approval and no rewards offline; a discount only up to your own cap                                                                           | –                                                          | New       |
| 17  | The till lock                    | Unlock with your PIN                                                                | "That PIN is not right"; "Too many wrong PINs"; "You have no PIN yet"                                                                                    | Till lock rule above 0                                     | New       |
| 18  | The customer's screen            | Open the second screen for the customer                                             | –                                                                                                                                                        | –                                                          | New       |
| 19  | Past its use-by, or out of stock | The warning at the till; asking a manager                                           | "… is past its use-by: a manager approves selling it"; "Only … is in stock"                                                                              | An item keeps a use-by, or stock rules are set to ask      | New       |
| 20  | Close the drawer                 | Count, close, hand over                                                             | "… bills are still open"; "Hand the drawer to someone else"                                                                                              | –                                                          | Re-record |
| 21  | Clock in and out                 | At the till, on the clock screen, or on your phone                                  | "Clocking in and out is on the shop's clock screen"; "This phone is about … m from …"; "That code has changed"; "This link is more than ten minutes old" | **Staff** part on (the way shown follows how it is set up) | New       |

### The restaurant — each shown only when its part is on

These are for the till roles.

| #   | Tutorial                          | What it shows                              | When it goes wrong                                                 | Shown only when          | Status |
| --- | --------------------------------- | ------------------------------------------ | ------------------------------------------------------------------ | ------------------------ | ------ |
| 22  | Send to the kitchen               | Send a table's order to its station        | "This bill is closed"                                              | **Kitchen** part on      | New    |
| 23  | The kitchen screen                | A ticket: new → ready → done               | –                                                                  | **Kitchen** part on      | New    |
| 24  | Courses and seats                 | Course 1–5, seat 1–50; send course 2 later | "A course is from 1 to 5"                                          | **Courses** part on      | New    |
| 25  | Reservations and the waiting list | Book, seat, cancel, no-show                | "A party is from 1 to 100 people"; "A booking is for now or later" | **Reservations** part on | New    |

### Managers at the till — till part on

These are for BM, GM and OW.

| #   | Tutorial                         | What it shows                                                                                                   | When it goes wrong                                              | Shown only when | Status    |
| --- | -------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------------- | --------- |
| 26  | Approve with your PIN            | At someone's till: a discount over the cap, a refund, a void, a loss, stock below zero, a use-by, a dollar rate | Wrong PIN; a role that cannot approve that kind                 | –               | New       |
| 27  | Refund an item                   | Find the sale, refund one item, give the reason                                                                 | "A refund over … needs a second person"; "This sale was voided" | –               | Re-record |
| 28  | Void a sale                      | Void with a reason                                                                                              | "Give a reason for the void"                                    | –               | Re-record |
| 29  | Close a drawer someone left open | Force-close it                                                                                                  | –                                                               | –               | New       |
| 30  | Offline sales that were refused  | What came back refused; fix or cancel it                                                                        | The warning after 30 minutes of kept sales                      | –               | New       |

### Stock — always shown (core)

| #   | Tutorial                   | Who         | What it shows                                                 | When it goes wrong                                                                  | Shown only when | Status                        |
| --- | -------------------------- | ----------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------- | --------------- | ----------------------------- |
| 31  | Record a loss              | BA BM GM OW | Item, how much, why                                           | "This loss needs a manager's approval: ask one now, or save it to wait"             | –               | Re-record                     |
| 32  | Count stock                | IC BM GM OW | Start, type, send                                             | "A count is already … here: finish or cancel it first"                              | –               | Re-record                     |
| 33  | Approve a count            | BM GM OW    | Check it, approve or send it back                             | "A count must be approved by someone other than the person who counted it"          | –               | Re-record (adds sending back) |
| 34  | The approvals inbox        | BM GM OW    | Counts, losses, orders, payroll waiting                       | –                                                                                   | –               | New                           |
| 35  | Use-by dates               | PU BM GM OW | How an item keeps; taking expired lots off; correcting a date | "Type the use-by printed on the pack"; "… is already past its use-by: send it back" | –               | New                           |
| 36  | When stock goes below zero | BM GM OW    | What the rule does: refuse, ask, warn or allow                | "This leaves … below zero, which its rule refuses"                                  | –               | New                           |

### Production and the menu — shown only when the **recipes** part is on

| #   | Tutorial                          | Who         | What it shows                                                           | When it goes wrong                                                                                      | Status                                                 |
| --- | --------------------------------- | ----------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 37  | Record a batch                    | BA BM GM OW | What it made, from what, its use-by, its label                          | "A count … was approved after that time"                                                                | Re-record                                              |
| 38  | End-of-day markdowns              | BA BM GM OW | Choose sizes, 5–90% off, until when                                     | "A markdown is from 5% to 90%"                                                                          | New                                                    |
| 39  | A new product and its recipe      | GM OW       | Product, sizes, prices, recipe lines                                    | "List what goes into it"; "Say how long what it makes keeps"                                            | New                                                    |
| 40  | Change a price                    | GM OW       | Change Espresso's price from a date                                     | –                                                                                                       | Re-record (its permission is corrected, see section 3) |
| 41  | Meal deals and prices by the hour | GM OW       | Build a deal; its cost, margin and suggested price; hours; a time price | "Below what it costs to make"; "Dearer than its things bought apart"; "Something in it has no cost yet" | New                                                    |
| 42  | Barcodes and labels               | GM OW       | A barcode on a size; scale labels; printing                             | "That barcode is taken"                                                                                 | New                                                    |
| 43  | Sell a stock item as it is        | GM OW       | A piece or a carton at its own price                                    | "A pack is from 1 to 1000"                                                                              | New (needs the **quotes** part too)                    |

### Buying — shown only when the **purchasing** part is on

| #   | Tutorial                        | Who            | What it shows                                   | When it goes wrong                                                      | Status    |
| --- | ------------------------------- | -------------- | ----------------------------------------------- | ----------------------------------------------------------------------- | --------- |
| 44  | Order from a supplier           | PU BM GM OW    | Draft, approve, send                            | "You approve orders up to …: someone whose limit covers it approves it" | Re-record |
| 45  | Receive a delivery              | PU BM GM OW    | Against an order or without one; prices; use-by | "Order … is not approved yet"; "Check the price and the quantity"       | Re-record |
| 46  | The buying list                 | PU BM GM OW    | What to buy and from whom                       | –                                                                       | New       |
| 47  | Supplier bills                  | PU BM GM OW AC | Record a bill; pay it in dinars or dollars      | "Invoice … is already recorded"; "Type the dollar's rate"               | New       |
| 48  | Supplier refunds and statements | PU BM GM OW AC | A credit from a supplier; their statement       | –                                                                       | New       |

### Branches — shown only when the **branches** part is on (Business plan)

| #   | Tutorial               | Who         | What it shows                              | When it goes wrong                                                        | Status    |
| --- | ---------------------- | ----------- | ------------------------------------------ | ------------------------------------------------------------------------- | --------- |
| 49  | Send stock to a branch | PU BM GM OW | Kitchen → branch; receive it there; cancel | "More … cannot arrive than was sent"; "Say why the transfer is cancelled" | Re-record |

### Money and the day — always shown (core)

| #   | Tutorial            | Who               | What it shows                                                              | When it goes wrong                                          | Status    |
| --- | ------------------- | ----------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------- | --------- |
| 50  | Record an expense   | BM GM OW AC       | What was paid, for what, from where; cancel one                            | "Describe the expense"; "Enter an amount greater than zero" | Re-record |
| 51  | Prepaid expenses    | GM OW AC          | Rent paid for months ahead; release what is due                            | –                                                           | New       |
| 52  | Delivery platforms  | BM GM OW AC       | Settle a platform's payout                                                 | A payout that does not match                                | New       |
| 53  | Start of the day    | BM GM OW          | The morning checklist                                                      | A red alert in it: what to do                               | New       |
| 54  | End of the day      | BM GM OW          | The night checklist                                                        | Open bills, drawers still open, people still clocked in     | New       |
| 55  | Today               | everyone          | Your jobs for today; open one                                              | –                                                           | New       |
| 56  | Reports             | BM GM OW PU AC AU | Sales, menu, month, waste, stock, cashiers: reading them, dates and places | –                                                           | Re-record |
| 57  | The owner's reports | OW                | Watch list, stuck report, cashier scorecard, cash ahead                    | –                                                           | New       |
| 58  | Budgets             | OW AC             | A month's budget; this year against last                                   | "The owner or the accountant sets the budget"               | New       |

### Staff — shown only when the **staff** part is on

| #   | Tutorial                | Who                           | What it shows                                                | When it goes wrong                                                                      | Shown only when     | Status |
| --- | ----------------------- | ----------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------- | ------------------- | ------ |
| 59  | The schedule            | BM GM OW                      | Shifts for the week                                          | "…'s hours overlap on …"                                                                | –                   | New    |
| 60  | Correct someone's hours | BM GM OW                      | Fix a missed clock-out, with the reason                      | "Say why the hours are corrected"                                                       | –                   | New    |
| 61  | Clock screen and phones | BM GM OW                      | Register the shop's clock screen; link a phone; set the spot | "Too many wrong codes from this phone"                                                  | –                   | New    |
| 62  | Payroll                 | GM OW AC (AU reads)           | Draft, approve, pay; advances; the payslip                   | "Set …'s pay on Staff, then draft the payroll again"; "Say why the payroll is reopened" | –                   | New    |
| 63  | Sharing tips            | GM OW AC                      | Who shares the tips                                          | –                                                                                       | –                   | New    |
| 64  | Social insurance        | OW (switch), GM AC (payments) | Turn it on; who is in it; paying it                          | "… is owed for that month: a payment is at most that"                                   | Social insurance on | New    |

### Accounting — shown only when the **accounting** part is on

| #   | Tutorial                      | Who         | What it shows                      | When it goes wrong                     | Status                                         |
| --- | ----------------------------- | ----------- | ---------------------------------- | -------------------------------------- | ---------------------------------------------- |
| 65  | A journal and its reversal    | GM OW AC    | Post one; reverse a mistake        | "Accounting period … is locked"        | New                                            |
| 66  | The bank                      | GM OW AC    | Match the bank statement; undo one | –                                      | New                                            |
| 67  | Lock a month                  | GM OW AC    | Lock it after closing              | –                                      | New                                            |
| 67b | Unlock a month                | OW          | Reopen it with the reason          | "Say why the period is being reopened" | New                                            |
| 68  | Equipment, loans and accounts | GM OW AC    | Equipment, a loan, a new account   | "An account's code is four digits"     | New                                            |
| 69  | Dollars at month end          | GM OW AC    | Revalue what is owed in dollars    | –                                      | New (shown only when a bill in dollars exists) |
| 70  | Statements                    | GM OW AC AU | Balance sheet and profit and loss  | –                                      | New                                            |

### Customers on account — shown only when the **wholesale** part is on

| #   | Tutorial                | Who         | What it shows                            | When it goes wrong                                 | Status                        |
| --- | ----------------------- | ----------- | ---------------------------------------- | -------------------------------------------------- | ----------------------------- |
| 71  | A customer on account   | BM GM OW AC | Limit and terms; invoice; take a payment | "… may owe at most …"; "… does not buy on account" | New                           |
| 72  | A credit note           | BM GM OW AC | Give a customer credit                   | "A credit note needs an amount more than 0"        | New                           |
| 73  | A customer's own prices | BM GM OW AC | Their price list                         | –                                                  | New (**price lists** part on) |
| 74  | Quote to invoice        | BM GM OW AC | Quote, accepted, invoiced                | –                                                  | New (**quotes** part on)      |
| 75  | Delivery notes          | BM GM OW AC | Driver, route, out, delivered and signed | –                                                  | New (**quotes** part on)      |

### Settings — always shown to who can change them

Several of these are the owner's only.

| #   | Tutorial                     | Who                               | What it shows                                                                   | Shown only when     | Status |
| --- | ---------------------------- | --------------------------------- | ------------------------------------------------------------------------------- | ------------------- | ------ |
| 76  | Plan and parts               | OW                                | What is in the plan; switch a part on or off with the reason; the business type | –                   | New    |
| 77  | People and roles             | GM OW                             | Invite someone; give a role                                                     | –                   | New    |
| 78  | Places                       | GM OW                             | Branches and stores; the clock spot                                             | –                   | New    |
| 79  | The rules                    | GM OW                             | Discount cap, refund and loss limits, order limits, stock below zero, use-by    | –                   | New    |
| 80  | Ways to pay                  | GM OW                             | Add FIB, ZainCash                                                               | –                   | New    |
| 81  | The receipt                  | GM OW                             | Logo, names, Wi-Fi, QR, footer                                                  | –                   | New    |
| 82  | Service charge               | GM OW                             | A percent for each way of selling                                               | Till part on        | New    |
| 83  | Packing                      | GM OW                             | Packing items; each size's cup and lid                                          | Till part on        | New    |
| 84  | Sale days                    | GM OW                             | Name, percent, days and hours, what is left out; stop one early                 | Till part on        | New    |
| 85  | Tax                          | OW                                | Turn it on; rate; this month's report                                           | –                   | New    |
| 86  | Menu on customers' phones    | OW                                | Turn it on, print the code; table and online orders                             | Till part on        | New    |
| 87  | Loyalty                      | GM OW (rules), OW (as money owed) | Points, rewards; points as money owed                                           | –                   | New    |
| 87b | Adjust a customer's points   | BM GM OW                          | Add or take off points, with the reason                                         | Loyalty on          | New    |
| 88  | The dollar band              | OW                                | How far a typed rate may be from the manager's                                  | Till part on        | New    |
| 88b | Set the dollar rate          | BM GM OW                          | Use today's rate                                                                | Till part on        | New    |
| 89  | Warnings on the phone        | GM OW                             | Turn them on; allow them on your phone                                          | –                   | New    |
| 90  | Kitchen stations             | GM OW                             | Stations; which category goes where                                             | **Kitchen** part on | New    |
| 91  | Support access and your data | OW                                | Let support in for 1–72 hours; export the data                                  | –                   | New    |

### Everyone

| #   | Tutorial                         | What it shows                                | When it goes wrong                                             | Status |
| --- | -------------------------------- | -------------------------------------------- | -------------------------------------------------------------- | ------ |
| 92  | Your account                     | Two-step sign-in; your PIN; your language    | "Finish signing in: type the code from your authenticator app" | New    |
| 93  | Devices                          | Test the printer, the scanner and the drawer | A printer that does not print: what to check                   | New    |
| 94  | "Something's wrong"              | Report a problem from any screen             | –                                                              | New    |
| 95  | The audit trail (BM GM OW AC AU) | Who did what and when                        | –                                                              | New    |

**The total:** 99 tutorials.

- 18 of them are recorded again.
- 81 of them are new.

Every one of them is recorded in 3 languages.

---

## 3. Found while drawing this up — fixed with item 3

1. **Practice gives tasks whose part is off.**
   - Today only 4 tasks check their part (kitchen, reservations, quotes, delivery notes).
   - A supplier, whose till is off, is still given the till tasks. The practice café then refuses them with "That part is off".
   - The same happens to batch (recipes), order and receive (purchasing) and transfer (branches).
   - Fix: every tutorial checks its part, its switch and the role, as described at the top.
2. **The "change a price" task asks for the wrong permission.** It asks for settings; changing a price needs recipe editing. It is corrected.
3. **These pages open even when their part is off.** The menu hides them, and the database refuses the work, but the page itself still opens:
   - the till (till part);
   - staff and payroll (staff part);
   - transfers (branches part);
   - the bank (accounting part);
   - a customer's own prices on the wholesale page (price lists part).

   Fix: each page says the part is off, like the other pages do.

4. **Courses and seats** are hidden on the till when the part is off. The database does not refuse them. A check is added.

## 4. Questions for the owner

1. **The Starter plan cannot change prices or add products.**
   - Prices and products belong to "Recipes", which is not in Starter.
   - Recommended: changing prices and products comes with the till. Recipes, costing and production stay out of Starter.
2. **Where the videos are kept.**
   - 99 tutorials × 3 languages is about 300 videos, about 150–200 MB.
   - Today the 18 videos are in the app itself (3.8 MB).
   - Recommended: keep them in the app's files while they stay under about 200 MB. It is simplest, and no extra service is needed.
3. **The order of recording.**
   - Recommended: till and restaurant first, because they are used most. Then stock and production, buying, money and the day, staff, accounting, customers on account, settings, and everyone's.
