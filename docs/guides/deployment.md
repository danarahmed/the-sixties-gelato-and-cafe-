# Deployment Runbook

How to put this version live. It replaces an app that let anyone holding the
public key read and write the books; after this, nothing is reachable without
signing in, and the database itself enforces who may see and do what.

**The migrations and the new app go live together.** Migration `0016` removes
every write permission the old app relied on, so the old till stops recording
sales the moment it is applied; the new app needs `0014`–`0017` to work at all.
Plan a short window when the café is closed.

## Where the live system stands (27 September 2026)

| Step                                                    | Status                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0. The old history                                      | ✅ Cleared: it was trial data                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2. The Vercel settings                                  | ✅ Added by the owner                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 3. Migrations `0014`–`0017`                             | ✅ Applied on 23 September, then compared with the tested build object by object: functions, tables, rules, indexes, triggers and permissions are identical. The public key has no access                                                                                                                                                                                                                                                        |
| 4. The new app                                          | ✅ Merged for production ([pull request #1](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/1)) and deployed                                                                                                                                                                                                                                                                                                                     |
| 5. Sign-in settings                                     | ✅ Set                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 6. The owner's first sign-in                            | ✅ 23 September                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| The till update (`0018`)                                | ✅ Migration applied on 24 September and compared object by object with the tested build: identical. The screens were merged ([pull request #2](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/2)) and deployed (see [After `0018`](#after-0018))                                                                                                                                                                               |
| Discounts (`0019`)                                      | ✅ Migration applied on 24 September, compared object by object with the tested build (identical) and checked as the owner in a transaction that was rolled back. The screens were merged ([pull request #3](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/3)) and deployed (see [After `0019`](#after-0019))                                                                                                                  |
| Discount rounding (`0020`)                              | ✅ Migration applied on 24 September, compared object by object with the tested build (identical) and checked as the owner in a transaction that was rolled back. The screens were merged ([pull request #4](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/4)) and deployed. The step was then set to 250 IQD at the owner's request (see [After `0020`](#after-0020))                                                         |
| Bill numbers (`0021`)                                   | ✅ Migration applied on 24 September, compared object by object with the tested build (identical) and checked as the owner in a transaction that was rolled back (see [After `0021`](#after-0021)). The form was merged ([pull request #6](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/6)) and deployed                                                                                                                      |
| Recipe costing (`0022`)                                 | ✅ Migration applied on 24 September, compared object by object with the tested build (identical) and checked as the owner in a transaction that was rolled back (see [After `0022`](#after-0022)). The form was merged ([pull request #8](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/8)) and deployed                                                                                                                      |
| Production (`0023`)                                     | ✅ Migration applied on 25 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0023`](#after-0023)). The screens were merged ([pull request #9](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/9)) and deployed                                                                                            |
| Counts and the drawer (`0024`)                          | ✅ Migration applied on 25 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0024`](#after-0024)). The screens were merged ([pull request #10](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/10)) and deployed                                                                                          |
| Prices, bills, costs (`0025`)                           | ✅ Migration applied on 25 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0025`](#after-0025)). The screens were merged ([pull request #11](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/11)) and deployed                                                                                          |
| Reports that agree (`0026`)                             | ✅ Migration applied on 25 September, compared object by object with the tested build (identical, permissions included) and checked as the owner against the live records (see [After `0026`](#after-0026)). The screens were merged ([pull request #12](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/12)) and deployed                                                                                                       |
| Master data (`0027`)                                    | ✅ Migration applied on 25 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0027`](#after-0027)). The screens were merged ([pull request #13](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/13)) and deployed                                                                                          |
| Exceptions (`0028`)                                     | ✅ Migration applied on 25 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0028`](#after-0028)). The screens were merged ([pull request #14](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/14)) and deployed                                                                                          |
| Alerts and the brief (`0029`)                           | ✅ Migration applied on 25 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0029`](#after-0029)). The screens were merged ([pull request #15](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/15)) and deployed                                                                                          |
| Card and platform money (`0030`)                        | ✅ Migration applied on 25 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0030`](#after-0030)). The screens were merged ([pull request #16](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/16)) and deployed                                                                                          |
| Platforms to retry keys (`0031`–`0035`)                 | ✅ Migrations applied between 25 and 27 September, each compared object by object with its tested build and checked in a transaction that was rolled back; the screens deployed with each (see [`../PROGRESS.md`](../PROGRESS.md))                                                                                                                                                                                                               |
| Cash sessions (`0036`)                                  | ✅ Migration applied on 27 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0036`](#after-0036)). The screens were merged ([pull request #25](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/25)) and deployed                                                                                          |
| Refunds by the item (`0037`)                            | ✅ Migration applied on 27 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0037`](#after-0037)). The screens were merged ([pull request #26](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/26)) and deployed                                                                                          |
| Delivery corrections (`0038`)                           | ✅ Migration applied on 27 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0038`](#after-0038)). The screens were merged ([pull request #27](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/27)) and deployed                                                                                          |
| Usage against the recipes (`0039`)                      | ✅ Migration applied on 27 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0039`](#after-0039)). The screen was merged ([pull request #28](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/28)) and deployed                                                                                            |
| The café's rules (`0040`)                               | ✅ Migration applied on 27 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0040`](#after-0040)). The screens were merged ([pull request #29](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/29)) and deployed                                                                                          |
| Sizes and add-ons (`0041`)                              | ✅ Migration applied on 28 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0041`](#after-0041)). The screens were merged ([pull request #30](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/30)) and deployed                                                                                          |
| Split payments (`0042`)                                 | ✅ Migration applied on 28 September, compared object by object with the tested build (identical, permissions included) and checked as the owner in a transaction that was rolled back (see [After `0042`](#after-0042)). The screens were merged ([pull request #31](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/31)) and deployed                                                                                          |
| US dollars at the till (`0043`)                         | ✅ Migration applied on 28 September, compared object by object with the tested build (identical, permissions included) and checked as the owner and the barista in a transaction that was rolled back (see [After `0043`](#after-0043)). The screens were merged ([pull request #32](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/32)) and deployed                                                                          |
| Purchasing (`0044`)                                     | ✅ Migration applied on 28 September, compared object by object with the tested build (identical, permissions included) and checked as the owner and the barista in a transaction that was rolled back (see [After `0044`](#after-0044)). The screens were merged ([pull request #33](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/33)) and deployed                                                                          |
| What to buy (`0045`)                                    | ✅ Migration applied on 28 September, compared object by object with the tested build (identical, permissions included) and checked as the owner and the barista in a transaction that was rolled back (see [After `0045`](#after-0045)). The screens were merged ([pull request #34](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/34)) and deployed                                                                          |
| Batches and use-by dates (`0046`)                       | ✅ Migration applied on 28 September, compared object by object with the tested build (identical, permissions included) and checked as the owner and the barista in a transaction that was rolled back (see [After `0046`](#after-0046)). The screens were merged ([pull request #35](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/35)) and deployed                                                                          |
| Losses and giveaways (`0047`–`0048`)                    | ✅ Migrations applied on 28 September, compared object by object with the tested build (identical, permissions included) and checked as the owner and the barista in transactions that were rolled back (see [After `0048`](#after-0048)). The screens were merged ([pull request #36](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/36)) and deployed                                                                         |
| Staff and pay (`0049`)                                  | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, permissions included) and checked as four roles in a transaction that was rolled back (see [After `0049`](#after-0049)). The screens were merged ([pull request #37](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/37)) and deployed                                                                                         |
| Customers and points (`0050`)                           | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, permissions included) and checked as four roles in a transaction that was rolled back (see [After `0050`](#after-0050)). The screens were merged ([pull request #38](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/38)) and deployed                                                                                         |
| Sales analysis (`0051`)                                 | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0051`](#after-0051)). The screens were merged ([pull request #39](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/39)) and deployed                                                                    |
| Balance sheet and cash flow (`0052`)                    | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0052`](#after-0052)). The screens were merged ([pull request #40](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/40)) and deployed                                                                    |
| Reports printed as PDF                                  | ✅ No migration. The screens were merged ([pull request #41](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/41)) and deployed on 29 September                                                                                                                                                                                                                                                                                   |
| Documents with the records (`0053`)                     | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, the bucket and its rules too) and checked on the live records as three roles in a transaction that was rolled back (see [After `0053`](#after-0053)). The screens were merged ([pull request #42](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/42)) and deployed                                                            |
| Stock sent between places (`0054`)                      | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0054`](#after-0054)). The screens were merged ([pull request #43](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/43)) and deployed                                                                    |
| The tills at each branch (`0055`)                       | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as two roles in a transaction that was rolled back (see [After `0055`](#after-0055)). The screens were merged ([pull request #44](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/44)) and deployed                                                                      |
| The books by place (`0056`)                             | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0056`](#after-0056)). The screens were merged ([pull request #45](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/45)) and deployed                                                                    |
| Every report at a place (`0057`)                        | ✅ Migration applied on 29 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0057`](#after-0057)). The screens were merged ([pull request #46](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/46)) and deployed                                                                    |
| The chart of accounts (`0058`)                          | ✅ Migration applied on 30 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0058`](#after-0058)). The screens were merged ([pull request #52](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/52)) and deployed                                                                    |
| The bank against its statement (`0059`)                 | ✅ Migration applied on 30 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0059`](#after-0059)). The screens were merged ([pull request #53](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/53)) and deployed                                                                    |
| Prepaid expenses (`0060`)                               | ✅ Migration applied on 30 September, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0060`](#after-0060)). The screens were merged ([pull request #62](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/62)) and deployed                                                                    |
| Prepaid and payments put right (`0061`)                 | ✅ Migration applied on 1 October, compared object by object with the tested build (identical, permissions included) and checked on the live records as three roles in a transaction that was rolled back (see [After `0061`](#after-0061)). The screens were merged ([pull request #64](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/64)) and deployed                                                                       |
| Accounts and bank put right (`0062`)                    | ✅ Migration applied on 1 October, compared object by object with the tested build (identical, permissions included) and checked on the live records as two roles in a transaction that was rolled back (see [After `0062`](#after-0062)). The screens were merged ([pull request #65](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/65)) and deployed                                                                         |
| Review fixes (`0063`–`0066`)                            | ✅ `0063` applied on 2 October, compared object by object with the tested build (identical, permissions included) and checked on the live records as the owner, and rolled back. `0064`–`0066` applied by the owner in the SQL editor on 6 October, each new version found live (see [After `0066`](#after-0066)). The screens were merged ([pull request #67](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/67)) and deployed |
| A day's sales target (`0067`)                           | ✅ Migration applied on 3 October, its text checked byte for byte against the file, and checked on the live records as the owner in a transaction that was rolled back (see [After `0067`](#after-0067)). It went in on its own, before `0064`–`0066`                                                                                                                                                                                            |
| Clocking in by phone (`0068`)                           | ✅ Applied by the owner in the SQL editor on 6 October (the connector held it), then compared object by object with the tested build: identical, permissions included, once the paste's line endings are set aside (see [After `0068`](#after-0068)). The screens were merged ([pull request #81](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/81)) and deployed                                                              |
| Ways to pay (`0069`)                                    | ✅ Applied by the owner in the SQL editor on 8 October, then compared object by object with the tested build: every new and replaced function identical once the paste's line endings are set aside, the two tables (row-level security on), the columns and permissions as built (see [After `0069`](#after-0069)). No way to pay is added yet                                                                                                  |
| Plan learns, What to buy (`0070`)                       | ✅ Applied by the owner in the SQL editor on 8 October, then compared with the tested build: the plan, What to buy, `set_item_keeps` and `waste_coach` identical once the paste's line endings are set aside, with `item.keeps_days` and the index `inventory_movement_item_time` (see [After `0070`](#after-0070))                                                                                                                              |
| Labour target (`0071`)                                  | ✅ Applied by the owner in the SQL editor on 8 October, then compared with the tested build: the rules' list and defaults and `labour_target` identical once the paste's line endings are set aside; the rule is offered on Settings → Rules, at 0 (none) until it is set (see [After `0071`](#after-0071))                                                                                                                                      |
| Phone warnings (`0072`)                                 | ✅ Applied by the owner in the SQL editor on 8 October, then compared with the tested build: every function identical once the paste's line endings are set aside; pg_cron and pg_net on, the five-minute timer set; the tables, column and permissions as built (see [After `0072`](#after-0072))                                                                                                                                               |
| Selling without internet (`0073`)                       | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| Café and bakery on one till (`0074`)                    | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| Sell by weight (`0075`)                                 | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| Pre-orders (`0076`)                                     | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| Customers on account (`0077`)                           | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| Barcodes (`0078`)                                       | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| End-of-day markdowns (`0079`)                           | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| Two-step sign-in (`0080`)                               | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| The books completed (`0081`)                            | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new table, column or function then confirmed present on the live database                                                                                                                                                                                                                                                                     |
| Table bills without internet (`0082`)                   | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new function, page or rule then confirmed on the live site                                                                                                                                                                                                                                                                                    |
| Something's wrong (`0083`)                              | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new function, page or rule then confirmed on the live site                                                                                                                                                                                                                                                                                    |
| Each branch's books (`0084`)                            | ✅ Applied by the owner in the SQL editor on 20 October, in order after the one before; each one's new function, page or rule then confirmed on the live site                                                                                                                                                                                                                                                                                    |
| Stock kept as it moves (`0085`)                         | ✅ Applied by the owner in the SQL editor on 20 October; the live screens then checked, and timed from Frankfurt                                                                                                                                                                                                                                                                                                                                 |
| What the books hold now (`0086`)                        | ✅ Applied by the owner in the SQL editor on 21 October; the branch panel then read 12,000 IQD for the safe, as the balance sheet                                                                                                                                                                                                                                                                                                                |
| A count withdrawn by its counter (`0087`)               | ✅ Applied by the owner in the SQL editor on 21 October; the count was then withdrawn and recounted live                                                                                                                                                                                                                                                                                                                                         |
| One approvals inbox (`0088`)                            | ✅ Applied by the owner in the SQL editor on 21 October; Approvals then listed the 02:18 count, the menu counted 1, the Dashboard raised its alert                                                                                                                                                                                                                                                                                               |
| Meal deals and prices by the hour (`0089`)              | ✅ Applied by the owner in the SQL editor on 21 October; Products & Recipes then showed Meal deals and Prices by the time of day, the till as before                                                                                                                                                                                                                                                                                             |
| Tips and a service charge (`0090`)                      | ✅ Applied by the owner in the SQL editor on 21 October; Settings then offered the service charge on the three ways of selling, Payroll the tips                                                                                                                                                                                                                                                                                                 |
| The café's own receipt (`0091`)                         | ✅ Applied by the owner in the SQL editor on 22 October; Settings then showed The receipt with its preview, a report opened was counted, the Dashboard arranged for the owner                                                                                                                                                                                                                                                                    |
| Smarter buying (`0092`)                                 | ✅ Applied by the owner in the SQL editor on 22 October; Purchasing then showed how each supplier delivers and Draft the orders now                                                                                                                                                                                                                                                                                                              |
| Cash ahead (`0093`)                                     | ✅ Applied by the owner in the SQL editor on 22 October; Reports → Cash ahead then showed the bank and the safe for the next 30 days                                                                                                                                                                                                                                                                                                             |
| The watch list (`0094`)                                 | ✅ Applied by the owner in the SQL editor on 22 October; Reports → Watch list then opened, with nothing standing out                                                                                                                                                                                                                                                                                                                             |
| What the guide found (`0095`)                           | ✅ Applied by the owner in the SQL editor on 4 November; checked read-only: the café's details read as fixed (it has sold), every new function and table in place                                                                                                                                                                                                                                                                                |
| Practice (`0096`)                                       | ✅ Applied by the owner in the SQL editor on 4 November; checked read-only: the owner's session finds the café, a practising request with no practice café is no one, 18 practice tasks for the owner                                                                                                                                                                                                                                            |
| Where people get stuck (`0097`)                         | ✅ Applied by the owner in the SQL editor on 4 November; checked read-only: the report opens for the owner, empty                                                                                                                                                                                                                                                                                                                                |
| Use-by for everything that goes off (`0098`)            | ⚠️ Not applied in its turn: the live database went on to `0099`–`0120` without it. **Do not run it now**; `0121` puts it underneath them                                                                                                                                                                                                                                                                                                         |
| Security fixes (`0099`)                                 | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Speed (`0100`)                                          | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| The till that waits less for the internet (`0101`)      | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Tax, and other accounts (`0102`)                        | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| A supplier bill in dollars and dinars (`0103`)          | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Comparing cashiers (`0104`)                             | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| A target margin for each product (`0105`)               | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Sale days (`0106`)                                      | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Packing at the till (`0107`)                            | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Plans and parts (`0108`)                                | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Running many businesses (`0109`)                        | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| The restaurant parts (`0110`)                           | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| The supplier parts (`0111`)                             | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Social insurance and the payslip (`0112`)               | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Loyalty points as money owed (`0113`)                   | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| The books' smaller gaps (`0114`)                        | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| The supplier's smaller gaps (`0115`)                    | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| The dollar's rate typed with each payment (`0116`)      | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Budgets (`0117`)                                        | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| The menu on customers' phones (`0118`)                  | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Orders sent from phones to the till (`0119`)            | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Practice for each type of business (`0120`)             | ✅ Applied by the owner in the SQL editor by 16 November; checked read-only that day: every table, column and function it makes is there                                                                                                                                                                                                                                                                                                         |
| Use-by, for a database that went on without it (`0121`) | ✅ Applied by the owner in the SQL editor on 16 November; checked read-only: all 998 functions match a database built in order, one for one; the use-by columns, check and trigger are there                                                                                                                                                                                                                                                     |
| A fixed search_path for every function (`0122`)         | ✅ Applied by the owner in the SQL editor on 16 November; checked read-only: no function is left without a fixed `search_path`, and the advisor's warning is gone                                                                                                                                                                                                                                                                                |
| citext out of the public schema (`0123`)                | ✅ Applied by the owner in the SQL editor on 16 November; checked read-only: `citext` is in `extensions`, none of its functions is left in `public`, all 8 emails kept, and the advisor's warning is gone                                                                                                                                                                                                                                        |
| Products and prices in every plan (`0124`)              | ⏳ To be applied by the owner in the SQL editor, after `0123`                                                                                                                                                                                                                                                                                                                                                                                    |
| The practice café for the tutorials (`0125`)            | ⏳ To be applied by the owner in the SQL editor, after `0124`                                                                                                                                                                                                                                                                                                                                                                                    |

## 0. Before you start

- **Take a backup.** Supabase dashboard → _Database → Backups_ (confirm today's
  backup exists), or `pg_dump "$DATABASE_URL" > before-0014.sql`. See
  [`backup-restore.md`](backup-restore.md).
- The live project is Supabase **`sixties-gelato-cafe`** (PostgreSQL 17.6) and
  Vercel project **`sixties-gelato-cafe`**.
- Before step 3, the database accepted reads and writes from anyone holding the
  public key. Until step 3 is done on a database, turn on Vercel _Settings →
  Deployment Protection_ for Production.
- **The existing history: cleared.** The owner confirmed it was trial data, and
  on 23 September 2026 it was cleared with
  [`supabase/remediation/clean-start.sql`](../../supabase/remediation/clean-start.sql)
  ([`../REMEDIATION.md`](../REMEDIATION.md), section 4, option A). Nothing was
  recorded between the clean start and step 3, so it did not need running
  again. On another database, run it immediately before step 3; it refuses to
  run once step 3 is done.

## 1. Rehearse locally (optional, recommended)

Everything below was rehearsed against PostgreSQL 16 **and** 17.6, replaying the
live database's exact migration history on production-shaped data:

```bash
PGPORT=5432 scripts/test-sql.sh   # upgrade rehearsal + all SQL tests + concurrency
PGPORT=5432 scripts/test-e2e.sh   # the real app, in a browser, as every role
```

## 2. Point the app at the database (Vercel)

The app no longer carries a built-in database address. In Vercel → _Settings →
Environment Variables_, for **Production**, set:

| Name                            | Value                                                        |
| ------------------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase → _Project Settings → API → Project URL_            |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → _Project Settings → API → anon / publishable key_ |

No service-role key is needed or wanted: the app acts only as the signed-in
person. Without these two, a deployment shows a "Not configured" page and
touches nothing. Then open _Deployments_, and on the latest Production
deployment choose **Redeploy**: the settings are built into the app, so a
deployment made before they existed does not see them.

Leave Preview without them. Preview deployments then cannot reach the live
books. To try changes on real screens, point Preview at a separate staging
project (step 8).

## 3. Apply migrations 0014 → 0017

The live database recorded its earlier migrations under timestamp versions, not
`0001`…`0013`, so **do not use `supabase db push`** — it would try to re-run
`0001` onward. Apply the four new files **in order, each as one transaction**, so
that a file either applies completely or not at all:

- **psql** (most predictable):
  ```bash
  for f in 0014 0015 0016 0017; do
    psql "$DATABASE_URL" --single-transaction -v ON_ERROR_STOP=1 -f supabase/migrations/${f}_*.sql || break
  done
  ```
- **Supabase SQL editor:** for each file in turn, run `begin;`, then the whole
  file, then `commit;` — as one script. If it reports an error, stop: nothing from
  that file was kept.
- **Supabase connector** (how the earlier migrations were applied): each file as
  one `apply_migration` call, which runs it in a transaction and records it in
  the project's migration history.

What they do to existing data: nothing is deleted or rewritten, and nothing is
posted. Existing journals are marked _legacy_ ("before controls"), dated into
periods, numbered where the old app left them unnumbered, and made immutable.
After the clean start there are none, so the books open empty. (A database that
keeps its history: see [`../REMEDIATION.md`](../REMEDIATION.md) for what the
reconciliation will then show and how to correct it.)

Rehearsed on 23 September 2026 on an exact copy of the live rows, taken with
read-only queries. Each table was checked against a fingerprint of the live one,
and the copy is not in the repository. All four files applied cleanly in under
half a second, nothing was lost or altered, and the four placeholder people link
to their logins on first sign-in. The earlier read-only pre-flight also found
nothing in the way: one business, periods that do not overlap, no duplicate
journal numbers, no orphaned rows, `btree_gist` available, and the migration role
allowed to add the sign-in trigger on `auth.users`.

## 4. Deploy the new app

Vercel deploys Production from the branch `claude/project-isolation-b6tshk`.
Merge this branch into it (a pull request), or change the production branch, and
let Vercel build. Check the deployment opens `/login`.

## 5. Sign-in settings (Supabase → Authentication)

- **Providers → Email:** enabled; **Confirm email: ON.** A login is linked to a
  member of the business only after its email is confirmed, so nobody can claim
  someone else's address.
- **URL Configuration → Site URL:** `https://sixties-gelato-cafe.vercel.app`
- **Redirect URLs:** add `https://sixties-gelato-cafe.vercel.app/auth/confirm`
  (and your preview domain pattern, e.g. `https://*-your-team.vercel.app/auth/confirm`).
- **Recommended — email links that work on any device:** in _Email Templates_,
  make the _Confirm signup_ link
  `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/`
  and the _Reset password_ link
  `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/account`.
  (The default links also work, but only in the browser that asked for them.)
- Consider **MFA** for the owner, and turning off new sign-ups once everyone is
  in (people are added by the owner anyway; an uninvited sign-up sees nothing).

## 6. The owner's first sign-in

Since the clean start, the database holds one person, the owner's place
(`owner@example.com`), and no logins. In the SQL editor, give it your real
email:

```sql
update app_user set email = 'you@your-domain' where email = 'owner@example.com';
```

Then open the site → _First time here? Create your login_ with that email →
confirm it from your inbox → sign in. You are the owner.

In **Settings → People**, add your staff by email and role. Each of them creates
their own login with that email; they see only what their role allows. The
order does not matter: a login is linked to its person once its email is
confirmed.

**Confirmation emails on Supabase's free plan.** Supabase's built-in email only
sends to addresses in your Supabase organization's team, and only a few an
hour. Your staff will not receive theirs (nor will you, if your login email is
not on that team). Choose one:

- **Create each login yourself (free, no email):** Supabase → _Authentication →
  Users → Add user → Create new user_. Enter their email and a temporary
  password, and tick **Auto Confirm User**. They sign in with it and change the
  password under **Account**.
- **Send real emails:** set up custom SMTP in Supabase's Authentication
  settings, using an email provider (several have free tiers).

## 7. Opening balances

The books start empty. Enter what the café has on the day you start:

- **Inventory → Add stock item** for each item, with its opening quantity and
  unit cost (Dr 1200 Inventory, Cr 3000 Owner equity); an item that already
  exists with no stock recorded (after the test records are cleared) takes it
  on **Inventory → Opening stock**;
- stock not yet paid for: **Purchasing → Receive stock**, then the supplier's
  bill on **Vendors**;
- cash in the drawer or the safe: **Sales → Move Cash**, from the owner (Dr
  1000 Cash in the till or 1005 Cash in the safe, Cr 3000 Owner equity); money
  in the bank: **Journals → New Journal**, Dr 1020 Bank, Cr 3000 Owner equity
  (since `0024` no manual journal touches 1000: the till's cash moves only
  through its own records);
- the menu on **Products & Recipes**, with each channel's price.

**Reports → Do the books tie?** should then show ✅ on every line.

A database that keeps its pre-upgrade history instead reconciles it here,
following [`../REMEDIATION.md`](../REMEDIATION.md) section 5.

## 8. Afterwards

- The site can stay public: every page needs a signed-in, active member, and the
  database refuses everything else. Keep Deployment Protection if you prefer.
- `npm run verify` and `scripts/test-sql.sh` on every change; `scripts/test-e2e.sh`
  before every release.
- Keep staging separate: a second Supabase project and a Preview environment
  pointed at it. There is no longer any way for a copy of the app to reach the
  live database by accident.
- **What people are refused** is in the app's log: Vercel → the project →
  Logs, searching for `"at":"rpc"`. Each line is one call the database refused
  (`"outcome":"refused"`, with the words the person was shown) or that came
  back with no answer (`"outcome":"uncertain"`), and the function's name.
  Nothing was written by either. A refusal repeated for one screen is a sign
  that people need showing how it works, or that the screen needs to say more.
  The log is kept as long as Vercel keeps the project's logs.

## After `0018`

Migration `0018` (tables, bills paid later, product photos, categories) only
adds to the database, and the app deployed before it keeps working unchanged:
its menu function returns the same five columns first, and the day close
refuses only when a bill is open, which that app cannot create. So `0018` goes
in first and the screens that use it follow. It was applied on 24 September
2026 with the Supabase connector (one `apply_migration` call, one transaction),
after a read-only check found no category names that would collide.

When the new screens are deployed:

1. **Products:** add the categories, then a photo, a category and a ★ for each
   product ([owner's guide](owner-guide.md#setting-up-the-till)).
2. **POS → Tables → Edit tables:** add the tables.
3. **Printers:** set the receipt printer as the till's default printer
   ([cashier quick-start](cashier-quickstart.md#printing)).

## After `0019`

Migration `0019` (discounts) also goes in before its screens. The app
deployed before it keeps working: every new parameter defaults to no
discount, and the open-bills function keeps its first thirteen columns. It
was applied on 24 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
functions it replaces had the signatures it drops.

It was then compared with the tested build, object by object: identical. It
was also checked as the owner in a transaction that was rolled back:

- 10% off a 1,000 IQD sale came to 100 off;
- a bill with 750 IQD off 1,500, paid by card, came to 750;
- both journals posted revenue at the full price, the discount in 4100 and
  the payment at what was paid;
- every reconciliation check was zero.

Nothing was kept, and the journal numbering is unchanged.

Nothing needs setting up. Owners, managers and cashiers can give discounts.
To keep discounts to managers, take `discount.apply` from the cashier role
(see the [owner's guide](owner-guide.md#setting-up-the-till)).

## After `0020`

Migration `0020` rounds a discount given as a percentage to the nearest
500 IQD (`business.discount_round_to`), so the till never asks for a few odd
dinars. It goes in before its screens: the app deployed before it keeps
working, because every function keeps its signature and its grants. Until the
new screens are deployed, that app shows a percentage to the dinar while the
sale records it rounded to 500, so apply it and deploy together.

It was applied on 24 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the two
functions it replaces were exactly the verified `0019` ones. It was then
compared with the tested build, object by object: identical. It was also
checked as the owner in a transaction that was rolled back, on the café's own
menu:

- 47% off Espresso, Iced Latte and iced spanish latte (8,500 IQD) came to
  4,000 off and 4,500 to pay;
- a bill with 7% off 6,000 (420) came to 500 off and 5,500 to pay;
- both journals posted revenue at the full price, the discount in 4100 and
  the payment at what was paid;
- every reconciliation check was zero.

Nothing was kept, and the journal numbering is unchanged.

The same day the owner asked for 250 IQD instead of 500. That is a setting,
not a migration:

```sql
select audit_event(id, 'settings.discount_round_to', 'business', id::text, '<why, and at whose request>',
                   jsonb_build_object('discount_round_to', discount_round_to),
                   jsonb_build_object('discount_round_to', 250))
  from business;
update business set discount_round_to = 250;
```

It was run in one transaction with the Supabase connector, and the audit
trail records it as `settings.discount_round_to`, 500 → 250. A check as the
owner, in a transaction that was rolled back:

- 7% of 5,000 (350) came to 250 off;
- a bill with 3% of 8,500 (255) came to 250 off;
- 47% of 8,500 still came to 4,000 off;
- the till was told 250, and every reconciliation check was zero.

To round to a different step, run the same two statements with the new value.
**Settings** shows it at once; each till follows it once it is refreshed.

## After `0021`

Migration `0021` gives a bill entered without the supplier's own number the
café's number: SGC-2026-0001, -0002 … (`business.bill_prefix`, a count per
year). It goes in before the form that fills the number in: the app deployed
before it keeps working, because `record_bill` keeps its signature, still
takes any number typed in, and only adds the number it used to its answer.

It was applied on 24 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that
`record_bill` was exactly the verified `0020` one and that no bill already
carried an SGC number. It was then compared with the tested build, object by
object: identical. Only `next_bill_number()` is new to signed-in users; the
helpers behind it cannot be called from outside. A check as the owner, in a
transaction that was rolled back:

- the form was offered SGC-2026-0001, and a bill left with it took it, as did
  its journal (`Bill SGC-2026-0001`);
- the next bill, for another supplier, took SGC-2026-0002;
- SGC-2026-0009 typed by hand was refused;
- a supplier's own number (ERBIL-555) was kept, and used none of the café's;
- every reconciliation check was zero.

Nothing was kept: no bill, no counter, and the journal numbering is unchanged.

## After `0022`

Migration `0022` adds one read-only function, `item_costs()`: each item's cost
per base unit today, as `menu_costing` charges a serving, for the product form
to cost a recipe while it is typed. It needs `cost.view`. It goes in before the
form that uses it; the app deployed before it does not call it.

It was applied on 24 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0021` build. It was then compared
with the tested build, object by object: identical. The one difference from
`0021` is the new function, callable by signed-in users only, never by the
public. A check as the owner, in a transaction that was rolled back:

- all 9 live items were given their cost, each to the last digit of what a sale
  is charged; none lacked a cost;
- for all 19 prices on the live menu (product and channel), one serving costed
  from those figures, the way the form costs it, came to exactly the cost the
  product's card shows.

The check only read: nothing was written, and nothing was kept.

## After `0023`

Migration `0023` makes production real: batch recipes (what the café makes,
from what, and how much a batch makes), recording a batch, cancelling one, and
changing a product's recipe from a date. It adds seven columns (to `recipe` and
`production_batch`), the `production.record` permission (owner, general
manager, branch manager, barista) and six functions signed-in users may call,
each checking the person's permission; it tightens `new_recipe_version` and
names each line's item in `menu_recipe_lines`. It goes in before the screens:
the app deployed before it calls none of the new functions, and reads
`menu_recipe_lines` as before.

It was applied on 25 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0022` build, with no batch recipes
and no batches. It was then compared with the tested build, object by object,
the role permissions and column grants included: identical. A check as the
owner, in a transaction that was rolled back:

- a batch recipe from the live milk and sugar, two batches recorded: 2,000 ml
  of milk out at 1.5 a ml (3,000 IQD), 200 g of sugar at its average (318), and
  the base in at exactly 3,318;
- no journal written (67 before and after), and every reconciliation check zero
  before the batch, after it, and after cancelling it;
- the cancelled batch's movements net to zero;
- the Latte's recipe saved again from today, unchanged: version 2, its costs the
  same on every channel;
- every live recipe line names its item.

Nothing was kept.

## After `0024`

Migration `0024` puts right what the September 2026 audit
([`../SYSTEM_AUDIT_2026-09.md`](../SYSTEM_AUDIT_2026-09.md), P0-1 to P0-3)
found could make the numbers wrong in everyday use:

- **Counts while trading.** Each item is compared with the stock at the moment
  it is counted, not when the count opened; one count at a time; a count can
  be cancelled.
- **The drawer.** The day close becomes a drawer count covering everything
  since the last count, whatever the date — the café trades past midnight.
  What stays in the drawer carries to the next count; the rest goes to the
  safe (new account 1005) or the bank. Cash can be moved between the till, the
  safe, the bank and the owner.
- **Where money came from.** Every expense and bill payment says: the till,
  the safe, the bank, a card, or the owner personally. Neither the till nor
  the safe pays out more than the books say it holds, and 1000 takes no
  manual journal.
- **Opening stock** for an item with no stock history, at its cost.

It adds two tables (`cash_event`, `cash_transfer`), columns on `work_shift`
and `stock_count_line`, account 1005, and five functions signed-in users may
call (`count_drawer`, `move_cash`, `drawer_status`, `cancel_stock_count`,
`record_opening_stock`); it redefines the counting, expense, bill-payment,
void and reversal functions, and `close_day` now only asks an open page to
refresh. Nothing recorded before it changes; the cash taken since the last
day closed the old way (in the live database, four sales of 25 September) is
carried into the drawer as its first events, so the first count expects it. It
goes in before the screens,
as before: the app deployed before it keeps working — its "cash" still means
the till and "transfer" the bank — except closing a day, which asks the page to
be refreshed; the new screens follow within minutes.

The app also treats a lost answer from the database as "may have been saved"
(audit P0-4): the till keeps the sale and retries it with the same key, which
cannot record it twice.

It was applied on 25 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0023` build, with no bill open. It
was then compared with the tested build, object by object, the role
permissions and column grants included: identical. It added 1005 Cash in the
safe, renamed 1000 Cash in the till, and carried the four cash sales since the
last day closed (24 September; 50,500 IQD) into the drawer. A check as the
owner, in a transaction that was rolled back:

- the drawer asked what it began with, and already held the 50,500 taken since;
  25 September was listed as not counted;
- a float of 10,000 from the owner and 1,000 of ice paid out of the till moved
  it; paying from the empty safe was refused;
- the first count, told the drawer began with 20,000, expected 79,500 and
  counted true; 5,000 stayed and 74,500 went to the safe; no day was left
  uncounted, and the next count starts from the 5,000;
- banking the safe emptied it; voiding a sale in that count was refused; a
  second opening balance for a live item was refused;
- every reconciliation check stayed at zero.

Nothing was kept. The till's account (1000) on the test records stands at
−220,000, from test expenses paid "from cash" before `0024`; clearing the test
records clears it.

## After `0025`

Migration `0025` is the September 2026 audit's first P1s
([`../SYSTEM_AUDIT_2026-09.md`](../SYSTEM_AUDIT_2026-09.md), P1-5 to P1-7):

- **The recipe and price in force.** The recipe that started last is used, so
  a change made today no longer hides one scheduled for later. Scheduled
  prices and recipes are listed on each product and can be withdrawn with a
  reason. A price cannot be dated in the past; each one set is audited.
- **Printed bills.** Printing a bill fixes its prices, and it is paid at them.
  Every payment carries the total the till showed, and the database refuses
  one it would record at another total; the till then fetches today's prices
  (as it also does every ten minutes and when its screen comes back to the
  front).
- **Sales costed at nothing** are listed on Reports and warned of on the
  month-end checklist, without stopping the lock. A new product needs a
  recipe, or a reason it uses no stock.

It adds two columns (`pos_tab_line.unit_price`, `product_variant.no_stock_reason`)
and five functions signed-in users may call (`menu_scheduled`,
`cancel_scheduled_price`, `cancel_scheduled_recipe`, `set_no_stock`,
`report_uncosted_sales`); it redefines the recipe-version and price rules,
printing, saving, splitting and listing bills, the sale and bill payment
functions (which take the till's total, optionally), creating a product,
changing its recipe, and the period checklist and lock. Nothing recorded before
it changes. It goes in before the screens, as before: the app deployed before
it keeps working (the total is optional), except that creating a product with
no recipe is refused until the new form, which asks why, follows within
minutes.

It was applied on 25 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0024` build, with no bill open,
nothing sold since 00:27, nothing scheduled, and every live recipe (seven, one
version each) in force under the new rule exactly as under the old. It was
then compared with the tested build, object by object, the role permissions
and column grants included: identical. A check as the owner, in a transaction
that was rolled back:

- the Americano's dine-in price (3,000) dated yesterday was refused; set for
  next week, it was listed as scheduled while 3,000 stayed in force, then
  withdrawn with a reason, on the audit trail;
- a bill of two printed at 3,000, then the price put up to 3,500 from today:
  the bill still showed 3,000 a cup, 6,000 in all; paying it at 7,000 was
  refused, at 6,000 it was paid;
- a quick sale from a till still showing 3,000 was refused ("The total is 3500
  now, not the 3000 shown"); at 3,500 it was recorded;
- a product with no recipe and no reason was refused; with "A service charge"
  it was created;
- the live records have no sale costed at nothing; the month's checklist shows
  that line as a warning that does not block; every reconciliation check
  stayed at zero.

Nothing was kept. The security advisor's only new lines are the five new
functions signed-in users may call (each checks its permission, as every one
does) and an internal helper (`assert_sale_total`) that sets no search path;
no one can call it directly.

## After `0026`

Migration `0026` is the audit's P1-2: reports that agree, and numbers that
open. A refund counts on the day it is made, so Sales by Channel's net sales
are the P&L's net revenue; the dashboard no longer counts a year-end close as
trading; and three reports are added for the screens: the journal lines behind
any account and dates (the trial balance's, the P&L's and the reconciliation's
figures open onto them, and they download as CSV), and each item's stock card.
No table changes and nothing recorded changes. `report_daily_sales` returns
refunds and their returned cost in place of `refunded`: the Sales page deployed
before it shows no refunds until the new screens follow, minutes later.

It was applied on 25 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0025` build. Compared with the tested
build object by object, permissions included: identical. A check as the owner
against the live records of September, in a transaction that was rolled back:

- by channel, takeaway sold 49,000 and refunded 4,500: net 44,500, the audit's
  own example put right; net sales in all, 180,750, are the P&L's net revenue,
  and their cost, 47,226, is the P&L's cost of goods sold;
- the month's 196 journal lines balance (4,282,090 each side); 4000's add up
  to the P&L's 186,250; 1000's run from the trial balance's opening to its
  closing (−220,000, from the test records);
- the stock card of each of the nine items in use closes at the stock board's
  quantity and value.

The security advisor's only new lines are the two new report functions
signed-in users may call (each checks `cost.view`).

## After `0027`

Migration `0027` is the audit's P1-1, P1-3 and P1-4: who changed what,
delivery prices checked, and items and suppliers kept right. Every change to
products, stock items and their units, suppliers, categories, business
settings and places is recorded by the database with its values before and
after, and every price with the one it replaced; opening stock becomes the
owner's, with a reason; a delivery far from what the item costs now waits for
the person to confirm it; items and suppliers can be corrected and taken out of
use; names are unique among those in use. Nothing recorded changes: the prices
set before it say no one set them, and sales before it show their product's
name as it is now. Until the new screens follow, minutes later, the Inventory
page deployed before it cannot record opening stock (it sends no reason), and
a delivery far from the cost now is refused without a way to confirm it.

It was applied on 25 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0026` build, and that no two items,
suppliers or products in use would share a name (9 items, 4 suppliers and 7
products, all different). Compared with the tested build object by object,
permissions included: identical. A check as the owner against the live
records, in a transaction that was rolled back:

- a price set for next week recorded the 3,000 it would replace and 3,500,
  against the owner, who is also on the price itself; withdrawn, it left one
  row with its reason;
- "BOTTLED WATER." was refused as a second Bottled water, and "erbil dairy
  supply." as a second Erbil Dairy Supply;
- an item added, corrected (with its reason), given a kilogram and given its
  opening stock by the owner (refused without a reason) left four rows saying
  so, and a kilogram of another size was refused;
- coffee beans received at 1.61 a gram, when they cost 32.18, were stopped
  ("95% below its cost now"); confirmed, they were received and the
  confirmation recorded; at their cost they went straight in;
- a drink sold and then renamed kept its name on the sale;
- the older recipe change was refused; every reconciliation check stayed at
  zero.

Nothing was kept. The security advisor's only new lines are the four new
functions signed-in users may call (each checks its permission); every new
function sets its search path.

## After `0028`

Migration `0028` is the audit's P1-10: every void, refund, discount and
cancelled bill takes a reason from a list; a discount over 10% of the bill
needs a manager's approval — their name and PIN, typed on the till; a void or
refund may be approved by a second person, and without one waits for the
owner's review; every line taken off a bill is recorded; and the exceptions
report lists it all by person. Owners and managers each set their PIN on **My
account** once the new screens are live: until one has, nobody can approve a
cashier's discount over 10% (managers and the owner still give any discount
themselves). Nothing recorded changes: a discount given before it says "No
reason kept". Until the new screens follow, minutes later, the till deployed
before it cannot give a discount (it sends no reason); voids, refunds and
cancelled bills from the older screens still work, their reason taken as
"Other", which needs a few real words.

It was applied on 25 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0027` build, that bcrypt hashing
works where the migration expects it (`extensions.crypt`), and that no bill
was open. Compared with the tested build object by object, permissions
included: identical. A check as the owner against the live records, in a
transaction that was rolled back (in which, alone, a barista was allowed to
give discounts, so the cap could be tried by someone who does not approve
them):

- the owner's PIN "1234" was refused as too easy to guess; another was kept,
  as a hash;
- the barista's 10% discount without a reason was refused, and given with
  "Regular customer", approved by no one;
- 20% was refused ("A discount over 10% needs a manager's approval"); the
  owner was the only one listed to approve it; a wrong PIN was refused, the
  right one approved it, and the sale recorded the barista as giving it and
  the owner as approving it; the same approval used again was refused;
- a bill with 10% off showed its reason and who gave it, and an item taken
  off it before printing was recorded;
- "hjjjhjjk" was refused as a reason; the owner's void ("Rang twice") and
  refund ("Something was wrong with it: too sweet for them") were kept with
  their codes, and the bill was cancelled as "Customer left without ordering";
- the exceptions report listed the void, the refund and the wrong PIN for
  review, the two discounts, the cancelled bill and the line taken off; every
  reconciliation check stayed at zero.

Nothing was kept (no approvals, PIN attempts, PINs or test rows remained).
The security advisor's only new lines are the four new functions signed-in
users may call (each checks its permission) and the two approval tables,
which no one signed in may read: only the functions use them. Every new
function sets its search path.

## After `0029`

Migration `0029` is the audit's P1-8: the dashboard opens on what needs
someone. Sixteen rules check the books each time it opens and say what
happened, why it matters, how urgent (🔴 now, 🟠 soon), what to do and how sure
they are; an alert is answered with a note or snoozed with a reason (both on
the audit trail) and resolves itself when its condition clears. Below them,
yesterday's brief: facts, calculations and what to do, apart. The thresholds
are on **Settings → Alerts**, and each vendor may say how many days a
delivery takes (**Vendors → Edit vendor**). Nothing recorded changes. Until
the new screens follow, minutes later, the dashboard deployed before it
shows no alerts, and editing a vendor still works (its delivery time left
empty).

It was applied on 25 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0028` build. Compared with the
tested build object by object, permissions included: identical. A check as
the owner against the live records, in a transaction that was rolled back:

- the first look at the live books took 143 ms, and found what the audit
  found by hand: the till at −220,000 IQD (red), the stock count open since
  24 September 14:55, rent of 150,000 recorded twice, Bottled Water at 5,000
  dine-in but 500 takeaway, the owner's seven voids, refunds and discounts in
  the week (10.6% of their sales), and nine prices under the 70% margin
  target; card (19,000) and Talabat (5,250) money were too recent to be late;
- yesterday's brief read net sales 130,250 over 20 sales, 2 voids (16,000),
  2 refunds (4,500), 1 discount (1,000), waste 3,400; cost of goods 36,168
  (27.8%), gross profit 86,682 (66.6%); to do: the till below zero;
- the bank taken 50,000 below zero was red and first; "ok" was refused as an
  answer and a real one kept, with the owner's name; the money put back, the
  alert resolved itself;
- an orange alert could not be snoozed until today, and was snoozed a week;
  a 96% margin target was refused and 65% kept; eleven thresholds listed;
- the audit trail gained exactly the answer, the snooze and the threshold;
  every reconciliation check stayed at zero.

Nothing was kept (no alerts, answers, thresholds or journals remained). The
security advisor's only new lines are the six new functions signed-in users
may call (each checks its permission) and the alerts table, which no one
signed in may read. Every new function sets its search path.

## After `0030`

Migration `0030` is the audit's P1-9: card and platform money reconciled.

- **Card takings are settled** on **Sales → Card Takings**, a run of days at a
  time and each day once it is over, against the terminal's report and what
  reached the bank: the bank's money to 1020, the card company's fee to the
  new **6500 Card and bank fees** (added to the chart of accounts), and a
  difference between the till and the terminal to 6300 with a note. A
  settlement can be cancelled. A payment by card — an expense or a supplier
  bill — now comes out of the bank.
- **A platform sale needs the order number** from the platform's tablet, once
  per platform; the till asks for it. Talabat, Careem and Toters are added to
  the delivery platforms.
- **Delivery Platforms** shows what each platform owes, order by order, and
  matches a pasted statement to the orders (read from its file since the
  statements-from-files release); a person who keeps the books posts the
  payout. See [`talabat.md`](talabat.md).
- Until the new screens follow, minutes later, the till deployed before it
  cannot record a Talabat sale: it has no box for the order number, and the
  database asks for one. Everything else carries on.

Nothing recorded changes. The two Talabat sales from before `0030` have no
order number, so their 5,250 IQD in 1100 is matched to no order: the dashboard
flags it until a journal explains it, or the test records are cleared.

It was applied on 25 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0029` build. Compared with the
tested build object by object, permissions included: identical; the chart of
accounts gained exactly 6500, and the three platforms were added. A check as
the owner against the live records, in a transaction that was rolled back:

- the card takings read 19,000 IQD, all of 24 September, in 7 ms; settling
  today was refused (a day is settled once it is over); a terminal total
  differing from the till was refused without a note; 24 September settled at
  a 1% fee posted Dr 1020 18,810, Dr 6500 190, Cr 1010 19,000 and left nothing
  waiting; cancelled, the 19,000 waited again;
- an expense paid by card posted Cr 1020, not 1010;
- a Talabat sale without an order number was refused; with SMOKE-1 it was
  recorded (3,000 IQD); the same number again, in small letters, was refused
  with the sale it belongs to; Delivery Platforms read 1 order waiting (3,000),
  1100 at 8,250 and 5,250 matched to no order, which the dashboard flagged;
- a statement paying SMOKE-1 2,550 with 450 commission, and a line for no
  sale of ours, matched one and not the other and proposed Dr 1020 2,550, Dr
  5100 450, Cr 1100 3,000; without a note it was refused; with one it posted
  exactly that, the order stopped waiting, and cancelled, it waited again;
- the audit trail gained exactly the two settlements and their cancellations;
  every reconciliation check stayed at zero.

Nothing was kept: no settlement, platform order, sale, expense or journal
remained, the journals are still numbered 1001–1067 without a gap, and 1010,
1020 and 1100 read as before. The security advisor's only new lines are the
seven new functions signed-in users may call and the new `record_sale` (each
checks its permission), and the card settlements table, which no one signed
in may read; every new function sets its search path. The performance
advisor adds only the new tables' foreign keys to its list of those without
an index of their own, as for every table before them.

The screens went live the same day with
[pull request #16](https://github.com/danarahmed/the-sixties-gelato-and-cafe-/pull/16):
the deployment and the production address serve the same build, so the till
asks for the Talabat order number from then on.

Migrations `0031` to `0035` went live the same way, between 25 and 27
September; what each did and how it was checked is in
[`../PROGRESS.md`](../PROGRESS.md).

## After `0036`

Migration `0036` (release K) puts the drawer in sessions, counted blind:

- **The drawer is opened and closed with a count**, on the till, by whoever
  works it; cash is taken only while it is open. A card sale needs no drawer.
- **The count is blind**: only the owner, general managers, accountants and
  auditors see what an open drawer should hold. Everyone else sees it in the
  answer, once their count is in.
- **Differences post to 6300** for their session: at the close, against what
  it should have held; at the opening, against what the last session left.
- **Hand-over, a manager's close of a session left open (with a reason), and
  a float from the safe** at the opening.
- **Alerts** for a session open too long, one short, and one a manager
  closed. **Keys**: a write through the API without its retry key is refused.

It adds `cash_drawer` (one per branch), session columns on `work_shift`, a
foreign key from `sales_order.shift_id`, three permissions, and seven
functions signed-in users may call (`open_cash_session`, `close_cash_session`,
`hand_over_session`, `force_close_session`, `cash_session_status`,
`cash_sessions`, `cash_session_statement`). It goes in before the screens: on
the app deployed before it, cash is refused (**Open the drawer first**) until
the new till is deployed, since the old one cannot open the drawer; card
sales and everything else keep working. The old Sales screen's count closes
the open session, or says to open the drawer on the till first.

**The first opening takes over from the books.** A drawer never counted in
sessions opens against what the books say the till holds (1000); the count
settles the difference to 6300, as a drawer count of its own, and the first
session starts from the count.

It was applied on 27 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0035` build. The text stored there
is the file byte for byte, and it was then compared with the tested build,
object by object, the role permissions and column grants included: identical,
but for the schema `citext` lives in, as before. It gave the Main Branch and
the Central Kitchen their drawers. A check as the owner, in a transaction
that was rolled back:

- with the drawer closed, a cash sale, the old count and a keyed write
  through the API without its key were each refused;
- the first opening, counted at nothing, took over from the books, which say
  the till holds −320,000 IQD (test expenses paid "from cash" before
  `0024`), took in the 20 movements of cash since the last day closed the old
  way, and posted 320,000 to 6300 as over; opened twice with one key, it
  opened once;
- a cash sale of 3,000 named the session; the owner was shown that the drawer
  should hold 3,000, the branch manager was not (nor its figures, its
  statement or the old screen's cash figures), and the barista could not
  close the owner's session;
- closed at 2,500, it was 500 short, posted to 6300, and the 2,500 went to the
  safe; cash was then refused again; no day was left uncounted, and every
  movement of cash was in a session.

Nothing was kept: still 40 sales, 18 bills (2 open), journals to 1091, the 20
movements of cash waiting for the first opening, and no stored answers. **The
first opening on the live site will do the same for real**: whatever is
counted, the count plus 320,000 is posted to 6300 as over, a test record like
the rest, cleared with them. The security advisor's only new lines are the
seven new functions signed-in users may call (each checks its permission),
and three older functions now set their search path; the performance advisor
adds only the new links without an index of their own and the new index on a
sale's session, not yet used.

## After `0037`

Migration `0037` (release L) refunds by the item:

- **A refund gives back some of a sale's items, or all that is left of it.**
  Each item gives back its share of what it was sold for after the bill's
  discount; the last of an item gives back exactly what is left of it.
- **Each refund is a document**: numbered, with its items, the payment it went
  back to (the sale's), its reason, who approved it, its journal and its
  slip. A sale is **part-refunded** until nothing of it is left, and a sale
  part-refunded is not voided.
- **What can go back on the shelf does**, at what it cost when sold: every
  stock movement a sale makes now names its line. A sale recorded before
  `0037` that took stock is refunded whole.
- **What a platform owes** for an order part-refunded is what is left of it.
- **`count_drawer`**, kept through the deploy of `0036`, is closed.

It adds a column on `inventory_movement`, three tables (`sale_refund`,
`sale_refund_line`, `sale_refund_tender`, read only with `cost.view`, never
changed) and one function signed-in users may call, `refund_sale_lines`
(`sale.refund`, keyed). It goes in before the screens: the Orders screen
deployed before it keeps refunding whole sales through `refund_sale`, which
now does its work through the new refund, and the new screens need the new
tables.

It was applied on 27 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0036` build. The text stored there
is the file byte for byte, and it was then compared with the tested build,
object by object, the role permissions and column grants included: identical,
but for the schema `citext` lives in, as before. A check as the owner, in a
transaction that was rolled back:

- the old drawer count could no longer be called; the drawer, opened for the
  check, took over from the books as release K's check showed;
- a cash sale of three espressos and two americanos named its line on all
  four of its stock movements; one of each refunded gave back 5,000 out of
  the drawer's session and put a bottle of water back on the shelf at its
  cost (212): refund 1, the sale part-refunded, 1000 Cr 5,000, 4200 Dr 5,000,
  1200 Dr 212, 5000 Cr 212; sent twice with one key, it was given once;
- more than was left, a void and the cashier's refund were refused; the
  cashier read no refunds and the branch manager read it;
- the rest, through the old call, was refund 2 of 7,000: the two added up to
  the sale's 12,000, both bottles back;
- one espresso of a card sale went back to the card (1010), nothing out of the
  drawer; one americano of a Talabat order came off what Talabat owes, which
  then owed the 3,000 left;
- a sale from before `0037` was refused in part, and another was refunded
  whole (2,500, its bottle back on the shelf);
- every reconciliation check read as before, and the refunds were numbered 1
  to 5, each its sale's adjustment with its payment.

Nothing was kept: still 40 sales, 4 voids and refunds, no refund documents,
journals to 1091 and no stored answers. The security advisor adds only
`refund_sale_lines`, which signed-in users may call (it checks
`sale.refund`), and no longer lists `count_drawer`; the performance advisor
adds only the refund tables' links without an index of their own.

## After `0038`

Migration `0038` (release M) corrects a delivery, and checks the books account
by account:

- **A delivery not yet billed is corrected, or reversed**, by a document of its
  own: numbered, with the delivery before and after, the reason, what it moved
  and its journal. What was entered first is never changed. Units move at the
  delivery's own price as far as its stock is still on the shelf; a price
  corrected revalues what is still there and puts the rest to 5050.
- **Refused:** once billed (cancel the bill first), the quantity of an item
  counted since, in a locked month, a delivery reversed or from before the
  controls, a date outside the month it was entered or after today; below zero
  until confirmed.
- **The bill** is for the delivery as it stands; a reversed one has nothing to
  bill.
- **Do the books tie?** gains card takings (1010), what the platforms owe
  (1100), the drawers (1000), the safe (1005, which no longer takes a manual
  journal) and every record with its journal. The month's lock waits on all
  nine.

It adds two movement types, a table (`receipt_correction`, read only with
`cost.view`, never changed) and four functions signed-in users may call:
`preview_receipt_correction`, `correct_receipt` and `reverse_receipt`
(`inventory.adjust.approve`, the last two keyed) and `report_document_problems`
(`cost.view`). It goes in before the screens: the screens deployed before it
keep working (Purchasing lists deliveries as before, Reports shows the nine
checks, the journal form still offers the safe, which the database refuses),
and the new screens need the new table.

It was applied on 27 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0037` build and that each new check
would read zero on the live records. The text stored there is the file byte
for byte, and it was then compared with the tested build, object by object,
the role permissions and column grants included: identical, but for the
schema `citext` lives in, as before. All nine checks read zero: card takings
19,000 as 1010 holds; the platforms owing 34,500 as 1100 holds (two Talabat
sales from before order numbers, explained by the payout typed by hand as far
as it goes); the drawers not yet counted in a session; the safe at nothing; no
record to look into. A check as the owner, in a transaction that was rolled
back:

- 10 g of coffee beans received at 29 a gram and corrected to 8 g: the preview
  first, writing nothing (58 less in stock and owed, all of it still on the
  shelf), then correction 1, 1200 Cr 58, 2050 Dr 58; sent twice with one key,
  it was made once;
- its price corrected to 30: correction 2, 1200 Dr 8, 2050 Cr 8, the 12,898 g
  on the shelf revalued as a pair; its journal was refused for reversal, with
  where to correct it instead;
- a second delivery reversed: correction 3, 1200 Cr 145, 2050 Dr 145, nothing
  owed, and its bill refused;
- the first billed at 240, no variance, then corrected no more;
- a manual journal to the safe, and the barista's preview and reading of the
  records to look into, were refused; the branch manager read the three
  corrections;
- the price history showed the delivery as corrected; every check's difference
  was unchanged; the month's checklist listed the nine checks, each passing
  and blocking (September's lock still waits, as before, on three days' cash
  not counted and a count awaiting approval).

Nothing was kept: still 9 deliveries, no corrections, 9 bills, journals to
1091, 286 stock movements, 35 audit rows and no stored answers. The security
advisor adds only the four functions signed-in users may call, and no longer
lists `receipt_grni_value`'s search path; the performance advisor adds only
the correction table's links to its journal and its author without an index of
their own.

## After `0039`

Migration `0039` (release N) sets what each item used against its recipes,
between two counts:

- **Usage**, under Operations (`cost.view`): each item between its first and
  last approved count in the dates chosen. The first count, what came in, the
  last count and what was recorded as lost give what was used; set against
  what the recipes of what was sold and made say, the difference, its share
  and its value at the stock's average cost; with what may explain it, and the
  products and batches that used it. An item counted once waits for a second
  count.
- **An alert** names an item whose last two counts, the later in the last 14
  days, differ from its recipes by at least 10% and 5,000 IQD; both thresholds
  are on Settings.

It records nothing new. It adds one function signed-in users may call,
`report_usage_variance` (`cost.view`), one internal function, and the alert's
rule and its two thresholds; the alerts of `0036` are unchanged, kept as
`alert_conditions_0036`. It goes in before the screen: the screens deployed
before it keep working (the alert has nothing to name until an item has two
approved counts, and Settings lists the two thresholds last, under their
English labels), and the new screen needs the new function.

It was applied on 27 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0038` build. The text stored there
is the file byte for byte, and it was then compared with the tested build,
object by object, the role permissions and column grants included: identical,
but for the schema `citext` lives in, as before. No count has been approved on
live yet (one of 26 September, of 12 items, waits for review), so Usage is
empty and the alert silent. A check as the owner, in a transaction that was
rolled back:

- the waiting count approved by the manager (the owner counted it): Coffee
  beans and caramel gelato were then counted once, with no difference yet;
- a second count, the beans 10 g short of the books and the gelato as they
  say: the beans at 7,500 g at the first count, 2,000 g in, 9,472 g at the
  last, 28 g used where the recipes say 18, a difference of 10 g (55.6%, 287
  IQD) with "More was used than the recipes say"; the gelato at 1,000 g at
  both, with no difference;
- the alert silent at the default thresholds (287 IQD is under 5,000); lowered
  to 1% and 1 IQD, "red: Coffee beans: 10 g more used than the recipes say
  between the counts of 26 Sep and 27 Sep (55.6%, 287 IQD)", the other ten
  alert rules still there;
- the seller refused (it needs `cost.view`); the branch manager read the
  report's 12 rows;
- the two approvals' count journals left all nine checks at zero.

Nothing was kept: still one count waiting and one rejected, 21 count lines, 286
stock movements, journals to 1091, 35 audit rows, 18 alerts and the thresholds
as they were. The security advisor adds only `report_usage_variance`; the
performance advisor adds nothing.

## After `0040`

Migration `0040` (release O) puts the café's rules on Settings, each with who
set it, when and why:

- **Settings → Rules** (`settings.manage`) holds these rules:
  - the discount a cashier gives without a manager, for the café or a role;
  - the step a percentage discount is rounded to;
  - the refund above which a second person approves it, for the café or a
    role (25,000 IQD by default);
  - the loss above which a manager approves it, for the café or a role, and
    what one person's losses are added up over (their session by default);
  - what happens when more stock is used than the books hold, for the café, a
    kind of item or one item. It is refused, needs a manager's PIN, or is
    allowed with a red alert; for chosen items it can be allowed with no
    alert.

  Every change is kept, from what to what, with its reason, and on the audit
  trail.

- **Stock below zero** is checked on every sale and bill, loss, batch,
  correction by hand and corrected delivery. By default made items (finished
  goods and sub-recipes) are refused, and everything else is allowed with a
  red alert.
- **Losses are added up**: one person's over their session (or the day), and
  an item's by anyone over the day. Over the limit, a manager types their PIN,
  or the loss is saved to wait. A manager then approves it or reverses it on
  Inventory, under **Losses waiting for approval**, and an alert names them.
- **Refunds** over the limit of the refunder's roles need a second person's
  PIN.

What it adds:

- three tables: the rules, their history, and the managers' reviews of losses;
- four functions signed-in users may call: `set_business_rule` and
  `list_business_rules` (`settings.manage`), and `review_loss` and
  `losses_waiting` (`waste.approve`);
- a new parameter, with a default, on `record_sale`, `settle_tab`,
  `record_waste` and `record_production`;
- two alert rules. The alerts of `0039` are unchanged, kept as
  `alert_conditions_0039`.

The four columns of the business row stay, as the defaults, until they are
retired. It goes in before the screens: those deployed before it keep working
(every new parameter has a default), and the new ones need the new functions.

It was applied on 27 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0039` build. The text stored there
is the file byte for byte. It was then compared with the tested build, object
by object, the role permissions and column grants included: identical, but
for the schema `citext` lives in, as before.

Nobody has set a rule on live yet, so each is at its default:

- made items are refused below zero (the caramel gelato has 3,000 g in the
  books), and the rest are alerted;
- refunds over 25,000 IQD need a second person;
- losses over 50,000 IQD need a manager, added up over the person's session;
- discounts over 10% need a manager, and are rounded to 250.

A check as the owner, the branch manager and the barista, in a transaction
that was rolled back:

- **The rules:** all at their defaults to start. A cap of 5% for cashiers was
  set beside the café's 10%, with its history. The branch manager was refused
  ("needs settings.manage").
- **Bottled water set to refuse:** "Only 59 each of Bottled water is in
  stock: record the delivery or the batch first, or count it".
- **Bottled water set to ask a manager:** refused without one, then sold with
  the branch manager's PIN. It went to −1 in the books, with "red: Bottled
  water is below zero in the books: -1 each" and the approver on the audit
  trail.
- **Losses limited to 1,000 IQD:**
  - the barista's first loss of coffee beans (10 g) was recorded with no
    approval;
  - the second (30 g) was refused on its own, the two together being over the
    limit;
  - it and a third (50 g) were saved to wait: "orange: 2 loss(es) waiting for
    a manager's approval (2,299 IQD)";
  - the manager approved one and reversed the other. The beans came back by
    50 g and its journal was reversed (1200 Dr 1,437, 5300 Cr 1,437), leaving
    none waiting.
- **A refund of ten lattes (35,000 IQD, by card):** the branch manager's
  refund was refused alone ("A refund over 25,000 needs a second person to
  approve it"), then given with the owner's PIN.
- **The barista's profile:** a cap of 10%, a step of 250, losses 1,000,
  refunds 25,000, added up over the session.
- **The books:** all nine checks at zero.

Nothing was kept: 286 stock movements, journals to 1091, 35 audit rows, 18
alerts, and no PIN, rule or review.

The security advisor adds only the four functions above, each checking its
permission, and lists `record_sale`, `settle_tab`, `record_waste` and
`record_production` under their new signatures. The performance advisor adds
only notes that the new tables' links to their authors, journals and
reversals have no index of their own.

## After `0041`

Migration `0041` (release P) lets a product have sizes added on its card, and
the till sell add-ons:

- **Sizes** (`recipe.edit`): a size is added with its prices and one of: its
  own recipe, the recipe another size has in force today, or why it uses no
  stock; the product's one size is named in the same step (Latte becomes
  Regular). A size is renamed, retired with a reason, or brought back; the
  last size on sale and one on an open bill stay on sale.
- **Add-ons** (`recipe.edit`): groups that say the fewest and the most a line
  takes (1 or more: the till asks for it), add-ons with a price per channel
  from a date and what one uses (for every size, or a size's own), and the
  groups each product offers, with every size or some.
- **Selling**: a line carries its add-ons: priced with it, its discount shared
  over them, what they use taken from stock under the stock rules and costed
  with it. A printed bill keeps its add-ons' prices; splitting, paying,
  refunds and voids carry them.
- **Reports → Sizes and add-ons** (`cost.view`).

What it adds:

- seven tables: the groups, the add-ons, their prices, their recipes, the
  groups each product offers, a bill line's add-ons and a sale line's add-ons
  (append-only);
- ten functions signed-in users may call: `add_variant`, `update_variant`,
  `retire_variant`, `save_modifier_group`, `save_modifier`,
  `set_modifier_price`, `set_modifier_recipe` and `set_product_modifiers`
  (`recipe.edit`, keyed), `pos_addons` (`sale.create`) and
  `report_sizes_and_addons` (`cost.view`);
- add-ons on `post_sale`, `save_tab`, `split_tab`, `mark_bill_printed`,
  `settle_tab` and `pos_open_bills`, each keeping its signature.

It goes in before the screens: those deployed before it keep working (a line
with no add-ons is sold as before, and the open bills gain a field the old
till ignores), and the new ones need the new functions.

It was applied on 28 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0040` build. The text stored there
is the file byte for byte. It was then compared with the tested build, object
by object, the role permissions and column grants included: identical, but
for the schema `citext` lives in, as before.

No group or add-on exists on live yet, and the menu is as it was: the till
sells exactly as before until the owner adds some.

It was checked as the owner and the barista, in a transaction that was rolled
back:

- **Sizes:** the Latte, one size named like the product, was given a Large at
  4,500, its recipe copied and its one size renamed Regular in the same step.
  The same name again was refused.
- **Add-ons:** a milk group (whole, free; oat, 500, with its milk, and the
  Large's own 200 ml) and an extras group (a shot at 750, 18 g of beans),
  offered with every size and with the Large only. The barista's till read
  both groups and the two offers.
- **A Large without its milk** was refused: "Choose Smoke milk for Latte —
  Smoke large".
- **A sale** of a Large with oat milk and two shots and a Regular with whole
  milk came to 10,000, the total the till works out. The lines were 6,500 and
  3,500, costing 2,151 and 817, each add-on with its price and cost. It used
  600 ml of milk and 72 g of beans, and its journal balanced.
- **A bill** printed at 4,000 was paid at 4,000 after the oat milk went up to
  700: the oat milk at 500.
- **The report** gave each size and add-on its sales and cost.
- **Retiring:** the Large was retired with a reason; the last size on sale was
  kept.
- **The books:** all nine checks at zero.

Nothing was kept: 286 stock movements, journals to 1091, 35 audit rows, the
Latte's size still named Latte, and the seven new tables empty.

The security advisor adds only the ten functions above, each checking its
permission. The performance advisor adds only notes that thirteen of the new
tables' links have no index of their own, and that two new indexes are not
used yet.

## After `0042`

Migration `0042` (release Q) lets a sale be paid in parts:

- **At the till**: part in cash and part by card, or two cards, each its part
  of the sale, together the sale exactly. The cash handed over is kept with
  its payment, and the change worked out. Each payment goes to its own
  account; only the cash part goes into the drawer.
- **Voids** take back from the drawer what the sale put in it: its cash.
- **Refunds** of a sale paid two ways give back each way its share of what
  is left, or as the refunder chooses, never more than a way paid; only the
  cash part leaves the drawer.
- **Figures**: the day's cash refunds count each refund's cash part, and the
  drawer counts a sale paid two ways as one order.
- **Reports → Sales by payment method** (`cost.view`).

What it adds:

- on `sales_tender`: the cash handed over (`received`), the change
  (`change_given`) and the order of the payments (`position`), with an index
  by sale;
- `p_tenders` on `record_sale`, `settle_tab` and `refund_sale_lines` (new
  signatures; `p_tender` stays for a till loaded before), and on `post_sale`
  and `refund_lines_internal`;
- one function signed-in users may call: `report_payments` (`cost.view`);
- a trigger that takes a refund's cash from the drawer.

It goes in before the screens: those deployed before it keep working (they
send one tender, as before), and the new ones send the list.

It was applied on 28 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0041` build. The text stored there
is the file byte for byte. It was then compared with the tested build, object
by object, the role permissions and column grants included: identical, but
for the schema `citext` lives in, as before.

It was checked as the owner and the barista, in a transaction that was rolled
back:

- **A split sale:** two lattes (7,000), 6,000 by card and 1,000 in cash with
  5,000 handed over: 4,000 change, 1000 Dr 1,000 and 1010 Dr 6,000, and the
  drawer took 1,000.
- **Refused:** payments short of the total ("The payments come to 3500, not
  the 7000 to pay"), a tender and a list together, and cash handed over short
  of its part.
- **The old way:** a sale sent with one tender, as a till loaded before sends
  it, was one card payment of 3,500.
- **A bill** was paid by two cards, 1,000 and 2,500.
- **A refund** of one latte in proportion gave back 3,000 to the card and 500
  in cash, only the 500 from the drawer; more cash than was paid was refused.
- **A void** of a sale paid 1,000 in cash and 2,500 by card took 1,000 out of
  the drawer.
- **The report** gave cash 1,000 taken, 500 back and 4,000 change; card 13,000
  taken and 3,000 back.
- **The books:** all nine checks at zero.

Nothing was kept: every table's count is as it was (40 sales, 40 payments, 20
drawer events, 286 stock movements, journals to 1091, 35 audit rows).

No drawer is open on live, and the test records leave the till's cash
account (1000) at −320,000, with no count since the old day close of 23
September: the first drawer opened will show that difference until the test
records are cleared.

The security advisor adds only `report_payments`, and lists `record_sale`,
`settle_tab` and `refund_sale_lines` under their new signatures, each checking
its permission. The performance advisor adds nothing, and drops its note that
a sale's payments had no index by sale.

## After `0043`

Migration `0043` (release R) lets the till take US dollars:

- **The rate**: a manager (owner, general manager, branch manager) sets the
  day's rate on Sales → Dollars, saying where it comes from. Every rate is
  kept. Dollars are refused with no rate, or with one older than the café's
  rule (36 hours).
- **A payment in dollars** is whole dollars at the rate the till showed,
  which the database checks against the rate now. They are worth their
  dinars to the nearest 250 (a rule too); the change is in dinars, from the
  drawer. Dollars worth less than the bill pay their part, and the rest is
  paid in dinars or by card.
- **The dollars' own drawer**: the till's dollars and the safe's, beside the
  dinars and never mixed with them. A void gives them back; a refund is in
  dinars.
- **Each close** counts the till's dollars, blind, and takes them all to the
  safe; a difference goes to cash over and short at what they were taken at.
- **Exchanging dollars** for dinars, from the safe or the till into the
  till, the safe or the bank; the difference goes to 6950 Exchange
  differences.
- **Reports → Dollars**, and a tenth check of the books: the dollars held
  against 1001 and 1006.
- **No bill is charged to cash**: the bill form offered the safe first, so a
  bill for a service left as it was would have put cash in the safe that
  nobody moved there. The safe and the dollars' accounts are refused, as the
  till's, the card's and the bank's were.

What it adds:

- the accounts 1001 Cash in the till — USD, 1006 Cash in the safe — USD and
  6950 Exchange differences, for every café;
- the tables `fx_rate`, `fx_cash_event`, `session_dollar_count` and
  `fx_exchange`, each readable only by those who may, and never changed;
- on `sales_tender`: the currency, the dollars (`foreign_amount`) and the
  rate;
- `p_usd_counted` and `p_usd_denominations` on `close_cash_session`,
  `hand_over_session` and `force_close_session` (new signatures);
- four functions signed-in users may call: `set_fx_rate` (`fx.rate`, a new
  permission for the owner and the managers), `fx_status`, `exchange_dollars`
  (managers and accountants) and `report_dollars` (`cost.view`);
- two rules on Settings: `usd_rate_max_age_hours` and `usd_round_to`.

It goes in before the screens: those deployed before it keep working (they
send no dollars, and a close from them is the same request as before), and
the new ones take dollars once a manager sets a rate.

It was applied on 28 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0042` build and that nothing had
been recorded since. The text stored there is the file byte for byte (md5
`72e1ca11b203799a0c733f7e670eeaf9`, 114,883 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included: identical, but for the schema `citext` lives in, as before.

It was checked as the owner and the barista, in a transaction that was rolled
back:

- **Bills:** a bill charged to the safe (1005) or to the till's dollars (1001)
  was refused.
- **The rate:** with none, a sale in dollars was refused ("No dollar rate is
  set"); the barista could not set one; the owner set 1,310.
- **A sale in dollars:** a latte (3,500) paid with $3: 4,000 IQD, 500 change
  from the drawer, the till's dollars +$3 at 4,000. Its journal:
  `1000 Cr 500 | 1001 Dr 4000 | 1200 Cr 817 | 4000 Cr 3500 | 5000 Dr 817`.
- **Refused:** a rate other than the rate now ("The dollar rate is now 1310,
  not the 1300 shown"), $1 for a 3,500 latte, and dollars by card.
- **Dollars and a card:** $1 (1,250) and 5,750 by card for two lattes.
- **A void** gave the $3 back to the till's dollars and took the 500 change
  back into the drawer; **a refund** of one of the two lattes was in dinars
  and by card.
- **The close** of the drawer (opened for the test at what it should hold)
  counted the dinars true and $3 of the $4 the till held. Its journal:
  `1001 Cr 5250 | 1006 Dr 3938 | 6300 Dr 1312`.
- **The exchange:** more than the safe held was refused; its $3 went into the
  bank for 4,188. Its journal: `1006 Cr 3938 | 1020 Dr 4188 | 6950 Cr 250`.
- **The report** gave 2 sales, $4 worth 5,250, 500 change, and the two
  differences.
- **The books:** all ten checks at zero, no record without its journal.

Nothing was kept: every table's count is as it was (40 sales, 40 payments, 20
drawer events, 286 stock movements, journals to 1091, 35 audit rows), but the
three new accounts (29 → 32) and the new permission for three roles (100 →
103); the four new tables are empty.

The security advisor adds `set_fx_rate`, `fx_status`, `exchange_dollars` and
`report_dollars`, and lists the three closes under their new signatures, each
checking its permission. The performance advisor adds notes that ten of the
new tables' links have no index of their own and that one new index is not
used yet.

## After `0044`

Migration `0044` (release S) adds purchase orders, returns to a supplier and
the supplier's credit notes:

- **Purchase orders**: drafted by whoever buys; approved by the owner, the
  general manager or a branch manager (a new permission) whose limit covers
  the total, a rule on Settings (the café 250,000; the owner and the general
  manager any order); sent, printed from the order's own page; closed when
  all has come, or with a reason; cancelled while nothing has come. An
  approved order changed is a draft again.
- **Receiving against an order**: the delivery filled in with what is still
  to come, at the order's prices; more than is still on order asked about
  first, and the confirmation kept on the audit trail.
- **Returns to a supplier**: the stock leaves at what it costs now; before the
  delivery's bill, the return comes off what the bill will clear; after it,
  the supplier owes it back as a credit, set against the bill.
- **The supplier's credit notes** (Vendors → Credit notes): the note for a
  return's credit, a lower price on a billed delivery (the stock of it still
  on the shelf revalued), other (off an account chosen); set against bills. A
  bill is paid by payments and credits; the payables check takes the credits
  off.
- **A supplier's statement between two dates**, to print, and **Reports →
  Purchasing**.

What it adds:

- on `purchase_order` (empty on every database before it, which the
  migration checks): its number, total, the day it is expected, and who
  approved, sent, closed or cancelled it; its status becomes text with five
  values, and the `po_status` type is dropped; on `purchase_order_line` the
  line's number and its quantity in the item's base unit; on
  `goods_receipt_line` the order line it came against;
- the tables `supplier_return`, `supplier_return_line`, `supplier_credit` and
  `supplier_credit_allocation`, each readable only by those who see costs,
  and never changed but for a return's credit taking the supplier's note once;
- `p_purchase_order` on `receive_goods` (a new signature);
- the functions signed-in users may call: `save_po`, `approve_po`, `send_po`,
  `close_po`, `cancel_po`, `purchase_orders`, `purchase_order`,
  `return_to_supplier`, `record_supplier_credit`, `note_supplier_credit`,
  `allocate_credit`, `supplier_statement` and `report_purchasing`, each
  checking its permission;
- the permission `purchase.approve` and the rule `po_approve_up_to`.

It goes in before the screens: those deployed before it keep working (a
delivery from them is the same request as before), and the new ones show the
orders, the returns and the credits.

It was applied on 28 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0043` build and that no purchase
order existed. The text stored there is the file byte for byte (md5
`ec1c556af3c1fe9d942364eff514d4c3`, 138,505 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included: identical, but for the schema `citext` lives in, as before.

It was checked as the owner and the barista, in a transaction that was rolled
back:

- **Refused:** the barista drafting an order; a delivery against a draft.
- **An order:** 1,000 g of coffee beans at 28.73 and 10 bottles of water at
  212.54 (30,855), approved and sent by the owner.
- **Received against it:** 500 g and the water (16,490, partly received); then
  700 g more, asked about first ("Check the quantity: Coffee beans: 1000 g
  ordered, 1200 with this delivery"), confirmed (all received). The order
  closed; a second order was cancelled.
- **A return before the bill:** 100 g, 2,873 off what the delivery's bill
  will clear (`1200 Cr 2873 | 2050 Dr 2873`); the delivery then owed 13,617.
- **A return after the bill:** the second delivery billed at 20,111, then
  200 g went back (`1200 Cr 5747 | 2000 Dr 5746 | 5050 Dr 1`), a credit set
  against the bill; the supplier's note recorded once, a second refused.
- **Credits:** one taken off the till was refused; 300 and 200 off 6900 (the
  second left on the account, then set against the bill) and 150 for a lower
  price (`1200 Cr 147 | 2000 Dr 150 | 5050 Cr 3`): the bill was paid 6,396 of
  20,111 by credits, and cancelling it was refused.
- **The statement** (13,715 owed at the end of the day) and **the report**
  (2 orders, 2 returns, 4 credits); the barista could not read the orders.
- **The books:** all ten checks at zero before and after, no record without
  its journal.

Nothing was kept: every table's count is as it was (9 deliveries, 9 bills,
286 stock movements, journals to 1091, 35 audit rows), but the new permission
for three roles (103 → 106); the four new tables are empty.

The security advisor adds the thirteen functions above and lists
`receive_goods` under its new signature, each checking its permission. The
performance advisor adds notes that twenty of the new tables' links have no
index of their own and that one new index is not used yet; three older notes
are gone, the new indexes covering them.

## After `0045`

Migration `0045` (release T) adds the buying list:

- **What to buy** (Purchasing → Open What to buy): every item bought, for the
  branch, with what is on hand, on order and in draft orders, its use a day
  over the last 28 days and the days a delivery takes, its reorder level (its
  own, or the use until a delivery comes and a day more) and the level it is
  ordered up to (its par level, or a week of use more); how much to order, in
  whole packs, from its usual supplier or its last delivery's, at the price
  agreed or last paid; each line saying why. An item below its reorder level
  is to order; too little history, and not used lately, are said.
- **Draft orders from it**, one for each supplier, expected in the supplier's
  own delivery days; drafted, an item is not suggested again.
- **Who an item is bought from** (**Bought from** on the item's page): the
  pack each supplier sends, a pack's price, and the usual one.
- The running-out and reorder-level alerts for an item bought open What to
  buy.

What it adds:

- the table `item_supplier`, readable only by those who see costs and written
  only through the functions below;
- the functions signed-in users may call: `buying_list` (`cost.view`),
  `set_item_supplier`, `remove_item_supplier` and `purchase_orders_from_list`
  (`purchase.create`, each keyed), each checking its permission;
- `alert_conditions` wrapped (0040's kept as `alert_conditions_0040`, called
  by nobody signed in): the link of running out and below the reorder level,
  for an item bought, is `/purchasing/buying-list`.

It goes in before the screens: those deployed before it keep working, since
nothing they call changes, and the new ones show What to buy.

It was applied on 28 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0044` build. The text stored there
is the file byte for byte (md5 `7e0bc92e7c4019f9f417bbbf235ff9a1`, 29,302
bytes). It was then compared with the tested build, object by object, the role
permissions and column grants included: identical, but for the schema `citext`
lives in, as before.

It was checked as the owner and the barista, in a transaction that was rolled
back:

- **Refused:** the barista reading the list, setting an item's supplier, and
  drafting from the list.
- **The list:** the café's 11 bought items (none made here among them); tea,
  under its own reorder level of 5 with none on hand and no supplier yet, to
  order; the rest enough.
- **A supplier set:** the coffee beans by the kilo at 28,730 from the first
  supplier, as the usual one; with a reorder level of 13,890 g and a par level
  of 17,890 g against 12,890 g on hand, to order: 5 × kg up to the par level,
  from that supplier at that price, the café's day for delivery.
- **Drafted:** one order, 143,650, expected the next day; sent again with the
  same key, the same answer and no second order; drafted, the beans had
  enough (5,000 g in a draft).
- **Removed:** the supplier, once; a second time refused.
- **The books:** no journal, no stock movement; all ten checks at zero before
  and after.

Nothing was kept: every table's count is as it was (286 stock movements,
journals to 1091, 35 audit rows, no purchase order); the new table is empty.

The security advisor adds the four functions above, each checking its
permission. The performance advisor adds a note that the new table's link to
who changed it last has no index of its own, and that one new index is not
used yet.

## After `0046`

Migration `0046` (release U) numbers each batch and gives it a use-by, keeps
what is made batch by batch, and plans the day:

- **A use-by for each batch**: the recipe's shelf life (**What it makes keeps
  for**, in hours or days, on the batch recipe) from when the batch was made,
  or a date given; a manager changes it later with a reason (**Change the
  use-by…**), on the audit trail.
- **In stock by batch** (Production): each batch of what is made here, what
  is left of it and its use-by: past it, due today, due within a day, good.
  What leaves such an item is taken from its batches, the one to be used
  first first and one past its use-by last; what is thrown away as expired,
  or found missing on a count, from what is past its use-by first; a void, a
  refund back on the shelf, a loss taken back and a batch cancelled go back
  to the batches they left.
- **A batch's page** (its number, in the batches list): when it was made and
  by whom, what came out against the recipe, and what became of it: made =
  sold + used + lost ± counts + left, with each movement of the batch.
- **A batch made earlier** (**Made earlier: yesterday or today, recorded
  now**): recorded by a manager with why, not before the last approved count
  of its items; its stock moves when it was made.
- **What to make** (Production, today or tomorrow): what each recipe's output
  sold and was used on the same weekday over the last 4 to 8 weeks, on
  average, less what is on hand and good through the day, in whole batches,
  with the ingredients short.
- **Alerts**: a batch past its use-by with stock left is red; one due within
  a day, orange.
- **Reports → Production**: the batches made in the dates.

What it adds:

- columns: a batch's number, use-by and why it was recorded late; a batch
  recipe's shelf life; a lot's use-by, batch, place and what is left;
- the table `lot_movement`, each stock movement of an item kept batch by
  batch split by batch, readable only by those who see costs, written only
  by a trigger on stock movements, and never changed;
- the functions signed-in users may call: `production_lots`,
  `production_plan` and `batch_reconciliation` (`production.record` or
  `cost.view`), `report_production` (`cost.view`) and `set_batch_use_by`
  (`inventory.adjust.approve`, keyed), each checking its permission; and new
  parameters for `record_production` (when it was made, the use-by, why late)
  and `save_batch_recipe` (the shelf life), each left out as before;
- `void_sale` locks its items first, and `review_loss` names the loss it
  takes back;
- `alert_conditions` wrapped (0045's kept as `alert_conditions_0045`, called
  by nobody signed in): the use-by rule, whose link is `/production#lots`.

It goes in before the screens: those deployed before it keep working, since
what they call takes the same parameters as before, and the new ones show
the batches, their use-by and the plan.

It was applied on 28 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0045` build. The text stored there
is the file byte for byte (md5 `f26ae0b4a88ea34a796efd12692436be`, 66,809
bytes). It was then compared with the tested build, object by object, the role
permissions and column grants included: identical, but for the schema `citext`
lives in, as before.

On applying, it found one item made in batches, the caramel gelato, and began
to keep it batch by batch: its 3,000 g at Main Branch became stock with no
lot (one row), the change on the audit trail. Its three batches were
numbered 1 to 3 in the order they were made; the next is 4.

It was checked as the owner and the barista, in a transaction that was rolled
back:

- **Refused:** the barista changing a use-by, reading Reports → Production,
  and recording a batch made earlier ("A batch made earlier is recorded by a
  manager").
- **Read by the barista:** the batches in stock (none yet); the plan for
  Monday 28 September (the caramel gelato, with two days of history: too
  little to plan by); and batch 1's page, made before `0046`, so with no story
  of its own.
- **A shelf life:** the caramel gelato recipe set to keep 48 hours.
- **A batch:** numbered 4, in lot B4, 1,000 g, used by two days after it was
  made; sent again with the same key, the same batch. The gelato then held
  3,000 g with no lot and 1,000 g in B4, the batches adding up to the stock;
  listed first, with 1,000 g left; on its page, made 1,000, left 1,000.
- **Its use-by** changed to two hours on, with a reason: an orange alert,
  "caramel gelato, batch 4, is to be used by 29 Sep 01:37: 1000 g left".
- **Made earlier:** a tenth of a batch, recorded as made two hours before,
  with why: batch 5, its stock moved when it was made.
- **The books:** no journal; eight stock movements (the two batches); all
  ten checks at zero before and after; on the audit trail, the recipe's
  change, the two batches and the use-by.

Nothing was kept: every table's count is as it was (286 stock movements,
journals to 1091, 3 batches, no lot), but for the audit row of the gelato's
tracking, the batch numbers' counter and the gelato's one row of stock with
no lot.

The security advisor adds the five new functions above and the two whose
parameters changed, each checking its permission. The performance advisor
adds notes that three new links (a lot's place, and a lot movement's business
and place) have no index of their own, and drops two that the new indexes
cover.

## After `0048`

Migrations `0047` and `0048` (release V) give each kind of loss its own
account, record a loss whole, give away at the till, and report what was
lost:

- **The accounts**: waste, spoilage, expired, damaged and melt stay on 5300
  Waste & spoilage; what is lost making a batch or preparing to sell (two new
  kinds, **Production waste** and **Preparation waste**) goes to 5310
  Production and preparation loss; a staff meal to 6110 Staff meals, on the
  house to 6610 Complimentary items, a sample to 6620 Marketing samples. 5310,
  like 5300, takes no bill, expense or supplier's credit.
- **Record a loss** (Inventory): the kind first, saying what it means and
  where it is charged; then an item in any of its units (from the batch named,
  for one kept batch by batch), or a product as its recipe makes it; and why.
  The café's rules decide who approves it, as before; a loss that waits is
  approved or reversed whole.
- **Give away…** (the till): what is in the cart, with its add-ons, as a
  staff meal, on the house or a sample, with why. No revenue and no payment:
  its cost goes to its own account, it takes a turn number and prints the
  bar's ticket, and over the limit a manager approves it on the spot with
  their PIN. It is not an order: the sales, the drawer and the order counts
  are as they were.
- **Reports → Losses**: what was lost in the dates by kind with its account,
  by item, by person and by day, the giveaways, and each loss, what waits and
  what was reversed apart.
- **Alerts**: waste well above its usual counts 5310 with 5300; running out
  counts the new kinds as use; the losses waiting are counted a loss at a
  time.

What they add:

- two kinds of stock movement, `production_waste` and `preparation_waste`
  (`0047`, on its own: a new kind cannot be used in the transaction that adds
  it);
- four accounts in each café's chart: 5310, 6110, 6610 and 6620;
- the tables `stock_loss` and `stock_loss_line`, a loss and what it took,
  readable only by those who see costs, written only by the functions below,
  and never changed;
- the functions signed-in users may call: `record_loss` (`waste.record`,
  keyed), `give_away` (`sale.create`, keyed) and `report_losses`
  (`cost.view`), each checking its permission; `losses_waiting` answers with
  each loss's number, account and batch too; `record_waste` writes its loss
  the same way, answering as before with the loss's number added;
- `review_loss` approves or reverses a loss whole; the records checked
  (`document_problems`) include a loss with no journal and a journal whose
  loss does not exist; bills, expenses and supplier's credits refuse 5310;
- `alert_conditions_0031` and `alert_conditions_0040` (called by nobody
  signed in) count the new kinds and 5310.

They go in before the screens: those deployed before them keep working, since
`record_waste` answers as before and `losses_waiting` gives the same columns
with three more, and the new ones record a loss by kind, give away at the
till and show the report.

They were applied on 28 September 2026 with the Supabase connector (one
`apply_migration` call each, one transaction each), after a read-only check
that the live database still matched the verified `0046` build. The texts
stored there are the files byte for byte (`0047`: md5
`8255787cdf64516ecdaa8680e7a9a0b1`, 750 bytes; `0048`: md5
`cae71a86a2056e955efef99081084a0f`, 120,679 bytes). They were then compared
with the tested build, object by object, the role permissions and column
grants included: identical, but for the schema `citext` lives in, as before.

On applying, the four new accounts were added to the café's chart (36
accounts); no record changed.

They were checked as the owner and the barista, in two transactions that
were rolled back (the live system has no cashier who has signed in; the
barista, who sells too, gave away at the till):

- **The barista's loss:** a millilitre of milk lost in preparation, under the
  limit: Dr 5310 / Cr 1200, 2 IQD, its cost not shown to the barista; sent
  again with the same key, the same loss.
- **Refused:** the barista reading Reports → Losses ("needs cost.view") and
  giving away an empty cart ("The cart is empty").
- **Over the limit** (set to 1 for the check): the barista's dropped americano
  was sent to a manager ("This loss needs a manager's approval: ask one to
  approve it now, or save it to wait for their approval"), then saved to
  wait: one loss waiting, "americano 1 damaged 5300"; the owner reversed it
  whole, its three movements back and its one journal (806 IQD) reversed.
- **A staff meal at the till:** the barista gave an americano away, eaten in:
  turn 1, Dr 6110 / Cr 1200, 806 IQD; sent again with the same key, the same
  giveaway. Waste given away, a delivery channel and no reason were refused;
  over the limit, it asked for a manager. The owner gave one on the house,
  taken away: turn 2, approved as given, Dr 6610 / Cr 1200, 788 IQD (the
  americano's recipe takes a cup lid only when eaten in).
- **The report:** the losses of the day, the reversed one apart, and the
  giveaways by kind (one staff meal, one on the house).
- **`record_waste`**, as the screens before these call it: a loss approved as
  recorded, answering with its movement, its journal and the loss's number.
- **The books:** no order, payment or drawer entry; all ten checks at zero
  before and after; no record without its journal; nothing offered as stock
  the old app did not journal; on the audit trail, the losses, the giveaways,
  the reversal and the rule's changes.

Nothing was kept: every table's count is as it was (286 stock movements,
journals to 1091, no loss), but for the four new accounts.

The security advisor adds the three new functions above (`record_loss`,
`give_away` and `report_losses`), each checking its permission. The
performance advisor adds notes that eight links of the two new tables (a
loss's place, journal, recorder and approver; a line's business, item,
product and batch) have no index of their own.

## After `0049`

Migration `0049` (release W) keeps who works here, their hours and their
pay:

- **Staff** (kept by the owner and the managers; read by the accountant and
  the auditor too): everyone who works here, with a login or without: what
  they do, their branch, when they started and their last day; the PIN each clocks in with (one too easy to guess is refused);
  and the week's schedule, one stretch of hours a person a day. Their pay (by
  the month, the day or the hour, a day's hours, and what overtime is paid
  at) is set by those who run payroll and seen only by the owner, the general
  manager, the accountant and the auditor.
- **Clocking in and out at the till** (🕐): a name and a PIN. Three wrong PINs
  from one login wait 15 minutes; twenty for one person in a day pause their
  clocking for the day, or until a manager sets them a new PIN.
- **The hours** (Staff): day by day, with lateness, leaving early, absence
  and overtime, counted and never deducted by themselves; a manager adds,
  corrects or cancels a record, always with why.
- **Payroll** (the owner, the general manager and the accountant): a month
  drafted from the pay and the hours; additions and deductions, each with
  why; advances taken back; approved once the month is over (Dr 6100
  Salaries, Cr 2100 Salaries payable and 1300 Employee advances, on the
  month's last day); reopened while nothing is paid from it; paid to one
  person or to everyone at once from the till, the safe, the bank or the owner
  (Dr 2100). Advances are given from the same places (Dr 1300), and cancelled
  while none of them is taken back.
- **Reports → Staff**: the hours, person by person; and, for those who see
  payroll, what staff cost against the sales, month by month.
- **The books**: two new checks, the salaries owed against 2100 and the
  advances against 1300; the safe and the drawer count what advances and
  salaries took from them; the close warns when the month's payroll is not
  approved; 1300 and 2100 move only through their records.
- **Alerts**: someone still clocked in after the rule's hours (orange, red
  after a day); last month's payroll not approved, or not all paid, by
  payday.
- **The café's rules** (Settings): overtime paid at 150%, late after 5
  minutes, still clocked in after 16 hours, payday the 1st, each changed
  there.

What it adds:

- two accounts in each café's chart, 1300 Employee advances and 2100
  Salaries payable (6100 Salaries was there);
- four permissions, in 13 role rows: `staff.manage` and `attendance.edit`
  (owner, general manager, branch manager), `payroll.view` (owner, general
  manager, accountant, auditor) and `payroll.run` (owner, general manager,
  accountant);
- the tables `employee`, `shift_schedule`, `attendance`, `clock_attempt`,
  `employee_advance`, `payroll_run`, `payroll_line`, `payroll_approval`,
  `salary_payment` and `salary_payment_line`. The people and their hours are
  readable by whoever looks after staff, their hours or their pay; pay,
  payrolls, advances and salaries paid only by those who see payroll; a
  person's pay and PIN are never read straight from the table, and the PINs
  typed at the till by no one. Each is written only by the functions below;
- the functions signed-in users may call, each checking its permission:
  `save_employee`, `set_employee_left` and `save_schedule` (`staff.manage`,
  keyed); `set_clock_pin` (`staff.manage`, or the person for their own);
  `staff_list`, `staff_schedule`, `attendance_list` and `report_staff`
  (`staff.manage`, `attendance.edit` or `payroll.view`, the pay only with
  `payroll.view`); `clock_board`, `clock_in` and `clock_out` (`sale.create`,
  `staff.manage` or `attendance.edit`, the last two keyed); `add_attendance`,
  `correct_attendance` and `cancel_attendance` (`attendance.edit`, keyed);
  `set_employee_pay`, `record_advance`, `cancel_advance`, `draft_payroll`,
  `adjust_payroll_line`, `approve_payroll`, `reopen_payroll`, `pay_salary`,
  `pay_payroll` and `cancel_salary_payment` (`payroll.run`, keyed); and
  `employee_advances`, `payroll_runs` and `payroll_detail` (`payroll.view`);
- the audit trail's record of pay and payroll, read only by those who see
  payroll;
- `reconciliation_checks` with the two new checks (twelve in all);
  `period_close_checklist` with the warning; `document_problems` with the
  payrolls, advances and salaries paid; the drawer's statement naming whom an
  advance or a salary was paid to; bills and supplier's credits refusing
  1300;
- `alert_conditions` wrapped (0046's kept as `alert_conditions_0046`, called
  by nobody signed in): the two staff alerts, linked to `/staff#attendance`
  and `/payroll`.

It goes in before the screens: those deployed before it keep working, since
nothing they call changed its parameters, and the two new checks come with
their names; the new screens keep the people, the hours and the payroll.

It was applied on 29 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0048` build. The text stored there
is the file byte for byte (md5 `2a3e0d98d0c0a8e93b50126f356de806`, 196,190
bytes). It was then compared with the tested build, object by object, the role
permissions and column grants included: identical, but for the schema `citext`
lives in, as before.

On applying, the two new accounts were added to the café's chart (38
accounts) and the 13 role rows to the permissions; no record changed.

It was checked as the owner, a branch manager, the barista and the accountant,
in one transaction that was rolled back:

- **The branch manager** added someone who works here, starting on 1 August;
  sent again with the same key, the same person. A PIN of 1234 was refused
  ("Choose a PIN that is harder to guess"), another was set; the list showed
  them no pay, and setting it was refused ("needs payroll.run"). They put the
  person on today's schedule, 08:00 to 16:00.
- **The owner** set the pay: 600,000 IQD a month, 8 hours a day; sent again
  with the same key, one change.
- **The barista, at the till:** the person on the board with their shift at
  08:00; a wrong PIN refused ("That PIN is not right"); clocked in; clocking
  in again refused ("… is clocked in already, since 29 Sep 10:50"); clocked
  out. Reading the staff list and the payrolls was refused.
- **The branch manager** added ten hours nobody clocked on 10 August, with
  why. Payroll was refused ("needs payroll.view"); the audit trail showed
  them no record of pay (the owner saw one), and the staff report no cost.
- **The alert:** red, "The payroll for 2026-08 is not approved: salaries
  were due on 01 Sep".
- **An advance:** the owner gave 50,000 IQD from the bank (Dr 1300 / Cr 1020);
  sent again with the same key, the same advance.
- **The accountant's payroll for August:** drafted at 600,000 + 7,500
  overtime (two hours over the day, at 150%) − 50,000 advance = 557,500; a
  25,000 Eid bonus added, with why; approved, journal dated 31 August (Dr
  6100 632,500 / Cr 2100 582,500 / Cr 1300 50,000); paid to everyone from
  the bank, 582,500 (Dr 2100 / Cr 1020), the payroll paid. The advance owed
  came back to 0, and the alert cleared.
- **The report:** the person's day of 600 minutes; August's staff cost of
  632,500.
- **The books:** three journals; all twelve checks at zero before and after;
  no record without its journal; on the audit trail, the person, their PIN,
  the schedule, the pay, the hours added, the advance, and the payroll's
  draft, adjustment, approval and payment.

Nothing was kept: every table's count is as it was (journals to 1091, the
audit trail to 195), but for the two new accounts and the 13 role rows; the
new tables are empty.

The security advisor adds the 27 new functions above, each checking its
permission; three small helpers with no fixed search path, like the 36 before
them; and `clock_attempt`, readable by no one, like `pin_attempt`. The
performance advisor adds notes that 30 links of the new tables have no index
of their own, and that two new indexes are not used yet (their tables are
empty).

## After `0050`

Migration `0050` (release X) keeps who buys from the café, and their points:

- **Customers** (read by the owner, the managers, the accountant and the
  auditor; kept by them and, at the till, by those who sell): a name, a phone
  number kept one way (0770 123 4567, +964 770 123 4567 and the same in Arabic
  digits are one number, and one customer), notes about them, and addresses
  for the café's own deliveries; put away, never deleted. The list, each
  customer's orders and their points.
- **At the till** (👤): a customer found by their number, or added, put on a
  bill or a sale; a delivery by the café's own driver needs the customer and
  their address, which the sale keeps as it was. A delivery platform's sales
  take no customer.
- **Points** (the café's rules on Settings, loyalty on by default): a point
  for every 1,000 IQD a sale comes to once paid; 100 points a reward of 5,000
  IQD off, the bill's only discount, taken whole (Dr 4100, "Loyalty reward").
  A void takes back what the sale earned and gives back what it spent; a
  refund does so for what it gives back. Points by hand (the owner and the
  managers) take a reason, 10,000 at most at a time.
- **Reports → Customers**: the points earned, spent, taken back and given by
  hand, the rewards taken, the points outstanding and their worth, and who
  bought the most.

What it adds:

- three permissions, in 13 role rows: `customer.edit` (owner, general and
  branch managers, cashier, barista), `customer.view` (owner, general and
  branch managers, accountant, auditor) and `loyalty.adjust` (owner, general
  and branch managers);
- four rules, read at their defaults until changed: `loyalty` (on),
  `loyalty_point_per` (1,000), `loyalty_reward_points` (100) and
  `loyalty_reward_value` (5,000);
- the tables `customer`, `customer_address` and `loyalty_ledger` (never
  changed once written, once per sale and once per refund), read only with
  `customer.view` and written only by the functions below; and the customer,
  their address and where a delivery goes on `pos_tab` and `sales_order`;
- the functions signed-in users may call, each checking its permission:
  `save_customer` and `save_customer_address` (`customer.edit`, keyed);
  `find_customer` and `customer_at_till` (`sale.create`, `customer.edit` or
  `customer.view`); `adjust_points` (`loyalty.adjust`, keyed); and
  `customer_list`, `customer_detail` and `report_customers`
  (`customer.view`). `record_sale`, `settle_tab`, `open_tab`, `save_tab` and
  `pos_open_bills` take or give the customer;
- the triggers that take points back on a void and a refund.

It goes in before the screens: those deployed before it keep working, since
every new parameter has a default and a bill saved without a customer is
fingerprinted as before; the new screens find, add and show the customers.

It was applied on 29 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0049` build. The text stored there
is the file byte for byte (md5 `b4ecfa7574f73a44b1449af2a2f80abe`, 86,427
bytes). It was then compared with the tested build, object by object, the role
permissions and column grants included: identical, but for the schema `citext`
lives in, as before.

On applying, the 13 role rows were added to the permissions; no record
changed.

It was checked as the owner, a branch manager, the barista and the accountant,
in one transaction that was rolled back:

- **The barista, at the till:** nobody had the number; the customer added
  (sent again with the same key, the same customer, kept as +964…); the same
  number for someone else refused ("That number is … already"); found by the
  number typed in Arabic digits; an address added. The list of customers and
  points by hand were refused ("needs customer.view", "needs
  loyalty.adjust"), and the table read no rows.
- **A sale by card:** two lattes, 7,000, earned 7 points; sent again with the
  same key, the same sale, earned once. A reward was refused ("Not enough
  points: … has 7, and this takes 100").
- **The branch manager** gave 100 points by hand, with why (sent again with
  the same key, one entry): 107. Taking 100,000 was refused ("10,000 at most
  at a time").
- **A reward:** three lattes, 10,500, less the reward's 5,000: 5,500 paid, 100
  points spent and 5 earned (Dr 1010 5,500 / Dr 4100 5,000 / Cr 4000 10,500,
  and the cost), a loyalty reward given by the barista with no second person.
- **A bill** for the customer, named after them with their points, paid by
  card: 3 points. **A delivery by the café's own driver** was refused without
  the customer and without their address, and recorded with them, the sale
  keeping "Smoke Street 1 (smoke: the blue door)". A Talabat sale with a
  customer was refused.
- **The owner:** a reward with another discount refused ("A reward is the
  bill's discount"); the first sale voided (its 7 points taken back); one of
  the three lattes given back, 1,833: the 3,667 kept earns 3, so 2 were taken
  back, and 33 of the 100 spent given back: 42 points. Changing a row of
  points was refused ("append-only").
- **The accountant** read the list (42 points, 3 orders, 10,167 spent, the
  void left out and the refund taken off), the customer's orders, and the
  report (18 earned, 100 spent, 9 taken back, 33 given back, 100 by hand, one
  reward of 5,000; 42 outstanding, worth 2,100); adding a customer was refused
  ("needs customer.edit").
- **Put away** by the branch manager, the customer was refused on a sale.
- **The books:** six journals; all twelve checks at zero before and after;
  no record without its journal; on the audit trail, the customer, the
  address, the points by hand, the discount, the void and the refund.

Nothing was kept: every table's count is as it was (journals to 1091, the
audit trail to 195), but for the 13 role rows; the new tables are empty.

The security advisor adds the 8 new functions above, each checking its
permission, and names `record_sale`, `settle_tab`, `open_tab` and `save_tab`
again with their new parameters. The performance advisor adds notes that 8
links of the new tables and columns have no index of their own.

## After `0051`

Migration `0051` (release Y) adds three reports, for whoever sees costs (the
owner, the general and branch managers, purchasing, the accountant and the
auditor: `cost.view`). They read and write nothing:

- **Reports → Sales analysis**: the sales of the dates (a year at most) by
  the hour, the day of the week, the date, the product, its category, its
  size, an add-on, who took the money, the payment, the channel or the
  branch, and then, if wanted, by a second of these; narrowed to a channel, a
  branch, a category or a person. Each sale counts as it was paid, and what
  its refunds gave back since is taken off it, so every way adds up to the
  same sales, with the margin and the margin kept. A payment pays for a whole
  sale, so the payments go with the hour, the day, the person, the channel
  and the branch, not with a product. Voided sales are left out and counted
  apart, with the bills cancelled. At most 2,000 rows, with the totals of
  all; as CSV.
- **Reports → Stock value on a day**: every item's stock and value when the
  day ended, from the stock ledger, beside what 1200 Inventory held then (the
  books check's two sides); as CSV.
- **Reports → Purchasing**: what came in by supplier and by item, as the
  deliveries' corrections left them, their landed costs shared in; what went
  back to the suppliers, the credits for price and the bills; as CSV.

What it adds:

- no table, rule or permission;
- the functions signed-in users may call, each checking `cost.view`:
  `report_sales_analysis`, `inventory_valuation` and `report_purchases`; and
  three helpers nobody may call from outside (`sales_dim_names`,
  `sales_dim_key` and `sales_analysis_row`).

It goes in before the screens: those deployed before it call none of it.

It was applied on 29 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0050` build. The text stored there
is the file byte for byte (md5 `be2f3c3be3bd9a73bd70f3afa67733ee`, 33,830
bytes). It was then compared with the tested build, object by object, the role
permissions and column grants included: identical, but for the schema `citext`
lives in, as before.

On applying, no record changed.

It was checked on the live records as the owner, the accountant and the
barista, in one transaction that was rolled back:

- **The dates:** every sale so far, 24 to 29 September. The tables hold 38
  sales, 292,000 net, of which refunds gave back 4,500; and 2 voided.
- **Every way:** by the hour (6 rows), the day of the week (3), the date (3),
  the product (7), the category (3), the size (7), the person (2), the
  channel (3) and the branch (1), the analysis came to 292,000 over the 38
  sales, its rows adding up to it, with the 4,500 given back.
- **By payment, then by the person:** 4 rows, 292,000 paid, 4,500 given back,
  287,500 kept. By add-on: none sold yet. By product, then by channel: 19
  rows, 292,000. Left out: the 2 voided sales (16,000) and 3 bills cancelled.
  To narrow it to: 2 people, 5 categories, 1 branch. The payments by product
  were refused in words ("A payment pays for a whole sale: …").
- **The stock's value today:** 691,014 over 11 items, and 691,014 in 1200: no
  difference, as the books check says.
- **What was bought:** 9 deliveries from 5 suppliers, 5 items, 315,750
  received, nothing sent back; the tables hold the same 9 deliveries.
- **The accountant** saw the same 292,000; **the barista** was refused the
  analysis and the stock's value ("needs cost.view").
- **Nothing was written:** no line on the audit trail, no journal.

Nothing was kept: every table's count is as it was (journals to 1091, the
audit trail to 195).

The security advisor adds the three reports above, each checking
`cost.view`. The performance advisor's notes are unchanged.

## After `0052`

Migration `0052` (release Z) adds the two statements, for whoever sees profit
(the owner, the general and branch managers, the accountant and the auditor:
`profit.view`). They read and write nothing:

- **Reports → Balance sheet and cash flow**: the balance sheet at the end of
  the day before the dates and at their end, side by side (the cash in the
  till, the safe and the bank; the rest of what the café owns now; its
  equipment; what it owes; and the owner's, with the profit not yet closed
  into Retained earnings), and **It balances** when it does. Then the cash
  flow of the dates, by the direct method: the cash at the start; what came
  from sales; what was paid for stock and to suppliers, to staff and for the
  running costs; the drawer counted over or short; equipment; the owner's
  money in and out; dollars changed at another rate; and the cash at the end,
  checked against the balance sheet's. Each account opens its journals; each
  statement downloads as CSV.

What it adds:

- no table, rule or permission;
- the functions signed-in users may call, each checking `profit.view`:
  `report_balance_sheet` and `report_cash_flow`; and two helpers nobody may
  call from outside (`cash_flow_line` and `cash_flow_section`).

It goes in before the screens: those deployed before it call none of it.

It was applied on 29 September 2026 with the Supabase connector (one
`apply_migration` call, one transaction), after a read-only check that the
live database still matched the verified `0051` build. The text stored there
is the file byte for byte (md5 `3ba85f5ea6ef10bb7be8ad59ae4cc96a`, 14,310
bytes). It was then compared with the tested build, object by object, the role
permissions and column grants included: identical, but for the schema `citext`
lives in, as before.

On applying, no record changed.

It was checked on the live records as the owner, the accountant and the
barista, in one transaction that was rolled back:

- **The balance sheet today**, against the ledger read directly: 2,310,514 of
  assets (1,566,000 of cash: the bank's 1,886,000 and the till's −320,000;
  card takings not yet in the bank, 19,000; what the platforms owe, 34,500;
  the stock, 691,014) = 7,250 owed (2,500 of bills and 4,750 of goods not
  yet billed) + the owner's 2,726,000 − the 422,736 lost so far this year:
  the same figures, difference nought, and the loss is the P&L's to the dinar.
  The day before the first journal: nothing.
- **The till at −320,000** is the test records': 475,000 of expenses and
  167,500 of bills were paid from the till before the drawer's checks
  existed, against 239,500 of cash sales. It goes with the test records.
- **The cash flow** of every day so far, 24 to 29 September: from nothing to
  1,566,000, the balance sheet's cash: 206,500 from sales (248,000 in and
  41,500 out, over 37 journals), 290,000 paid to suppliers, 600,000 of
  running costs, the drawer 500 short, and 2,250,000 of the owner's money in;
  difference nought. Today, no cash moved.
- **Refused:** the balance sheet for tomorrow ("Choose today or a day before
  it").
- **The accountant** read both (difference nought); **the barista** was
  refused both ("needs profit.view").
- **Nothing was written:** no line on the audit trail, no journal.

Nothing was kept: every table's count is as it was (journals to 1091, the
audit trail to 195).

The security advisor adds the two statements, each checking `profit.view`.
The performance advisor's notes are unchanged.

## After `0053`

Migration `0053` (release AA) keeps the papers with the records. A photo or a
PDF of a delivery note, a supplier's bill or credit note, a return slip or the
receipt for an expense is kept with its delivery, return, bill, credit note
or expense:

- **📎** by a record's number opens the record's page. It is on Purchasing
  (deliveries and returns), Vendors (bills, credit notes, and each supplier's
  statement) and Expenses.
- The page lists the documents kept with the record, and those taken off with
  why.
- Whoever may record that kind of record also gets **Take a photo** and
  **Choose a picture or a PDF** there.

What it adds:

- **A private Storage bucket, `documents`,** for pictures (JPEG, PNG, WebP)
  and PDFs, 10 MB at most. Two rules on `storage.objects` guard it:
  - a file is put under `<business>/<kind>/<record>/` only by someone of the
    café who may keep that kind of record;
  - a file is read only by someone of the café who may see it.
- **The table `document_attachment`,** which says which file goes with which
  record. A document is taken off with a reason, never changed or deleted.
  Row-level security lets whoever may see it read it.
- **The functions signed-in users may call**, each checking its permission:
  - `attach_document` and `detach_document`, keyed and on the audit trail;
  - `documents_for`, `document_counts` and `document_record`;
  - the three the rules call: `document_permissions`, `document_may_attach`
    and `document_may_see`.
- **Four helpers** nobody may call from outside.

It goes in before the screens: those deployed before it call none of it.

A file goes from the browser straight to Storage, through a link the app's
server makes for the person, so the server never carries the file.

It was applied on 29 September 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database still matched the verified `0052` build.

The text stored there is the file byte for byte (md5
`997da0ace9778799169c2f81c5f6243a`, 21,485 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. It is identical, but for the schema `citext` lives in, as before.
The bucket and its two rules are the tested build's, to the letter.

On applying, no record changed.

It was checked on the live records as the owner, the accountant and the
barista, in one transaction that was rolled back. A file's row was put in the
bucket as Storage writes it; no file reached Storage.

- **The owner** attached a delivery note to delivery 9. It was listed, counted
  and shown on the delivery's page; sent twice with one key, it was attached
  once.
  - Refused in words: the same file again ("That file is attached already")
    and a file never uploaded ("Upload the file first").
  - A file in another café's folder was refused by row-level security.
  - Taking it off without a reason was refused ("Say why the document is taken
    off"). With one, it left the list and was kept among those taken off, with
    why.
- **The accountant** attached a PDF to bill SGC-2026-0007 and saw the
  delivery's note. Row-level security let them put no file under a delivery.
- **The barista** could put nothing in the bucket and saw no file and no
  document. Asking for the list was refused ("needs purchase.receive or
  cost.view").
- **The audit trail** named each by its record: `document.attach` on delivery
  9 and on bill SGC-2026-0007, and `document.detach` on delivery 9 with its
  reason.

Nothing was kept:

- every table's count is as it was (journals to 1091, the audit trail to 195);
- the bucket holds no file, and the new table no row.

The security advisor adds the five functions a signed-in person calls, each
checking its permission. The performance advisor adds two notes: who attached
a document and who took it off are not indexed, like the other tables'
who-columns. The table is small.

## After `0054`

Migration `0054` (release AB, its first part) sends stock between the café's
places: the branch sends the kitchen what it makes with, and the kitchen sends
the branch what it made.

- **Sent:** the stock leaves the place it is sent from at its cost there, the
  earliest use-by first, into **1210 Stock in transit**.
- **Received:** what arrived comes into the other place, each batch kept as
  that batch there with its use-by. What did not arrive goes to **5300 Waste &
  spoilage**.
- **Cancelled** while on its way: it goes back where it came from, to the
  batches it left.

What it adds:

- **1210 Stock in transit** in every café's chart. Like 1200, it takes no
  journal by hand, and only a transfer's journals may touch it.
- **The permission `stock.transfer`** for the owner, the general manager, the
  branch manager and purchasing. Whoever sees costs may see the transfers.
- **The tables `stock_transfer` and `stock_transfer_line`,** numbered from 1.
  What was sent never changes, and a transfer is never deleted; it is received
  or cancelled once. Row-level security lets whoever may see them read them.
- **The functions signed-in users may call**, each checking its permission:
  `send_stock_transfer`, `receive_stock_transfer` and `cancel_stock_transfer`,
  keyed and on the audit trail; `stock_transfers` and `stock_places` to read.
- **A batch kept at each place it is at:** the same batch, with the same
  use-by, at the kitchen and at the branch. The batch's page adds up all of
  them, and says what is on its way.
- **`create_item`** takes the place an item's opening stock is at. Named no
  place, it is the first branch, as before, so the screens deployed before it
  still call it as they did.
- **A new check on "Do the books tie?"**, and in the month's close: what is on
  its way against 1210.

It was applied on 29 September 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database still matched the verified `0053` build.

The text stored there is the file byte for byte (md5
`8a79cb2514afb4794795c9e3de1597f3`, 90,128 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. It is identical, but for the schema `citext` lives in, as before.

On applying, two things changed and nothing else:

- the chart gained 1210 (38 accounts to 39);
- the four roles gained `stock.transfer` (132 permissions to 136).

The café kept no batch lots yet, so changing their keys touched no row.

It was checked on the live records as the owner, the accountant and the
barista, in one transaction that was rolled back.

- **The owner** sent half the branch's coffee beans (6,445 g) and half its
  caramel gelato to the Central Kitchen: transfer 1, 210,862 IQD at its cost
  at the branch. Sent twice with one key, it was sent once.
  - 1210 then held 210,862, and the new check agreed with it.
  - A journal by hand on 1210 was refused ("Account 1210 has a subledger and
    cannot take a manual journal").
- **The barista** saw no transfer, and receiving it was refused ("needs
  stock.transfer").
- **The accountant** read it, and sending was refused ("needs
  stock.transfer").
- **The owner received it** with half the coffee arrived: 118,263 came into
  the kitchen and 92,599 went to 5300, and all 210,862 left 1210. Received
  again, it was refused ("Transfer 1 was received already").
- **Transfer 2** was sent and cancelled with why. The coffee went back to the
  branch, which held its 6,445 g again, at the same value.
- **An item added at the kitchen** opened there.
- **The books:** each of the thirteen checks was at nothing before and after,
  with no document out of step. The month's close named the new check, "Stock
  on its way agrees with Stock in transit (1210)", and it passed.
- **The audit trail** named each transfer by its number: sent, received with
  what was lost, sent, and cancelled with why.

Nothing was kept:

- every table's count is as it was (journals to 1091, the audit trail to 195);
- the new tables hold no row.

The security advisor adds the five functions a signed-in person calls, each
checking its permission. `create_item` is listed again, with the place added.
The performance advisor adds eight notes, for columns not indexed: a
transfer's two places and who sent, received or cancelled it; a line's café,
item and movement. The other tables' who-columns are the same. The tables are
small.

## After `0055`

Migration `0055` (release AB, its second part) puts a till at each branch and
says who works where.

- **The till sells at its device's branch:** at that branch's prices, from
  its own turn numbers (1 each day), with its drawer, tables and open bills.
  Only a branch sells: a sale, a bill, a table or a cash session anywhere
  else is refused.
- **Who works where:** everywhere, or one of the café's places, all of a
  person's roles at it. Nothing is recorded at a place by someone who works at
  another: a trigger on every table that records something at a place refuses
  it, whichever function it comes through.
- **A branch's own price**, set on the product, before the café's there.
- **Paid from the till:** an expense, a supplier's bill or an advance comes out
  of the drawer at the device's branch.
- **What a place sends** is its demand in the day's plan and its use in the
  buying list; what is on its way to a place is coming.

What it adds:

- **Two triggers on `user_role`:** a person's roles at one place, and the owner
  and the general manager everywhere.
- **`works_here`** on 24 tables and **`sold_at_a_branch`** on four.
- **The functions signed-in users may call**, each checking its permission:
  - `set_member_place` and `menu_branch_prices`, new;
  - `invite_member`, `set_price`, `record_expense`, `pay_bill`,
    `record_advance`, `pos_catalogue`, `pos_addons`, `pos_open_bills`,
    `list_members` and `menu_scheduled`, made anew with a place. With none
    named they are as before, so the screens deployed before it call them as
    they did.
- **Copies with changes:** `post_sale` and `write_loss` (the branch's turn
  number), `production_plan` and `buying_list` (what a place sends),
  `my_profile`, `set_member_roles` and the price audit.
- **Helpers nobody calls:** the triggers, `member_place`,
  `current_work_place`, `assert_works_at`, `take_turn_no`, `sent_away` and the
  `__run` functions.

It goes in before the screens: those deployed before it call nothing it takes
away.

It was applied on 29 September 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database still matched the verified `0054` build.

The text stored there is the file byte for byte (md5
`828b483fb8f696fa3a98a3ecf009ed74`, 91,327 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. It is identical, but for the schema `citext` lives in, as before.

On applying, one thing changed and nothing else: the café's turn numbers of
26 September, at 15, carried over to Main Branch's, so no number of a day is
given twice. Everyone works everywhere, as before.

It was checked on the live records as the owner and the barista, in one
transaction that was rolled back.

- **Where each works:** all seven people work everywhere.
- **The owner sold an espresso** at Main Branch by card: number 1 of the day
  there, 2,000 IQD.
- **The Central Kitchen sells nothing:** a sale and a bill there were refused
  ("Central Kitchen does not sell: the till is at a branch").
- **The barista, put at the Central Kitchen,** had it on their profile, and a
  sale at Main Branch was refused ("You work at Central Kitchen, not at Main
  Branch"). They were put back everywhere, and the audit trail has both moves.
- **The owner** was not put at a place ("The owner and the general manager
  work everywhere").
- **Main Branch's own price** for an espresso, 2,250 from the day, was on the
  till's menu there and on the product card, and the audit trail named the
  branch.
- **An expense** the owner paid, named the kitchen's, was the kitchen's.
- **Read at their places:** Main Branch's two open bills, its buying list with
  what is on its way to it (nothing yet), and the kitchen's day's plan.
- **The books:** each of the thirteen checks was at nothing before and after,
  with no document out of step.

Nothing was kept: every table's count is as it was after applying (journals to
1091, the audit trail to 195).

The security advisor adds the two new functions a signed-in person calls,
`set_member_place` and `menu_branch_prices`, each checking its permission, and
lists the eight made anew with a place again. It notes that `sent_away` names
no search path, like 39 helpers before it; it is called only inside functions
that name theirs. The performance advisor's notes are unchanged.

## After `0056`

Migration `0056` (release AB, its third part) reads the books by place.

- **Each line of the profit and loss is at the place of its record:** a sale,
  its void and its refund at the branch that sold it; a delivery's price
  difference where it came in; a loss or a count where the stock was; a
  drawer's difference at its branch; an expense where it was recorded. What
  did not arrive of a transfer is the loss of the place that sent it.
- **What spans places is shared out:** a platform's payout by the branch of
  each order it paid, a payroll by where each person it paid works.
- **Shared:** what belongs to no one place, such as the bank's card fees and
  journals by hand.
- **Read by place:** the profit and loss for the café, for one place, or each
  side by side. Someone who works at one place reads theirs.
- **A year-end close reversed by hand** is left out of the profit and loss with
  the close; before, it counted the year again.

Nothing is written to the journals: each line's place is read from its
record, which never moves once posted.

What it adds:

- **`payroll_approval.gross_by_place`:** each place's share of an approved
  payroll's gross, filled as it is approved.
- **The functions signed-in users may call**, each checking `profit.view`:
  `report_profit_and_loss_by_place`, new; `report_profit_and_loss`, made anew
  with a place. With none named it is the café's, as before, so the screens
  deployed before it call it as they did.
- **Copies with changes:** the dashboard, the daily brief and the P&L's
  journal lines leave out a reversed year-end close too.
- **Helpers nobody calls:** `pnl_by_place`, `report_place`, `journal_origin`,
  `year_end_entry`, `payroll_gross_by_place` and the trigger.

It goes in before the screens: those deployed before it call nothing it takes
away.

It was applied on 29 September 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database still matched the verified `0055` build.

The text stored there is the file byte for byte (md5
`e2a04b698eb3a4573e2bc27c2fb9dafa`, 25,775 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. It is identical, but for the schema `citext` lives in, as before.

On applying, nothing recorded changed: no payroll had been approved, so none
had a share to fill, and every table's count is as it was.

It was checked on the live records as the owner, the branch manager and the
barista, in one transaction that was rolled back.

- **The month and the year:** each place's profit and loss adds up to the
  café's, account by account. This month Main Branch has the sales (356,500
  IQD), their refunds and discounts, their cost, the platform commission paid
  from its till, its losses and its drawers' difference. Shared: three
  expenses recorded before an expense had a place, and two journals by hand.
- **Main Branch's own profit and loss** is its column.
- **The branch manager, put at the Central Kitchen,** read the kitchen's
  (nothing yet) and was refused Main Branch's ("You work at Central Kitchen,
  not at Main Branch"). They were put back everywhere, and the audit trail has
  both moves.
- **The barista** was refused ("needs profit.view").
- **A year-end close**, posted and reversed by hand, left the year's profit
  and loss and the dashboard as they were.
- **The books:** each of the thirteen checks was at nothing before and after,
  with no document out of step.

Nothing was kept: every table's count is as it was after applying (journals to
1093, the audit trail to 245).

The security advisor lists the two reports a signed-in person calls,
`report_profit_and_loss` made anew with a place and
`report_profit_and_loss_by_place`, each checking `profit.view`, in place of
the old one. The performance advisor's notes are unchanged.

## After `0057`

Migration `0057` (release AB, its fourth part) reads every other report by
place.

- **Each report that reads what was recorded at a place** is read for the café
  (no place named, as before) or for one of its places:
  - the day's sales, the payments, the sales costed at nothing, the losses,
    the sizes and add-ons, and the exceptions, by the sale's, the loss's or
    the bill's place;
  - what was bought, purchasing and production, by the delivery's, the
    order's, the return's or the batch's place. A supplier's credit goes by
    its delivery's, its return's or its bill's place;
  - the dollars: the sales, exchanges, counts and tills at the place. The
    rates and the safe stay the café's;
  - the staff: the people who work at the place, and its share of each
    payroll against its sales;
  - the customers: the points and sales on the place's sales. The café's
    customers, and the points they hold, stay the café's.
- **Someone who works at one place** reads their place's, whichever they ask
  for: the reports, the sales analysis, the stock's value, the usage against
  the recipes and the dashboard.

What it adds:

- **The functions signed-in users may call**, each checking its permission:
  the twelve reports above, made anew with a place. With none named they are
  the café's, as before, so the screens deployed before it call them as they
  did. `report_sales_analysis`, `inventory_valuation` and
  `report_usage_variance` apply the one-place rule to the place they already
  took, and `dashboard_summary` gives someone at one place that place's day.
- **Helpers nobody calls:** `supplier_credit_place`, `customer_sales` (now
  at a place), and the three reports kept under their release's name
  (`report_sales_analysis_0051`, `inventory_valuation_0051`,
  `report_usage_variance_0039`).

It goes in before the screens: those deployed before it call nothing it takes
away.

It was applied on 29 September 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database still matched the verified `0056` build, and each report
the café reads was fingerprinted as it returned the month so far.

The text stored there is the file byte for byte (md5
`72a37bbec3425350714b634fd8f1a52a`, 60,984 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. It is identical, but for the schema `citext` lives in, as before.
Nothing recorded changed.

It was checked on the live records as the owner, the branch manager and the
barista, in one transaction that was rolled back, with nothing recorded in
between (the records' counts and the last journal and audit numbers were as
before it).

- **The café's reports as before:** all sixteen the café reads (the day's
  sales, the payments, the sales costed at nothing, the losses, the sizes and
  add-ons, the exceptions, what was bought, the dollars, purchasing,
  production, the staff, the customers, the sales analysis, the stock's
  value, the usage against the recipes and the dashboard) returned exactly
  what they returned before `0057`.
- **The places add up:** the month's sales at Main Branch are the café's
  (374,750 IQD in 42 sales) and the Central Kitchen's nothing; so are the
  losses (2), the deliveries (9), the batches (3) and the stock's value
  (666,317 IQD).
- **The branch manager, put at the Central Kitchen,** read the kitchen's day,
  losses and stock, and their dashboard was the kitchen's; Main Branch's
  reports and sales analysis were refused ("You work at Central Kitchen, not
  at Main Branch"). They were put back everywhere, and the audit trail has
  both moves.
- **The barista** was refused ("needs cost.view").
- **The books:** each of the thirteen checks was at nothing before and after,
  with no document out of step.

Nothing was kept: every table's count is as it was after applying (journals to
1100, the audit trail to 252).

The security advisor lists the twelve reports made anew with a place in place
of the old ones, each checking its permission; the helpers and the reports
kept under their release's name are not callable. The performance advisor
adds nothing, and two indexes it called unused are used now.

## After `0058`

Migration `0058` (the August audit's M-06) puts the chart of accounts on a
screen.

- **On Chart of Accounts,** the owner, a general manager or the accountant
  adds an account for an income (4000–4999) or a cost (5000–6999), with its
  name in English and, if they like, in Arabic and Kurdish; renames one the
  café added; and takes one out of use or brings it back, with why. An asset,
  a debt or the owner's money is still added by a migration: the balance
  sheet and the cash flow place an account by its code.
- **The accounts the system posts to** are neither renamed nor taken out of
  use.
- **An account out of use** takes no new posting, and the forms no longer
  offer it; what was posted to it stays in every report. It is not taken out
  of use while a draft journal has a line on it.

What it adds:

- **The functions signed-in users may call**, each checking
  `accounting.post`: `create_account`, `rename_account` and
  `set_account_in_use`. Each is done once when sent again with its key, and
  is on the audit trail (`account.create`, `account.rename`,
  `account.in_use`).
- **Helpers nobody calls:** `account_name_ok`, `account_names_save`,
  `account_to_change`, and the three `__run` bodies.
- No table. Nothing recorded changes until someone adds an account.

It goes in before the screens: those deployed before it call nothing it adds.

It was applied on 30 September 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database still matched the verified `0057` build, object by object,
and that its 39 accounts were all the system's, with none of the café's own
words yet.

The text stored there is the file byte for byte (md5
`2215604c3441bce5d35a53f69fcecb64`, 14,628 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. It is identical, but for the schema `citext` lives in, as before.
Nothing recorded changed.

It was checked on the live records as the owner, the branch manager and the
barista, in one transaction that was rolled back, with nothing recorded in
between (the records' counts and the last journal and audit numbers were as
before it).

- **Added:** 6010 Repairs, a cost on the debit side, in use and the café's
  own, its names in Arabic and Kurdish kept as the café's words; sent again
  with its key, it was answered from the first. An asset ("an income or a
  cost"), a code taken ("Account 6000 is Rent"), a name taken ("Rent is
  account 6000 already") and 7000 were refused.
- **Posted to:** an expense of 1,000 IQD from the bank (6010 debited, 1020
  credited), in the profit and loss as a running cost.
- **Renamed** Repairs and upkeep, with its new Arabic; its Kurdish, not given
  anew, was kept. 6000 Rent and 1000 Cash in the till were refused ("one the
  system posts to: it is kept as it is").
- **Out of use:** refused while a draft journal had a line on it; then out of
  use, an expense on it refused and the 1,000 still in the profit and loss;
  then brought back.
- **The branch manager and the barista** were refused ("needs
  accounting.post").
- **The trail:** each change under the account's code, with why it was taken
  out of use and brought back.
- **The books:** each of the thirteen checks was at nothing before and after,
  with no document out of step.

Nothing was kept: every table's count is as it was after applying (journals to
1100, the audit trail to 252).

The security advisor lists the three functions added, each checking
`accounting.post`; the helpers and the bodies are not callable. The
performance advisor is unchanged.

## After `0059`

Migration `0059` reconciles the bank against its statement: 1020 Bank, as
the drawers and the safe are already counted against the books.

- **On Chart of Accounts → The bank against its statement,** the owner, a
  general manager or the accountant keeps a statement: its last day, the
  balance the bank's statement shows, and a tick on each of the books' bank
  lines it shows. It is kept only when the lines ticked take the bank from
  the last statement's balance (nothing, for the first) to the bank's. A
  line not on it yet stays open for the next. The latest is undone with why,
  its lines open again. Anyone who sees costs reads it.
- **An alert** when a bank line is more than 35 days old and on no
  statement, and **a warning** on the month's closing checklist (it does not
  stop the lock) when a line to the month's last day is on none.

What it adds:

- **Two tables:** `bank_statement` (never deleted nor changed; the latest
  undone once) and `bank_statement_line` (each bank line on one statement at
  most). Both are read by anyone who sees costs, and written only by the
  functions.
- **The functions signed-in users may call:** `bank_book` (`cost.view`),
  `save_bank_statement` and `undo_bank_statement` (`accounting.post`), each
  done once when sent again with its key, and on the audit trail
  (`bank.reconcile`, `bank.unreconcile`).
- **The alert rules and the closing checklist** are 0049's and 0054's, kept
  as `alert_conditions_0049` and `period_close_checklist_0054`, with the new
  rule and the new warning after them.
- **Helpers nobody calls:** `bank_lines`, the two `__run` bodies and the two
  triggers.
- **Clearing the test records** (`reset-test-data.sql`) now clears the
  statements with the journals they tick.

It goes in before the screens: those deployed before it read the closing
checklist and the alerts as before, with one more warning row.

It was applied on 30 September 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database still matched the verified `0058` build, object by object,
but for one thing added on a screen that morning: a delivery platform, whose
short name (`lezzoo`) joins the channels (`sales_channel`), as a platform's
has since `0031`.

The text stored there is the file byte for byte (md5
`cd2901cb66ae2fe8b8f4353eca9aebf2`, 20,656 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. It is identical, but for the schema `citext` lives in, as before,
and the new channel: the tested build with it added gives the live
fingerprint exactly. Nothing recorded changed.

It was checked on the live records as the owner, the branch manager and the
barista, in one transaction that was rolled back:

- **The bank book:** 1,886,000 IQD in the books' bank, no statement yet, and
  four lines open, the first from 24 September.
- **Refused:** a statement 1 IQD off ("The lines ticked take the bank to
  1886000, and the statement says 1886001: 1 apart").
- **Kept:** statement 1 to 29 September with the four lines: 2,008,500 in and
  122,500 out, from nothing to 1,886,000. Sent again with its key, it was
  answered from the first.
- **The closing checklist:** its bank row warned of the four lines before
  ("4 bank line(s) to 2026-09-30, the first from 2026-09-24, are on no bank
  statement"), without stopping the lock, and was clear after.
- **Refused next:** a line already on statement 1, and a statement ending
  before it ("Statement 1 ends on 2026-09-29: the next one ends after it").
- **The branch manager** read it and could not undo it ("needs
  accounting.post"); **the barista** could not read it ("needs cost.view").
- **Undone** with why: its four lines open again, and both steps on the trail
  (`bank.reconcile`, then `bank.unreconcile` with why).
- **No alert:** no bank line is more than 35 days old.
- **The books:** each of the thirteen checks was at nothing before and after,
  with no document out of step.

Nothing was kept: every table's count is as it was before the check (journals
to 1100, the audit trail to 280), and no statement, key or trail line of the
bank's is left.

The security advisor lists the three functions added, each checking
`cost.view` or `accounting.post`; the helpers and the bodies are not
callable. The performance advisor adds three notices of a kind it already
lists (a foreign key without an index of its own: who kept a statement, who
undid it, and a statement line's business), on tables of a statement a month.

## After `0060`

Migration `0060` (the September audit's P2-14) spreads a cost paid ahead over
the months it covers: next month's rent, a quarter's or a year's insurance
was an expense of the month it was paid in, that month's profit too low and
the months it paid for too high.

- **On Expenses,** whoever records expenses ticks "Paid ahead for months to
  months", and chooses the first month it covers (this month or one of the
  twelve after) and how many months (1 to 36; one only if it is still to
  come, like next month's rent). The form shows each month's
  share before it is posted. It is paid into 1400 Prepaid expenses, out of
  the drawer or the safe as an expense is, and the first month's share is
  posted at once if that month has come.
- **Prepaid Expenses,** on the same screen: each one, the shares posted and
  what is still ahead. "Release what is due" posts every share whose month
  has come, each an expense of its month on the Expense Register. The owner,
  a general manager or the accountant cancels one entered in error, with why:
  its payment and every share posted are reversed that day, and cash paid out
  of the drawer goes back in it.
- **An alert** when a share whose month has come is not posted, and **a check
  on the month's close** that stops the lock until it is.
- **The books tied:** a fourteenth check, 1400 against what the prepaid
  expenses still hold.

What it adds:

- **Account 1400 Prepaid expenses** in every café's chart. Only a prepaid
  expense moves it; a journal by hand does not.
- **Two tables:** `prepaid_expense` (never deleted nor changed; cancelled
  once) and `prepaid_release` (a month's share posted, never changed). Both
  are read by anyone who sees costs, and written only by the functions.
- **The functions signed-in users may call:** `prepaid_expenses`
  (`cost.view`), `record_prepaid_expense` (`expense.record`),
  `release_prepaid` (`expense.record` or `accounting.post`) and
  `cancel_prepaid_expense` (`accounting.post`), each done once when sent again
  with its key, and on the audit trail (`prepaid.record`, `prepaid.release`,
  `prepaid.cancel`).
- **The alert rules, the closing checklist and the books' checks** are 0059's
  and 0054's, kept as `alert_conditions_0059`, `period_close_checklist_0059`
  and `reconciliation_checks_0054`, with the new rule, check and tie after
  them.
- **Helpers nobody calls:** `prepaid_shares`, `prepaid_due`, the three
  `__run` bodies and the three triggers.
- **Clearing the test records** (`reset-test-data.sql`) now clears the
  prepaid expenses with their shares.

It goes in before the screens: those deployed before it read the closing
checklist, the alerts and the books' checks as before, with one more row
each, at nothing. Until the new screens are in, a bill for a service on
Vendors and a journal by hand offer 1400, which the database refuses; the
new screens leave it off.

It was applied on 30 September 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database exactly as verified after `0059`, object by object.

The text stored there is the file byte for byte (md5
`c273c3f2365a422bf23d33f6ca010633`, 36,022 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. The functions, constraints, indexes, policies, triggers, views and
every table but `app_user` are identical. The only differences are the two
known from before, and `0060` changed neither: the schema `citext` lives in,
and the channel of the platform added on a screen. Nothing recorded changed
but the new account, 1400 Prepaid expenses.

It was checked on the live records as the owner, the branch manager and the
barista, in one transaction that was rolled back:

- **Refused, in words:**
  - this month alone ("For this month alone, record an expense");
  - a month already past;
  - 37 months;
  - a stock cost (5000);
  - less than a dinar a month;
  - a journal by hand into 1400.
- **A quarter's rent paid ahead:** 300,001 from the bank, three months from
  September. It posted journal 1101, and September's share of 100,000 at once
  (journal 1102). Sent again with its key, it was answered from the first.
- **October's rent alone,** 150,000: nothing posted yet.
- **The list:** "1 of 3" and "0 of 1", at Main Branch.
- **September's closing checklist:** its prepaid row was clear, and it is one
  that stops the lock.
- **Nothing more to release.**
- **The branch manager** read both and released, and could not cancel
  ("needs accounting.post"). **The barista** could not read them ("needs
  cost.view").
- **The rent cancelled** with why: its payment and its share reversed
  (journal 1105). A second cancel was refused.
- **The alert:** none now. A month on: "1 month(s) of prepaid expenses are
  due to be released, 150,000 IQD in all".
- **The trail:** both records and the cancel, with why.
- **The books:** each of the fourteen checks was at nothing before and
  after, with no document out of step.

Nothing was kept. Every table's count is as it was before the check, but for
the new account (39 accounts to 40) and the two new tables, empty. The
journals still end at 1100 and the audit trail at 280.

The security advisor lists the four functions added, each checking
`cost.view`, `expense.record` or `accounting.post`. The helpers and the
bodies are not callable. The performance advisor adds eight notices of a kind
it already lists (a foreign key without an index of its own), on the two new
tables, which hold a few rows a year.

## After `0061`

Migration `0061` puts right what a review of `0060` (prepaid expenses) and of
the question before an expense like one posted already (P2-14) found. No
table changes, and nothing recorded changes.

- **The safe ties with a prepaid expense paid from it.** The books' check of
  the safe counted what expenses, bills, advances and salaries took out of it,
  but not a prepaid expense, nor its cancellation: one paid from the safe put
  the check out by what it paid.
- **An account is kept in use while a prepaid expense takes from it.** An
  account the café added could be taken out of use with a prepaid expense's
  shares still to come on it; each would then be refused, and every other
  share due with it. Now it is refused, in words: take it out of use once the
  last share is posted, or cancel the prepaid expense first.
- **A month's share is undone with its prepaid expense, not by hand.** On
  Journals a share could be reversed like any expense; its month stayed
  posted, so its share stayed in 1400 for good. Now the database refuses it
  ("A month's share of a prepaid expense is undone by cancelling the prepaid
  expense on Expenses"), and Journals no longer offers Reverse for it.
- **The database asks about a payment like one posted already.** The app
  asked from what it had read: two people posting the same rent at once were
  both let through, and a submission sent again after no answer was not
  asked, though the first might never have arrived. Now `record_expense` and
  `record_prepaid_expense` ask, when the screen says to (`p_ask_same`), in the
  step that would post: one payment to an account at a time, the answer kept
  with the submission's key like any other.
- **Smaller:** the prepaid list reads each one's shares due once; a share
  released before noon on its month's first day is dated when it was
  released, not later that day; and two shares of prepaid expenses are no
  longer flagged as a possible duplicate payment on the dashboard.

What it changes:

- **`record_expense` and `record_prepaid_expense`** take `p_ask_same`, just
  before the key. Their old versions are dropped. A screen deployed before
  it sends no `p_ask_same`, and the database posts as before (that screen
  still asks, from what it read); from SQL too.
- **The books' checks and the alert rules** are 0060's, kept as
  `reconciliation_checks_0060` and `alert_conditions_0060`, with the safe
  counted and the two shares left out after them.
- **Redefined in place:** `set_account_in_use__run`,
  `trg_prepaid_by_its_records`, `cancel_prepaid_expense__run`,
  `release_prepaid__run` and `prepaid_expenses`.
- **Helpers nobody calls:** `same_payments` and `same_payment_question`.

It goes in before the screens: those deployed before it keep working as
they are, and the new ones need `p_ask_same`.

It was applied on 1 October 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database exactly as verified after `0060`, object by object, and
every table's count as it was.

The text stored there is the file byte for byte (md5
`7617f1332eb2206430f93c604d075366`, 26,650 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. The functions (627), constraints, indexes, policies, triggers,
views and every table but `app_user` are identical. The only differences are
the two known from before, and `0061` changed neither. Nothing recorded
changed.

It was checked on the live records as the owner, the branch manager and the
barista, in one transaction that was rolled back:

- **The safe:** 90,000 put in it and a prepaid expense of 90,000 paid from
  it: every check at nothing; cancelled, every check at nothing again.
- **An account kept in use:** an account added (6800) with a prepaid
  expense on it was refused out of use, in words; once the prepaid expense
  was cancelled, it was taken out of use.
- **A month's share:** posted at 09:48 on 1 October and dated 09:48, not
  noon. Its reversal by hand was refused, in words; the cancel reversed it.
- **The question:** an internet bill of 35,123 posted (journal 1110), then
  the same again, asked about: listed with its journal, nothing posted; sent
  again with its key, the same answer; said to be another, posted. A
  prepaid expense like them was asked about both, and so was the branch
  manager; the barista was told nothing ("needs expense.record").
- **Duplicates:** two shares of 100,123 were not flagged against each
  other; an expense of 100,123 was flagged with each.
- **The trail:** each record and cancel, and the account's changes.
- **The books:** each of the fourteen checks was at nothing before and
  after, with no document out of step.

Nothing was kept. Every table's count is as it was before the check; the
journals still end at 1100 and the audit trail at 280.

The security advisor lists the same notices as before: the two expense
functions under their new signatures, as they were under the old. The
performance advisor's list is unchanged.

## After `0062`

Migration `0062` puts right what a review of `0058` (the chart of accounts
on a screen) and `0059` (the bank against its statement) found in the
database. No table changes, and nothing recorded changes.

- **An account out of use still takes its history.** An account the café
  added and took out of use refused the year-end close of a year it was
  used in ("Account … is missing or inactive"): locking that December
  stopped, with every check on its list clear, and so did every month after
  it. The reversal of a journal on it was refused too (a bill or an expense
  on it, a prepaid expense cancelled), and so was a prepaid expense's share
  recorded on it in the second it was taken out of use. Now a reversal, the
  year-end close and a prepaid expense's share may post to it; anything
  else still needs it in use.
- **Sales revenue moves only with sales and refunds.** Sales revenue
  (4000), the merchant-funded discount (4100) and sales returns (4200) took
  a journal by hand. The books tie them to the sales and refunds recorded,
  and a month is not locked until they do: money in from the bank's
  statement credited to 4000 stopped the lock. Now they take none, as
  stock, payables and the cash do not; the owner's correction of a control
  account still reaches them, with why.

What it changes:

- **`post_journal`** (the journal builder every posting function calls) is
  `0015`'s, with one change: a `reversal`, a `year_end_close` and a
  prepaid expense's share (`ledger.prepaid_share`) may post to an account
  out of use.
- **`manual_journal_blocked`** is `0060`'s list with 4000, 4100 and 4200.
- Both stay callable only inside the database's own functions.

The screens and it may go in either order. A Journals screen deployed
before it still offers 4000, 4100 and 4200, and the database refuses them
in words; the new one does not offer them. The app's other changes (the
supplier's credit to an account in use, statements read as written) need
nothing from the database.

Before it is applied, check that no draft journal waits with a line on
4000, 4100 or 4200: a draft is published as it was saved, and one saved
before `0062` would still post there. Discard it, or post it as it is if it
was meant.

It was applied on 1 October 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database exactly as verified after `0061`, object by object, every
table's count as it was, and no draft journal at all.

The text stored there is the file byte for byte (md5
`9e058910e73ec9ab53dc9d22d30a5a1b`, 4,877 bytes). It was then compared with
the tested build, object by object, the role permissions and column grants
included. The functions (627), constraints, indexes, policies, triggers,
views and every table but `app_user` are identical. The only differences are
the two known from before, and `0062` changed neither. Nothing recorded
changed.

It was checked on the live records as the owner and the accountant, in one
transaction that was rolled back:

- **An account out of use (6800, added for the check):** an expense of
  50,000 kept on it and one of 30,000; a prepaid expense of 40,000 on it
  from November, for two months; then taken out of use, as in the second it
  is recorded. The 30,000 was reversed (journal 1104); a new expense and a
  journal by hand on it were refused, in words; its two shares were
  released, and the prepaid expense cancelled with both reversed; the
  year-end close took its 50,000 with the rest, balanced.
- **Sales by hand:** the owner's journal of bank interest to 4000, and the
  accountant's to 4100 and, as a draft, to 4200, were refused, in words. An
  income account added (4310) took the interest (journal 1111). The owner's
  correction between 4100 and 4000, with why, was posted (1112) and
  reversed (1113).
- **The books:** each of the fourteen checks was at nothing before and
  after, with no document out of step.

Nothing was kept. Every table's count is as it was before the check; the
journals still end at 1100 and the audit trail at 280. (Two alerts were
raised that morning, before `0062` was applied, when the dashboard was
opened: September's payroll falling due on 1 October, and a margin.)

The security and performance advisors list the same notices as before.

## After `0066`

Migrations `0063` to `0066` put right what five reviews of the releases since
`0035` found in the database, each finding checked against the code first:
the counts, the places and stock below zero in `0063`; payroll, the till and
the safe in `0064`; a delivery's share on the shelf and a supplier's credit in
`0065`; bills, suppliers, orders and the staff report in `0066`. They are four
because one file of 65 KB, and then two of over 30 KB, were more than the
connector that applies them takes in one call (20 KB goes through); each is
applied whole, in one transaction, in order. No table changes, and nothing
recorded changes. What people will notice:

- **A batch or a loss a count has seen.** A batch recorded with a time before
  one of its items was counted at its place, in a count still open or
  approved, is refused: the count found what it made and used. A loss waiting
  for approval whose item was counted since is approved, not reversed.
- **Each place's work by those who work there.** Someone who works at one
  place is refused receiving a transfer elsewhere (even as "nothing
  arrived"), reviewing a loss elsewhere, and correcting or crediting a
  delivery elsewhere. The drawer is handed only to someone who works at its
  place.
- **Below zero by a transfer or a return,** for an item whose rule wants a
  manager's approval, is done only by someone who may approve it, and it is on
  the audit trail.
- **Payroll.** A payroll reopened is reversed in its own month, and is not
  reopened while that month is locked. A month whose payment was cancelled is
  drafted again. Salaries' and advances' journals name no one.
- **Purchases.** A price corrected or credited revalues what is still on the
  shelf of the delivery, counting what was used before a correction and not
  what went back. A bill is not dated before its delivery came. A supplier
  settled by a credit is taken out of use; an order whose only delivery was
  reversed is cancelled.
- **The till and the safe.** An expense paid from either is dated today, and a
  journal that moved their cash is reversed today.
- **The staff report** leaves the year-end close out of the café's labour.

What they change:

- **Wrapped**, each old version renamed and kept, closed: in `0063`,
  `record_production__run` (`_0046`), `review_loss__run` (`_0048`),
  `receive_stock_transfer__run` (`_0054`), `correct_receipt__run` (`_0044`),
  `send_stock_transfer__run` (`_0054`) and `return_to_supplier__run`
  (`_0044`); in `0064`, `record_expense__run` (`_0055`) and
  `reverse_journal__run` (`_0035`).
- **Replaced**, with the same arguments: in `0063`, `hand_over_session` and
  `cash_session_status`; in `0064`, `reopen_payroll__run`, `payroll_refresh`,
  `payroll_current`, `pay_salaries` and `record_advance__run`; in `0065`,
  `receipt_share_on_hand` and `record_supplier_credit__run`; in `0066`,
  `record_bill__run`, `update_supplier`, `po_view`, `cancel_po__run` and
  `report_staff`.
- The functions behind each keyed write and the helpers stay callable only
  inside the database's own functions, each closed in the migration that
  makes it; the public ones keep their grants.

The screens and they may go in either order. The app's changes (Transfers
for someone who works at one place, the till's open bills after a change) need
nothing new from the database: `pos_open_bills` takes its place since `0055`.
A Transfers screen deployed before them offers receiving a transfer
elsewhere, and the database refuses it in words.

Before they are applied, check on the live records (they are not changed by
them, and what they refuse from then on is new work only):

- whether a bill is dated before the day its delivery came;
- whether a payroll line has a salary payment, cancelled or not;
- which items' rule for stock below zero wants a manager's approval, and the
  café's own rule;
- whether an expense paid from the till or the safe is dated another day
  than it was recorded.

`0063` was applied on 2 October 2026 with the Supabase connector: one
`apply_migration` call, one transaction. Before it, a read-only check showed
the live database exactly as verified after `0062`, every table's count as it
was, and none of the four above: no bill dated before its delivery, no
payroll line paid from, no rule for stock below zero, and no expense from the
till or the safe dated another day.

The text stored there is the file byte for byte (md5
`e10d8328ce9a5f44da544d4a7a1aca1c`, 17,749 bytes). It was then compared with
the build through `0063`, object by object, the role permissions and column
grants included. The functions (633), constraints, indexes, policies,
triggers, views and every table but `app_user` are identical. The only
differences are the two known from before, and `0063` changed neither.

It was checked on the live records as the owner, in transactions that were
rolled back:

- **Below zero:** with the rule for an item set to want a manager's
  approval, the owner sent one more than the first branch held to the
  kitchen; it went, and it is on the audit trail (`stock.below_zero`).
- **The drawer:** with the first branch's drawer open, the barista who works
  at the central kitchen was not among those offered it, and handing it to
  them was refused, in words. (The live cashier has no sign-in, so the owner
  opened it.)
- **The books:** each of the fourteen checks was at nothing before and
  after, with no document out of step.

Nothing was kept. Every table's count is as it was before the check; the
journals still end at 1100 and the audit trail at 280. The security and
performance advisors list the same notices as before.

`0064`, `0065` and `0066` could not be applied with the connector, which does
not answer a call that carries their text: `0064` was sent twice, and each time the call
went unanswered for its minute and nothing reached the database (no migration
recorded, no function changed, nothing running). The text alone does it: a
query that only measured part of `0064` stopped the same way, twice, while
each third of that part went through by itself. Until they were applied (6
October, below), the live database refused what `0063` refuses, and payroll, the till and the
safe, a delivery's share and credits, bills, suppliers, orders and the staff
report worked as they did. The app's changes need nothing from them.

**The owner can apply them in the SQL editor**, as they applied `0068`. On 6
October they were rehearsed in the order they would now reach the live
database: `0001`–`0063`, `0067`, `0068`, then `0064`, `0065` and `0066`. Every
SQL test file passed on it (53), and its schema is the build's in the files'
own order, line for line: the functions (658), columns, constraints, indexes,
policies, triggers and every table's and function's rights. `0064`–`0066`
replace none of the functions `0067` and `0068` make or replace, and none of
their words spans two lines, so the line endings a paste gives them change
nothing. A read-only look at the live records the same day found none of the
four above: no bill, delivery, payroll line, salary payment or expense yet,
and no rule set, so stock below zero is the default for the café and every
item: an alert, not a manager's approval.

1. Open `supabase/migrations/0064_review_fixes_payroll_till.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems (it replaces
   functions), choose to run it anyway. **Success. No rows returned** is the
   answer.
3. The same, in a new query each, for `0065_review_fixes_deliveries.sql`,
   then `0066_review_fixes_bills_orders.sql`: in this order.

Each runs as one transaction: all of it, or nothing. Run a second time by
mistake, `0064` stops at its first renamed function (`record_expense__run_0055`
already exists) and changes nothing; `0065` and `0066` replace their functions
with the same.

**Applied on 6 October**, by the owner, in the SQL editor, in order. A
read-only look at the live database then found every function the three
replace in its new version, each known by a line only that version has, and
one version of each:

- in `0064`, `reopen_payroll__run`, `payroll_refresh`, `payroll_current`,
  `pay_salaries` and `record_advance__run`, and the new `record_expense__run`
  and `reverse_journal__run` beside the old ones, renamed
  `record_expense__run_0055` and `reverse_journal__run_0035`;
- in `0065`, `receipt_share_on_hand` and `record_supplier_credit__run`;
- in `0066`, `record_bill__run`, `update_supplier`, `po_view`,
  `cancel_po__run` and `report_staff`.

Who may call them is as tested: the functions behind the keyed writes, the
helpers and the two renamed versions are closed to everyone; `record_expense`,
`reverse_journal`, `update_supplier` and `report_staff` are open to the signed
in, and none of them to the public. The live database has 705 functions in
`public`: the rehearsal's 658 and the 47 of `citext`. Nothing recorded
changed: one person on the staff, one item, one journal, no sales and no
hours, and the audit trail still ends at 5. As they were run in the SQL
editor, they are not in Supabase's list of migrations. With them, every
migration up to `0068` is live.

## After `0067`

Migration `0067` adds one rule, a day's net sales target, and the function
that reads it for the dashboard. The owner sets it on **Settings → Rules**
(**A day's net sales target**), with a reason, like every rule; 0, the
default, is no target. The dashboard then shows **Today's target**: today's
net sales (the books' own, as on the tile beside it) as a share of it, a bar
with a mark where a usual day of its kind stands by now, and in words whether
today is ahead of that pace or behind it, and where the day ends if the rest
of it sells as usual. With no target, an owner is offered to set one under
the day's figures.

What it changes:

- **Replaced**, with the same arguments: `rule_definitions` (0050's list and
  the target first) and `rule_defaults` (0050's, and no target).
- **New:** `daily_sales_target(p_location)`, for those who see the profits
  (`profit.view`), and no one else.

Nothing is recorded by it and no table changes. It touches nothing `0064`
to `0066` change, so it applies on its own, before or after them, in one
transaction (9 KB: the connector takes it in one call). The app is ready for
it either way: before it is applied, the dashboard reads no target and shows
none, and Settings → Rules lists the rules the database has.

`0067` was applied on 3 October 2026 with the Supabase connector: one
`apply_migration` call, one transaction, on top of `0063` (`0064`–`0066` still
wait). Before it, a read-only check showed the café's seventeen rules as
`0050` left them, no row of the target, no reader, and one branch.

The text stored there is the file byte for byte (md5
`af6ae33e737a974fa5b73f4ee5223a92`, 9,245 bytes). After it: eighteen rules;
`daily_sales_target` runs as its owner, signed-in people may call it (it
checks `profit.view` itself) and the public may not.

It was checked on the live records as the owner, in a transaction that was
rolled back: no target to begin with, and Settings listing it at 0 by
default; set at 300,000, the café's target and the branch's (the café's only
branch) were 300,000, and the central kitchen's none; a target below nothing
was refused, in words. Nothing was kept: no rule row nor change to one, and
the audit trail still ends at 280. The security advisor lists the same five
kinds of notice as before, the reader among the functions a signed-in person
may call, as every function the app calls is.

## After `0068`

Migration `0068` is the owner's answer to clocking in from outside the shop:
staff clock in and out on their own phone, with a code shown only at the shop.

- **The shop's clock screen.** On **Staff → The shop's clock**, the owner (or
  the general manager) makes the device in front of them a clock screen: the
  till, or a tablet by the door. The device keeps a key of its own, and shows
  a code of 6 digits, with its square to scan, that changes every half-minute.
- **Each person's own phone.** On **Staff**, a manager presses **Link their
  phone** beside a person and lets them scan the square shown (or open its
  link) within ten minutes. That phone then clocks its person in or out: they
  scan the shop's code, and press **Clock in** or **Clock out**. Linking
  another phone ends the first.
- **Once the café has a clock screen**, the till's clock (a name and a PIN,
  for those without a phone) works only on a clock screen, and someone whose
  phone is linked clocks only with it. Until then, nothing changes.

What it changes:

- **New tables:** `clock_screen`, `staff_phone`, `phone_link`, `clock_secret`
  (only these functions read them). `attendance` gains `phone_id` and
  `screen_id`; its `source` may be `phone`.
- **Replaced:** `clock_in` and `clock_out` (and their `__run`), each still one
  function, now taking the screen's key, `p_screen`, which is none by default:
  a till not yet updated still clocks, until the café has a clock screen.
  `clock_board`, with the same arguments, says who clocks on their own phone.
- **New:** `register_clock_screen`, `remove_clock_screen`, `clock_screens`,
  `clock_screen_check`, `link_phone_start`, `unlink_phone`, `staff_phones`
  (signed in, each checking its permission); `clock_screen_code`,
  `link_phone_finish`, `phone_status`, `clock_by_phone` (signed in or not:
  each answers only to a key it gave out, and these are the only functions
  the public may call).

The app's screens need it: before it is applied, Staff says the database is
not ready for clock screens, and the till clocks as before (the browser suites
`pages`, `staff` and `tour` pass against a database without it).

It was rehearsed in the live database's own order (`0001`–`0063`, `0067`,
then `0068`, without `0064`–`0066`), with the clock and staff tests passing
on it. A read-only look at the live database on 6 October found what it
expects: the till's clock as `0049` left it, none of the four tables, one
person on the staff and no hours recorded, and pgcrypto's `hmac`, `digest`
and `gen_random_bytes` in `extensions`. The only functions the public could
call were the 47 of the `citext` extension, none of the café's.

The connector held it: `apply_migration` was sent once, on 6 October, and the
call went unanswered for its minute. Its text replaces the till's clock
functions and the hours' list of sources, which the connector keeps for a
person's confirmation, and that confirmation reaches nobody here. Nothing
reached the database (no table, no function changed, no migration recorded,
nothing running). It is applied by the owner instead, in Supabase's SQL
editor:

1. Open the file `supabase/migrations/0068_clock_by_phone.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems (it replaces
   functions), choose to run it anyway.
3. It runs as one transaction: all of it, or nothing. **Success. No rows
   returned** is the answer.

Run twice, it does no harm: every part of it is made only if it is missing,
or replaced with the same.

**Applied on 6 October**, by the owner, in the SQL editor. A read-only
comparison with the tested build (the rehearsal database, in the live order)
found it all in place:

- **The four tables**, with row-level security on and no table rights for the
  public or the signed in; their columns, keys, checks and indexes identical.
  One default reads `gen_random_bytes(32)` live and
  `extensions.gen_random_bytes(32)` in the rehearsal: the same function
  (`extensions.gen_random_bytes`, as the database's own record of what the
  default depends on says), named without its schema because the live search
  path includes `extensions`.
- **`attendance`** with `phone_id` and `screen_id`, and `phone` among its
  sources.
- **All 27 functions** it makes or replaces identical in their arguments,
  bodies, settings and permissions, once the line endings are set aside: the
  paste gave every line of their text a Windows line ending, which the
  database keeps as it was pasted. It changes nothing they do: none of their
  words spans two lines, so no message, code or name holds one. The old
  `clock_in` and `clock_out`, without the screen, are gone.
- **Who may call what, as tested:** among the café's functions the public may
  call exactly `clock_by_phone`, `clock_screen_code`, `link_phone_finish` and
  `phone_status` (besides the 47 of `citext`); the internal ones are closed to
  everyone, the signed-in ones open to the signed in only.
- **Nothing else changed:** one person on the staff, no hours, no clock
  screens, phones or links, and the audit trail still ends at 5. The café's
  secret for the codes is made with its first clock screen.
- **The app sees it without a restart:** PostgREST's watch on the database's
  changes (`pgrst_ddl_watch`, `pgrst_drop_watch`) is on, so its list of
  functions was read again when the SQL ran.

As it was run in the SQL editor, it is not in Supabase's list of migrations
(`supabase_migrations.schema_migrations`); a tool that applies what that list
lacks would run it again, which does no harm.

## After `0069`

Migration `0069` is the owner's answer to telling the ways the café is paid
apart (FIB, FastPay, ZainCash, Qi Card and the card machine), as chosen:
"each stays in their account till they move it".

- **Ways to pay.** On **Settings → Ways to pay**, the owner (or the general
  manager) adds the apps and banks the café is paid through: FIB, FastPay,
  ZainCash and Qi Card with one press each, any other by its name. Each is
  given an account of its own among the cash, **1030** onwards, named after
  it. One taken out of use is no longer offered at the till; its account keeps
  what it holds. Cash and the card machine stay as they are: the card is
  settled to the bank on **Sales → Card Takings**, as before.
- **At the till**, each way to pay is a button under **Cash** and **Card**,
  and a choice in the payment and in a split (cash + FIB, card + FastPay…),
  with the reference the app shows, if the cashier types it. Its account is
  debited with what it took; nothing goes in the drawer.
- **A refund** gives back the way the sale was paid: FIB's part to FIB,
  crediting its account.
- **Money moved.** On **Sales → Ways to Pay**, what each account holds, with
  the bank and the safe; **Move money** out of an account to the bank, the
  safe or another way to pay (or into one from the bank or the safe), with
  what the bank or the app kept as its fee (to 6500 Card and bank fees), or a
  charge alone. Each move is one journal, and is cancelled with why.
- **Reports.** The balance sheet and the cash-flow statement count the new
  accounts as cash. **Reports → Sales by payment method** lists each way to
  pay: what it took, gave back, moved out, its fees and what it held. The end
  of the day says what each took today, to check against its own app.

What it changes:

- **New tables:** `payment_method` (the café's ways to pay; everyone at the
  café reads them, only the functions write), `money_move` (only the
  functions read and write it). `sales_tender` gains `payment_method_id`
  (its `reference` column, there since `0004`, now takes the app's or the
  card machine's reference); `sale_refund_tender` gains `payment_method_id`.
  A payment of the tender `other` names its way to pay, and only it does.
- **Replaced:** `sale_payments`, `post_sale`, `order_payments`,
  `refund_lines_internal`, `refundable_payments` (made again: its columns
  change, and only `refund_lines_internal` reads it), `cash_flow_line`,
  `journal_source_hint`, and `reconciliation_checks` (`0061`'s, kept as
  `reconciliation_checks_0061`, with the safe counting what was moved in and
  out of it). A sale paid in cash or by card is recorded exactly as before.
- **New:** `payment_methods`, `save_payment_method`, `move_money`,
  `cancel_money_move`, `money_accounts`, `drawer_methods`,
  `report_payment_methods` (signed in, each checking its permission; the
  writes keyed, as every write is).
- **The two clearing scripts** keep the ways to pay (with their accounts) and
  clear the money moved.

The app's screens need it: before it is applied, Settings says the update is
not applied, the till offers cash and the card as it does today, and the rest
is as before (the browser suites pass against a database without it).

It was rehearsed on the tested build (`scripts/test-sql.sh`: every SQL suite,
the upgrade from production's history, the clean start and the clearing of
the test records), with its own suite (`tests/sql/payment_methods.test.sql`)
selling, splitting, refunding, moving money and reading the statements. A
read-only look at the live database on 6 October found what it expects: no
payment recorded yet, no account between 1030 and 1089, neither table.

It is applied by the owner, in Supabase's SQL editor:

1. Open the file `supabase/migrations/0069_payment_methods.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems (it replaces
   functions and drops one to make it again), choose to run it anyway.
3. **Success. No rows returned** is the answer.

## After `0070`

Migration `0070` is the owner's answer on waste, as chosen: the day's plan
learns from what was thrown away and what sold out, What to buy looks at the
days ahead, and a week's waste on **Reports → Waste**. Each only recommends:
what is made and bought is still the café's to record.

- **The day's plan** (on **Production**) still judges a flavour by the same
  weekday of the weeks before. Sold out on half those days or more, and never
  thrown away, it makes for more: a batch more for every day it sold out out
  of the days judged. Thrown away on half the days or more, and never sold
  out, it makes what was thrown away on average the less: half a batch at
  most, and never below one batch. The plan says which it learnt, and why.
- **What to buy** leaves what was thrown away out of what an item uses (and
  shows it apart), so waste is not bought again. With four weeks behind an
  item, the days a delivery takes are each judged by their weekday: a busy
  Friday as a Friday. What today's plan needs of an ingredient beyond what its
  weekday's batches use is added, and an ingredient the plan needs is ordered
  even before it has been used. An item that keeps only a few days (say how
  many on **What to buy**) is ordered up to no more than those days will use,
  but never below what must last until the next delivery.
- **A week's waste** (on **Reports → Waste**): what was thrown away unsold in
  the last seven days, item by item, against the seven before: what it cost,
  how often, on which days, and what to try.

What it changes:

- **New column:** `item.keeps_days` (how many days a bought item keeps, or
  none). **New index:** `inventory_movement_item_time`, an item's movements
  at a place by time, so the plan and What to buy read some days of an item
  without its whole history.
- **Replaced:** `production_plan` and `buying_list`; each still gives
  everything it gave, with what it learnt added.
- **New:** `set_item_keeps` (whoever may change an item; keyed, on the audit
  trail) and `waste_coach` (`cost.view`), signed in.
- Nothing recorded changes.

The app's screens need it: before it is applied, the plan, What to buy and
Reports → Waste work as before, and how long an item keeps is not offered.

It was rehearsed on the tested build (`scripts/test-sql.sh`), with its own
suite (`tests/sql/plan_learns.test.sql`): a flavour that sold out, one thrown
away, one that is already one batch, one with both; an ingredient used only on
one weekday, one the plan needs, one that keeps three days; and a week's waste.
A read-only look at the live database on 6 October found what it expects: the
plan and What to buy as `0055` left them, word for word, and no `keeps_days`,
index or `waste_coach` yet.

It is applied by the owner, in Supabase's SQL editor:

1. Open the file `supabase/migrations/0070_plan_learns_and_buying_ahead.sql`
   on GitHub, press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0071`

Migration `0071` is the owner's answer on staffing, as chosen: a check of
the week's schedule on **Staff**, and a labour cost target.

- **The week checked** (on **Staff**, under the week's hours): each day's
  morning (5 to 12), afternoon (12 to 5) and evening (5 until 5 in the
  morning), the people scheduled at a time against about how many its orders
  usually need, from the four weeks to yesterday and what a person usually
  serves in an hour (as **Reports → Staffed when busy?** reads them): too
  few, more than needed, or nobody when orders usually come. It changes as
  the hours are typed, before they are saved. **The same hours as the week
  before** fills next week in one press, as it did; the check then says what
  to change. This part needs nothing from `0071`.
- **The labour target** (**Settings → Rules → Labour cost the café aims
  for**): the share of net sales the café means to pay its people; 0, the
  default, is none. With pay seen (the owner, the general manager, the
  accountant, the auditor), Staff says what the week's hours will cost
  against what a usual week sells, and the target, a day and a part of the
  day at a time; **Reports → Staffed when busy?** shows the last four weeks
  as they were, week by week and by part of the day, from each person's
  hours on the clock at an hour of their pay.

What it changes:

- **Replaced:** `rule_definitions` and `rule_defaults` (`0067`'s, with the
  labour target added).
- **New:** `labour_target(location)` (`payroll.view` or `settings.manage`): a
  place's own target, else the café's.
- Nothing recorded changes.

Before it is applied, the rest of the screens work as before, the schedule
check included; the labour target is not offered, and Staff says no target is
set.

It was rehearsed on the tested build (`scripts/test-sql.sh`), with its own
suite (`tests/sql/labour_target.test.sql`). A read-only look at the live
database on 6 October found the rules' list and defaults as `0067` left them,
word for word, and no labour target yet.

It is applied by the owner, in Supabase's SQL editor:

1. Open the file `supabase/migrations/0071_labour_target.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**.
3. **Success. No rows returned** is the answer.

## After `0072`

Migration `0072` is the owner's choice of warnings on the phone: the warnings
the dashboard shows under **Needs you** come to the phones of those who see
them, in each one's language, within about five minutes, without opening the
app.

- **For the café** (Settings → **Phone warnings**): the owner, or the general
  manager, presses **Turn phone warnings on for the café** once. The app makes
  the café's pair of keys for sending and gives the database its production
  address; the database keeps both, and a secret of its own.
- **On a phone** (My account → **Warnings on this phone**): whoever sees the
  dashboard's warnings (the owner, the general manager, a branch manager, the
  accountant, the auditor) presses **Turn on warnings on this phone**, allows
  notifications, and chooses every warning or the urgent (red) ones only; then
  **Send a test**. On an iPhone the app must first be on the Home Screen
  (Share → Add to Home Screen), and opened from there.
- **What is sent:** each new warning, once, and again if it turns red; an
  answered or snoozed one is not; more than three at once come as one, saying
  how many. A tap opens the page to act on it. A phone that is gone (the app
  removed, notifications turned off) is dropped by itself.

What it changes:

- **New tables:** `push_config`, `push_device`, `push_message` (only the
  functions read and write them); `alert` gains `pushed_urgency`.
- **New functions:** `phone_warnings`, `turn_on_phone_warnings`,
  `turn_off_phone_warnings`, `save_push_device`, `remove_push_device`,
  `send_test_warning` (signed in, each checking its permission; the writes
  keyed); `push_take` and `push_done` (called by the app's `/api/push/send`
  with no one signed in, each answering only to the database's secret);
  `push_queue`, `push_kick`, `push_tick` and `push_can_send` (the
  database's own).
- **Extensions:** it turns on `pg_net` (the database's calls out) and
  `pg_cron` (its timer), and sets the timer to run `push_tick()` every five
  minutes. If Supabase refuses either, the rest is applied all the same, and
  Settings says the database cannot send; they are then turned on under
  Database → Extensions, and the file run again.
- Nothing recorded changes.

The app's screens need it: before it is applied, Settings says the update is
not applied and My account shows nothing of it.

It was rehearsed on the tested build (`scripts/test-sql.sh`), with its own
suite (`tests/sql/phone_warnings.test.sql`): turned on and off, phones saved
and removed, the queue (red only, answered ones left out, more than three as
one, a person no longer at the café left out), the secret, and who may call
what. The timer and the calls out are Supabase's own: they are checked live
once it is applied.

It is applied by the owner, in Supabase's SQL editor:

1. Open the file `supabase/migrations/0072_phone_warnings.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0073`

Migration `0073` is selling without internet (round fifteen): the till keeps
the quick sales it takes while the café's internet is down and sends them when
it is back, each once.

What it changes:

- **New column:** `sales_order.sold_offline_at`, when a sale made offline was
  really sold (empty for every other sale).
- **New function:** `record_offline_sale` (`sale.create`; keyed): a sale the
  till kept, with when it was sold and who was signed in then.
- **Replaced:** `post_sale` (a sale made offline earlier the same day keeps its
  time: its day's prices, `placed_at` and journal; every other sale is as
  before) and `stock_rules` (a sale made offline is not refused by an item's
  rule on stock below zero, nor asks for a manager: the audit trail says it was
  sold offline). Nothing else changes for any other sale.
- Nothing recorded changes.

Before it is applied the till still keeps quick sales offline, and sends each
as an ordinary sale when the internet is back (at that time, and refused where
an item's rule refuses).

It was rehearsed on the tested build (`scripts/test-sql.sh`), with its own
suite (`tests/sql/offline_sales.test.sql`), and through the till in the
browser suite `offline`.

It is applied by the owner, in Supabase's SQL editor:

1. Open the file `supabase/migrations/0073_offline_sales.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0074`

Migration `0074` is the café and the bakery on one till (round sixteen): the
parts of the menu the café names ("Café", "Bakery"), each category's part, and
the parts each branch sells.

What it changes:

- **New tables:** `menu_section` (the parts, in the three languages, their
  order, in use or not) and `location_section` (the parts a branch sells; a
  branch with none sells everything). Everyone at the café reads them; only the
  functions below write them.
- **New column:** `product_category.section_id`, a category's part.
- **New functions:** `save_section` and `set_category_section`
  (`recipe.edit`), `set_place_sections` (`settings.manage`), each keyed and on
  the audit trail.
- **Replaced:** `pos_catalogue` gives each product its part, and at a branch
  that sells only some parts, only those (and products of no part).
- Nothing recorded changes. Until a part is named, the till is as it was.

Before it is applied, Products & Recipes, Settings and Reports show nothing of
it, and the till shows no parts.

It was rehearsed on the tested build (`scripts/test-sql.sh`), with its own
suite (`tests/sql/sections.test.sql`), and through the screens in the browser
suite `sections`.

It is applied by the owner, in Supabase's SQL editor, after `0073`:

1. Open the file `supabase/migrations/0074_sections.sql` on GitHub, press
   **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0075`

Migration `0075` is selling by weight (round seventeen): a size sold by the
kilo, its price a kilo's, the till asking its weight.

What it changes:

- **New column:** `product_variant.sold_by_weight`, whether a size is sold by
  the kilo.
- **New function:** `set_variant_weighed` (`recipe.edit`), keyed and on the
  audit trail.
- **New check:** a line of a size sold by weight is a weight from 1 g to
  1,000 kg, to the gram (the trigger `line_quantity` on `sales_order_line`).
  Every other line is as before.
- **Replaced:** `pos_catalogue` says which sizes are sold by weight.
- Nothing recorded changes. Until a size is ticked, the till is as it was.

Before it is applied, the box on Products & Recipes is not shown, and the till
sells every size by the piece.

It was rehearsed on the tested build (`scripts/test-sql.sh`), with its own
suite (`tests/sql/sell_by_weight.test.sql`), and through the screens in the
browser suite `weight`.

It is applied by the owner, in Supabase's SQL editor, after `0074`:

1. Open the file `supabase/migrations/0075_sell_by_weight.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0076`

Migration `0076` is pre-orders with deposits (round eighteen): a cake ordered
for Friday, part paid now.

What it changes:

- **New accounts:** `2300` Customer deposits (what customers paid ahead, held
  until they collect), `4390` Deposits kept (a deposit kept when an order is
  cancelled), and `1110` Customer accounts (what customers on account owe,
  for round nineteen). No journal by hand moves `2300` or `1110`.
- **New tables:** `pre_order` and `pre_order_line`, read only through the
  functions below.
- **New column:** `sales_tender.pre_order_id`, a sale's payment made by a
  pre-order's deposit (and `sales_tender.on_account_customer`, for round
  nineteen).
- **New functions:** `take_pre_order` (`sale.create`), `collect_pre_order`
  (`sale.create`), `cancel_pre_order` (`sale.void`), `pre_orders` (the till
  and the kitchen), each keyed and on the audit trail.
- **Replaced:** `sale_payments`, `post_sale` and `order_payments` (a deposit
  pays its part of the sale), `provision_chart_of_accounts`,
  `manual_journal_blocked` and `cash_flow_line` (the new accounts), and
  `journal_source_hint` (where a pre-order's journals come from).
- **New trigger:** a collected pre-order's sale voided opens it again, its
  deposit held again.
- Nothing recorded changes.

Before it is applied, the till shows no Pre-orders button and Production no
Ordered ahead card.

It was rehearsed on the tested build (`scripts/test-sql.sh`), with its own
suite (`tests/sql/pre_orders.test.sql`), and through the screens in the
browser suite `preorders`.

It is applied by the owner, in Supabase's SQL editor, after `0075`:

1. Open the file `supabase/migrations/0076_pre_orders.sql` on GitHub, press
   **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0077`

Migration `0077` is wholesale customers on account (round nineteen): a shop,
an office or a hotel that buys and pays later.

What it changes:

- **New permission:** `credit.manage` (the owner, the general manager, a
  branch manager and the accountant): a customer put on account, an invoice
  made, a payment received.
- **New columns on `customer`:** `on_account`, `credit_limit`, `terms_days`
  and `wholesale_percent`.
- **New tables:** `customer_invoice` (an invoice: a sale charged to the
  customer's account, numbered in order, due after their terms) and
  `customer_payment` (what they paid, and where it went). Read by those who
  see customers.
- **New functions:** `set_customer_account`, `invoice_customer`,
  `receive_customer_payment` (`credit.manage`, keyed, on the audit trail),
  `customer_account` and `customer_accounts` (`customer.view`).
- **New trigger:** an invoice's sale voided voids the invoice.
- It uses `1110` Customer accounts and the payment charged to an account,
  both added by `0076`. Nothing recorded changes.

Before it is applied, the customers' pages show no account.

It was rehearsed on the tested build (`scripts/test-sql.sh`), with its own
suite (`tests/sql/customer_accounts.test.sql`), and through the screens in
the browser suite `accounts`.

It is applied by the owner, in Supabase's SQL editor, after `0076`:

1. Open the file `supabase/migrations/0077_customer_accounts.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0078`

Migration `0078` is barcodes (round twenty): a size's barcode, read by the
till's scanner, and printed on the café's own labels.

What it changes:

- **New column:** `product_variant.barcode` (4 to 32 letters and digits, once
  in the café).
- **New function:** `set_variant_barcode` (`recipe.edit`), keyed and on the
  audit trail.
- **Replaced:** `pos_catalogue` gives each size's barcode.
- Nothing recorded changes.

Before it is applied, Products & Recipes shows no barcode box and the till
reads no scan. Rehearsed with `tests/sql/barcodes.test.sql` and the browser
suite `barcodes`.

It is applied by the owner, in Supabase's SQL editor, after `0077`:

1. Open the file `supabase/migrations/0078_barcodes.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0079`

Migration `0079` is end-of-day markdowns (round twenty-one): what must be
sold today, sold off cheaper before it is thrown away.

What it changes:

- **New table:** `price_markdown` (a size so much off at a branch until a
  time, on dine-in and take-away).
- **New functions:** `mark_down`, `stop_markdown` and `markdown_suggestions`
  (those who approve discounts or record production), keyed and audited.
- **Replaced:** `price_on` (a running markdown's price, on dine-in and
  take-away, today) and `pos_catalogue` (by how much a size is marked down).
- Nothing recorded changes.

Before it is applied, nothing is marked down and Production shows no "Sell it
before it goes" card. Rehearsed with `tests/sql/markdowns.test.sql` and the
browser suite `markdowns`.

It is applied by the owner, in Supabase's SQL editor, after `0078`:

1. Open the file `supabase/migrations/0079_markdowns.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0080`

Migration `0080` is two-step sign-in (round twenty-three): after the
password, a six-digit code from an authenticator app on the phone (Google
Authenticator, Microsoft Authenticator, or any like them). It is turned on by
each person on their **Account** page, and nobody has it until they do.

What it changes:

- **New function:** `two_step_pending` (this person has a second step and
  this session has not taken it).
- **Replaced:** `require_permission`, `current_has_permission` and
  `current_business_id`: a session with its second step still to take is
  refused ("Finish signing in…") and the tables' rules show it nothing, so the
  password alone opens nothing, even against the database directly.
- No table is added and nothing recorded changes.

Before it is applied, the app still asks for the code before any page, but
the database does not check it. Rehearsed with `tests/sql/two_step.test.sql`
and the browser suite `twostep`.

Supabase must allow the authenticator-app step: the project →
**Authentication** → **Sign In / Providers** → **Multi-Factor** → **TOTP
(App Authenticator)** enabled (it is on by default).

It is applied by the owner, in Supabase's SQL editor, after `0079`:

1. Open the file `supabase/migrations/0080_two_step.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

If a phone with the app is lost: someone who looks after the system removes
the person's factor in Supabase (**Authentication** → **Users** → the person →
**Multi-Factor** → delete), and they sign in with the password and turn it on
again.

## After `0081`

Migration `0081` completes the books (round twenty-four): the equipment and
its monthly depreciation, the owner's money, and another bank, a loan or a
kind of equipment added to the chart on the screen.

What it changes:

- **New tables:** `fixed_asset` (a piece of equipment: what it cost, what it
  is worth at the end, the months it is used, how it was paid, and when it
  went), `depreciation_run` (one month's depreciation, posted once) and
  `asset_depreciation` (each piece's share of that month).
- **New functions:** `add_fixed_asset`, `depreciate_to` and
  `dispose_fixed_asset` (those who post to the books), keyed and audited;
  `fixed_assets` and `owner_money` (those who see the profit).
- **Replaced:** `create_account__run` (also a bank 1021–1029, a loan
  2400–2499 and a kind of equipment 1501–1589), `cash_flow_line` (another
  bank is cash, a loan is financing) and `journal_source_hint` (the
  equipment's journals and a customer's payment say where they come from).
- Nothing recorded changes.

Before it is applied, Accounting shows no Equipment or owner's money card,
and the chart adds only incomes and costs, as before. Rehearsed with
`tests/sql/equipment.test.sql` and the browser suite `equipment`.

It is applied by the owner, in Supabase's SQL editor, after `0080`:

1. Open the file `supabase/migrations/0081_equipment.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0082`

Migration `0082` lets a bill on a table be paid without internet (G1): the
till keeps the payment, and the changes made to the bill, and sends them when
the connection is back.

What it changes:

- **New function:** `settle_tab_offline` (anyone who sells): a bill paid
  offline is recorded at the time the money was taken, marked sold offline,
  once whatever happens. If another till changed the bill meanwhile it is
  refused; if another till paid it, it is refused with that said. Either way
  it waits on the till for a manager.
- No table is added and nothing recorded changes.

Before it is applied, a bill paid offline is still sent and paid, but at the
time it is sent. Rehearsed with `tests/sql/offline_bills.test.sql` and the
browser suite `offline`.

It is applied by the owner, in Supabase's SQL editor, after `0081`:

1. Open the file `supabase/migrations/0082_offline_bills.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0083`

Migration `0083` is the "Something's wrong?" button (G5): whoever is signed
in, on any screen, says in a word or two what went wrong; the screen and what
the app knew then go with it. The owner and the managers see the list on
**Reported problems**, mark each one dealt with, and copy one to send on.

What it changes:

- **New table:** `problem_report` (what was said, the screen, who, when, the
  till's branch and what the app knew; open until dealt with, with a note).
- **New functions:** `report_problem` (anyone signed in, keyed),
  `problem_reports` and `settle_problem` (those who see the audit trail or
  change the settings; dealing with one is on the audit trail).
- Nothing recorded changes.

Before it is applied, the button is there but a report cannot be kept, and
Reported problems says the update is needed. Rehearsed with
`tests/sql/problem_reports.test.sql` and the browser suite `problems`.

It is applied by the owner, in Supabase's SQL editor, after `0082`:

1. Open the file `supabase/migrations/0083_problem_reports.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0084`

Migration `0084` is each branch's books (G3): stock sent from one branch to
another is charged at cost plus a share the owner sets (Settings → Rules →
"Stock sent to another branch is charged at cost plus", for the café or for
the branch that sends; 0, the default, is at cost). What it adds is the
sending branch's revenue (`4950` Sold to other branches) and the receiving
branch's cost (`5950` Bought from other branches) in the profit by branch;
within the café it is the same money, so the café's own books, trial balance
and statements do not change. Balance sheet and cash flow gains **Each
branch, now**: what each branch holds and owes, its profit this year, and what
it sold to and bought from the others.

What it changes:

- **New rule:** `transfer_markup_percent`.
- **New accounts:** `4950` and `5950`, which carry no journal of their own and
  none by hand.
- **New columns:** `stock_transfer.markup_percent` and `margin`, kept when a
  transfer is received, so a later change of the rule rewrites nothing.
- **New function:** `branch_position` (`profit.view`); `pnl_by_place`,
  `stock_transfers`, the rules' list and defaults, the chart and the accounts
  blocked by hand are the earlier ones with the above added.
- Nothing recorded changes.

Before it is applied, transfers move at cost as they did, and Balance sheet
shows no branch's position. Rehearsed with `tests/sql/branch_books.test.sql`
and the browser suite `transfers`.

It is applied by the owner, in Supabase's SQL editor, after `0083`:

1. Open the file `supabase/migrations/0084_branch_books.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned**, or a row headed `provision_chart_of_accounts`
   with an empty value (it added the two accounts): either is right.

## After `0085`

Migration `0085` is speed under a rush (G2), measured on a copy with a year
of trading (110,000 sales):

- **A sale no longer adds up the stock's whole history.** What a place holds
  of each item is kept as it moves (`stock_balance`, kept by the movements
  themselves) and read in one row. A sale took 40 ms at 14,500 sales and
  grew month by month; it takes 14 ms and stays there.
- **The dashboard** reads today's stock from it: 0.4 s, now 0.02 s.
- **The cash flow** for a month had not finished in five minutes; it takes
  half a second (it joined each journal's lines to themselves).
- **The books' checks** (Reports) 5 s, now 0.8 s; **each branch's position**
  4.9 s, now 1.3 s; **the profit by place** quicker. Each gives the same
  answer as before (compared on the copy).
- **The reports are not compiled first** (Postgres's JIT), which cost seconds
  for each.
- New indexes: `inventory_movement_last_cost`, `journal_line_account`,
  `journal_entry_reference`.
- Nothing recorded changes.

Rehearsed with `tests/sql/stock_balance.test.sql` and every other test.

The app's server runs in Frankfurt (`vercel.json`: `fra1`), where the
database is (Supabase, Central EU): a screen's trips to the database cost a
few milliseconds each instead of about 0.2 s from Washington, where it ran
before 20 October.

It is applied by the owner, in Supabase's SQL editor, after `0084`:

1. Open the file `supabase/migrations/0085_stock_balance.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0086`

Migration `0086` puts right what Reports → Balance sheet → **Each branch, now**
said between midnight and noon. An expense, a payment or a bill dated a day is
booked at that day's noon in the café's time; read "as of now" in the small
hours, the morning's were still to come, and the safe and the bank were shown
as they were before the day's bills (found on the live site at 01:23: the safe
347,000 IQD where it held 12,000). The branch panel, the deposits the books
hold (Pre-orders) and what customers owe in the books (Customers) now read
every published entry. Nothing recorded changes.

Rehearsed with `tests/sql/now_reads_all.test.sql` and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0085`:

1. Open the file `supabase/migrations/0086_now_reads_all.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0087`

Migration `0087` lets whoever counted a stock count, and may review counts,
withdraw it for a recount (Stock Count → Review → **Withdraw for a recount**):
rejecting posts nothing, and a café run by its owner alone had no one else to
reject a wrong count. Approving one's own count, which posts the differences,
is still refused. Nothing recorded changes.

Rehearsed with `tests/sql/count_withdrawn.test.sql` and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0086`:

1. Open the file `supabase/migrations/0087_count_withdrawn.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0088`

Migration `0088` gathers what waits for a manager in one list, **Approvals**
on the menu with how many beside it: stock counts submitted, losses saved to
wait, purchase orders drafted and left an hour, and the month's pay drafted.
Each is approved, or sent back with why, by the database function its own
screen uses, with the same checks. A count or an order waiting raises an
alert, so a phone with warnings on hears of each one. Nothing recorded
changes.

Rehearsed with `tests/sql/approvals.test.sql` and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0087`:

1. Open the file `supabase/migrations/0088_approvals.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0089`

Migration `0089` brings meal deals and prices by the time of day:

- **Prices by the hour:** a size's price at set hours, on set days, on dine-in
  and take-away unless another way of selling is named; it takes the place of
  the usual price while it runs (a markdown still comes off it). A sale is
  priced at the moment it was made; a bill keeps the price it was rung at; the
  till asks for its menu again when an hour changes it. A part of the menu
  can be shown only in its hours.
- **Meal deals:** two things or more (a size named, or any of a category's)
  at a price for each way they are sold, on set days and hours. At the till a
  deal is one tile; each thing is sold as itself, at its own price, its stock
  and cost as if sold alone, and what the deal gives away is their discount
  (4100). Each deal sold is kept with its full price, its price and what it
  gave away; Reports → Sales analysis lists them. A deal is sold at the
  counter, not on a table's bill.

Nothing recorded changes. Rehearsed with `tests/sql/deals_and_hours.test.sql`
and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0088`:

1. Open the file `supabase/migrations/0089_deals_and_hours.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0090`

Migration `0090` brings tips and a service charge:

- **Service charge:** on Settings, a percentage for each of the café's own
  ways of selling (at a table, to take away, delivered by the café), or none
  anywhere; never on a delivery platform, which sets what its customers pay.
  The till adds it when a sale or a table's bill is paid, on what the
  products come to after discounts; the bill and the receipt show it, and
  someone who may give discounts can take it off a sale. It is the café's
  own money, on its own account (4300 Service charge), apart from the sales.
- **Tips:** added when paying, by any way to pay ("keep the change" in
  cash). They are not sales: the café holds them for the staff (2200 Tips
  owed to staff). On Payroll the owner ticks who shares them; each day's
  tips are shared equally at the end of the day between those ticked who
  clocked in that day (all of them when nobody did), and each person's share
  is added to their pay for the month. Approving the payroll takes the tips
  out of 2200, not out of the salaries' cost.

Nothing recorded changes. A refund gives back what was bought and the
service charge on it; the tip stays with the staff. Voiding a sale takes
back all of it. Rehearsed with
`tests/sql/tips_and_service.test.sql` and every other test.

If the café already made an account of its own numbered 2200 or 4300 on the
chart of accounts, the migration stops and says so: give that account
another number, then run it again.

It is applied by the owner, in Supabase's SQL editor, after `0089`:

1. Open the file `supabase/migrations/0090_tips_and_service.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0091`

Migration `0091` brings the café's own receipt, and each person's reports
first:

- **The receipt:** on Settings → The receipt, the café's logo, its name in
  Arabic and Kurdish beside its own, a thank-you line in English, Arabic and
  Kurdish, its Instagram, Facebook and TikTok, the Wi-Fi's name and password,
  a QR code that leads to the menu or to a reviews page (a choice, each a
  link the owner gives) or to nothing, and a line at the foot. The receipt
  beside the form shows each change as it will print. The bill, the receipt,
  a refund's slip and the test print on Test your devices print it; a till
  with no connection prints it too (the logo is kept with the page).
- **Reports, each person's most opened first:** each report a person opens
  is counted for them, and Reports puts the ones they open most first (from
  the third time). Nobody arranges anything.

The Dashboard arranged for each role needs no migration: the owner and a
general manager see today first, a branch manager what needs them first,
an accountant or an auditor gross profit and yesterday's brief first;
something red puts what needs them at the top for anyone.

Nothing recorded changes. Rehearsed with
`tests/sql/receipt_and_reports.test.sql` and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0090`:

1. Open the file `supabase/migrations/0091_receipt_and_reports.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0092`

Migration `0092` brings smarter buying:

- **Each supplier's real delivery time, learnt:** from each order sent to it
  and the day its first delivery came, once there are three: the usual days,
  how many came later, the most days late lately. Purchasing shows it under
  **How each supplier delivers**; before three orders, the days set on the
  supplier (Vendors) are used, else the café's.
- **How often a supplier delivers**, set on Vendors (**Delivers every
  (days)**), else read from the days its deliveries came, else a week.
- **What to buy orders what would run out before the next delivery could
  come:** enough to last until this order arrives, late as the supplier has
  come lately, with some kept for busier days than usual; and up to that
  and what is used until the delivery after it. The levels it suggests are shown beside any
  set on the item, which still rule. An item with enough but low is topped up
  when its supplier is ordered from anyway. Another supplier 3% or more
  cheaper is pointed out, with a tap to order from it.
- **The drafts in one press:** **Draft the orders now** on Purchasing makes
  a draft for each supplier; **Approve and send** does both steps of a draft
  in one tap.
- **The price watch:** **Set it** beside the price that keeps a margin sets
  that price from today.

Nothing recorded changes; one new column, `supplier.delivers_every_days`.
Rehearsed with `tests/sql/smarter_buying.test.sql` and every other test, and
on the simulated year (`docs/SIMULATION.md`).

It is applied by the owner, in Supabase's SQL editor, after `0091`:

1. Open the file `supabase/migrations/0092_smarter_buying.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0093`

Migration `0093` brings **Reports → Cash ahead**: the next 30 days of the
café's money, the bank day by day as a chart, the safe and the café as a
whole in a table, from what it holds now, each weekday's usual takings and
what is due — bills on the days the café pays them, deliveries and orders
still to be billed, customers' invoices, and every regular payment (the
rent, the electricity, the salaries, the owner's drawings) when it comes
again. Each spell the bank or the safe would be short is warned of, with
what to do: move takings from the safe to the bank, ask a supplier to take a
bill later, or put money in. The Dashboard and the phone say so, the
fortnight ahead, once the café's books go back four weeks.

Nothing recorded changes. Rehearsed with `tests/sql/cash_ahead.test.sql` and
every other test, and on the simulated year (`docs/SIMULATION.md`).

It is applied by the owner, in Supabase's SQL editor, after `0092`:

1. Open the file `supabase/migrations/0093_cash_ahead.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0094`

Migration `0094` brings **Reports → Watch list**, for the owner (and the
general manager if the owner allows it on Settings → Rules and warnings):
patterns a person may be hiding, each set against what the others do at the
same hours — sales voided far more often, discounts just under the limit a
cashier may give alone again and again (each reason apart, so a promotion
everyone gives is nobody's), the drawer short again and again or on the same
weekday — each with its evidence and how unlikely it is by luck. It says
"worth a look", never more; the owner marks each explained or looked into,
with a note. Someone new is not judged in their first three weeks. It is
worked out once a day; the Dashboard (for the owner) and the phone say only
that something is worth a look, with no name.

Nothing recorded changes. Rehearsed with `tests/sql/watch_list.test.sql` and
every other test, and on the simulated year (`docs/SIMULATION.md`).

It is applied by the owner, in Supabase's SQL editor, after `0093`:

1. Open the file `supabase/migrations/0094_watch_list.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0095`

Migration `0095` puts right what writing the guide found (docs/guide/src/FINDINGS.md):

- **A pre-order collected, or a customer invoiced**, goes ahead without a
  manager when the books hold less stock than it takes and the rule says a
  manager approves; it is noted on the audit trail with why. A rule that
  refuses still refuses.
- **One phone, one person**: a phone linked to someone new ends the link it
  held before, and the phone says whose it was.
- **A delivery worth nothing** (samples, a free replacement) is received at
  no cost and moves nothing in the books; freight on it is refused, having
  nothing to be shared by.
- **Settings → The café's details**: the owner changes the café's name and
  default language at any time, and the currency, the time zone and how bill
  numbers start only while nothing has been sold or posted.
- **Settings → Places**: a branch, a central kitchen or a store added,
  renamed in the three languages, closed (with a reason, once nothing is open
  or left in it) and opened again. A new place has its till drawer at once.
- **Backup codes for two-step sign-in**: eight, shown once when it is turned
  on (and again on My account with "Make new backup codes"). One of them,
  typed at sign-in instead of the six digits, takes the second step off, so
  a person who lost the phone can sign in and turn it on with a new one.
- **Running out** alerts say how much a day with the unit, rounded as people
  round (88 each, not 88.07).

Nothing recorded changes. Rehearsed with `tests/sql/findings.test.sql` and
every other test.

It is applied by the owner, in Supabase's SQL editor, after `0094`:

1. Open the file `supabase/migrations/0095_findings.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0096`

Migration `0096` brings **Practice**: anyone can practise their work in a
practice café of their own (My account → Practise first, or the Practice
page). It has the same screens, a small menu (espresso, latte, croissant,
water), stock, a supplier, two tables, two practice colleagues and a count
waiting for a manager. Every screen shows a striped **PRACTICE** banner while
it is on, and **Stop practising** goes back to the café. Nothing done in
practice reaches the café's books: while practising, the database answers as
the person's practice twin, in the practice café, and every rule that keeps
one café's records from another's keeps them apart. Each role has its tasks
(sell two lattes by card, close the drawer, approve a count…), ticked as they
are done; whoever keeps the staff sees on the Practice page who is ready.

Nothing recorded changes. Rehearsed with `tests/sql/practice.test.sql` and
every other test.

It is applied by the owner, in Supabase's SQL editor, after `0095`:

1. Open the file `supabase/migrations/0096_practice.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0097`

Migration `0097` brings **Reports → Where people get stuck**, for the owner:
each time the database refuses something on a screen, or someone opens a
screen's help, it is noted with the screen, what was said, who and whether it
was practice. The report lists the screens that stop people most, by how
many people and which roles, with what was said most, over the last 7, 30 or
90 days. Notes are kept 180 days.

Nothing recorded changes. Rehearsed with `tests/sql/stuck.test.sql` and
every other test.

It is applied by the owner, in Supabase's SQL editor, after `0096`:

1. Open the file `supabase/migrations/0097_stuck.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0098`

> **On the live database, do not run `0098` now.** It was passed over, and
> `0099` to `0120` went in without it; `0121` puts it underneath them (see
> "After `0121`"). A new database runs every file in order, `0098` in its turn.

Migration `0098` brings **use-by for everything that goes off**:

- Each item says once how it keeps, on its page under Inventory: it doesn't go
  off, it keeps some days from delivery, or each delivery has the date on its
  pack. Packaging and consumables start as "doesn't go off"; Today lists the
  rest for whoever sets items up.
- A delivery of what goes off comes in with its use-by (typed from the pack,
  or worked out from its days), and is sold oldest first.
- A batch recipe says how long it keeps, or ticks "It doesn't go off".
- Today, the dashboard, the phone and the till warn ahead of time (a day by
  default: Settings → Rules, "Warn of a use-by this many hours ahead"); the
  till marks a product to sell first, or past its use-by.
- Settings → Rules, "Selling stock past its use-by": sold with a warning (the
  default), or refused unless a manager approves with their PIN.

Nothing recorded changes: lots start with each item's next delivery.
Rehearsed with `tests/sql/use_by.test.sql` and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0097`:

1. Open the file `supabase/migrations/0098_use_by.sql` on GitHub, press **Raw**,
   select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0099`

Migration `0099` brings **the security fixes of plan 7**:

- Clocking from a phone is only near the shop, or inside it, once the place
  has its spot: Settings → **Where each place is**, stand at the place with a
  phone or tablet and press **Here** (150 m by default). A place with no spot
  clocks as before.
- Settings → Rules, **Lock a till nobody touches after this many minutes**:
  off (0) by default. A locked till asks the person signed in for their PIN.
- The owner is alerted when someone who may see the books signs in from a new
  device, and when three or more screens fail in an hour; Reports → Where
  people get stuck counts the screens that failed.
- The database's functions name where they look (no change you can see).

Nothing recorded changes. Rehearsed with `tests/sql/security_fixes.test.sql`
and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0098`:

1. Open the file `supabase/migrations/0099_security_fixes.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0100`

Migration `0100` brings **speed (plan 8, steps 1 and 2)**:

- The dashboard and the daily brief no longer work out every alert each time
  they open: an answer from the last minute is used (an alert can show up to a
  minute late; the phones' warnings are every five minutes as before).
- A day's voids and refunds are found by their own index.
- **Speed**, for the system's administrators only (you, the owner of the
  system; never a café you sell to): Settings → "For the system's
  administrators: Speed". It measures this device to the app, the app to the
  database, and each slow screen's call, and keeps what you measure so you
  can send it.

Nothing recorded changes. Rehearsed with `tests/sql/speed.test.sql` and every
other test.

It is applied by the owner, in Supabase's SQL editor, after `0099`:

1. Open the file `supabase/migrations/0100_speed.sql` on GitHub, press
   **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0101`

Migration `0101` brings **the till that waits less for the internet**:

- With no internet, a quick sale may now carry the cashier's own discount
  (within their cap, with its reason) and the customer chosen before the
  connection dropped; the customer's points are earned when the sale is sent.
- What a till keeps while offline is kept encrypted on that device.
- A manager is alerted ("Tills keeping sales") when a till has kept sales half
  an hour or more without sending them.

Nothing recorded changes. Rehearsed with `tests/sql/offline_first.test.sql`
and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0100`:

1. Open the file `supabase/migrations/0101_offline_first.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0102`

Migration `0102` brings **tax, built in and off, and other accounts**:

- Chart of Accounts → Add an account offers **Another asset** (a deposit
  paid, a loan given) and **Another debt** (owed to a partner), besides an
  income, a cost, a bank, a loan and equipment.
- Settings → **Tax**: off. When the café is asked for tax, the owner turns it
  on with its kind and rate (prices include it). From then on, the tax part of
  each sale is owed (2600), not income; a refund gives it back; the month's
  tax collected, given back, paid and owed is shown under it.

Nothing recorded changes. Rehearsed with `tests/sql/tax_and_accounts.test.sql`
and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0101`:

1. Open the file `supabase/migrations/0102_tax_and_accounts.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0103`

Migration `0103` brings **supplier bills in dollars and dinars**:

- Vendors → Record a bill: **Of it, in dollars ($)** and **Dinars a dollar**.
  The books stay in dinars; the bill keeps its dollars and rate beside them.
- Paying a bill with dollars owed: **The dollars owed, in dollars** (handed
  over from the till or the safe) or **in dinars at a rate** typed then. The
  difference from what the dollars were carried at goes to 6950 Exchange
  differences by itself.
- Vendors shows what is owed in dollars and what it is carried at; at month
  end, **Value again at month end** at a rate typed once.

Nothing recorded changes. Rehearsed with `tests/sql/dollar_bills.test.sql`
and every other test.

It is applied by the owner, in Supabase's SQL editor, after `0102`:

1. Open the file `supabase/migrations/0103_dollar_bills.sql` on GitHub,
   press **Raw**, select all of it and copy it.
2. In Supabase: the project → **SQL Editor** → **New query**; paste it, and
   press **Run**. If Supabase says it found possible problems, choose to run
   it anyway.
3. **Success. No rows returned** is the answer.

## After `0104`

Migration `0104` brings **the cashier scorecard**: Reports → **Cashier
scorecard**, for you and the managers (cashiers do not see it). Each person
who took the money over the last 7, 30 or 90 days, ranked fairly: their sales
an hour worked against what the café usually sells in the same hours of the
same weekdays (100 is as usual), with their bills, average bill, items and
add-ons a bill, voids, refunds, discounts and drawers' over or short.

Nothing recorded changes. Rehearsed with `tests/sql/cashier_scorecard.test.sql`.
Applied after `0103`, as each one before it: open
`supabase/migrations/0104_cashier_scorecard.sql` on GitHub, **Raw**, copy all
of it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0105`

Migration `0105` brings **a target margin for each product or category**: on
Products, a product (or its category) says the margin it aims for; the price
form suggests the price that reaches it from what the product costs now, and
Products marks a product a cost rise has taken under its target. None set:
the café's, as before. Nothing recorded changes. Rehearsed with
`tests/sql/target_margin.test.sql`. Applied after `0104`, as each one before
it: open `supabase/migrations/0105_target_margin.sql` on GitHub, **Raw**, copy
all of it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0106`

Migration `0106` brings **sale days**: Settings → Sale days, "N% off, from
this day to that day", hours optional, on everything or with some categories
left out. Each till shows it at the top and gives it as the bill's discount by
itself (add-ons, meal deals and marked-down products at their own price); a
discount a cashier gives is never added to it: the bigger one wins. It ends by
itself, or is stopped. Reports → Sale days shows each one's result against the
weeks before. Rehearsed with `tests/sql/sale_days.test.sql`. Applied after
`0105`, as each one before it: open `supabase/migrations/0106_sale_days.sql`
on GitHub, **Raw**, copy all of it, paste it into Supabase's **SQL Editor** →
**New query**, **Run**.

## After `0107`

Migration `0107` brings **packing at the till**: Settings → Packing, which
stock items are packing (a bag, a cup, a lid, a box), how many of each an
order takes by default to take away and for delivery (a bag: 1), and what
each size goes out in (a large cup and its lid). The pay screen shows them
with + and −; dine-in takes none. What each order went out in leaves stock at
its average cost, to its own account, **5500 Packaging**, made the first time
packing is set up; the products' cost is unchanged. Reports → Packing shows it
by day, by way of selling, by cashier and by order. Rehearsed with
`tests/sql/packing.test.sql`. Applied after `0106`, as each one before it:
open `supabase/migrations/0107_packing.sql` on GitHub, **Raw**, copy all of
it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0108`

Migration `0108` brings **plans, parts and the type of business**: each
business is a café, bakery, restaurant or supplier, on the Starter, Complete or
Business plan. The Sixty's is a café on the Business plan with every part on,
so nothing changes for it. Settings → Plan and parts shows each part; the
owner may turn one off (and on again) with why. A part that is off is hidden
from the menu and its work is refused by the database; the books still run
underneath. The system's administrators change a business's plan on
Settings → Businesses and plans. Rehearsed with
`tests/sql/plans_and_parts.test.sql`. Applied after `0107`, as each one before
it: open `supabase/migrations/0108_plans_and_parts.sql` on GitHub, **Raw**,
copy all of it, paste it into Supabase's **SQL Editor** → **New query**,
**Run**.

## After `0109`

Migration `0109` brings **running many businesses**: the administrators'
page (Settings → Businesses and plans) shows each business's last sale,
today's sales, errors, tills keeping sales, problems sent to support, its plan,
paying and the pilot group. "Something's wrong?" can send a problem to the
system's support too. The owner allows support to look for 1 to 72 hours
(Settings → Support and your data), read-only, each visit recorded, and may
take it back. A business paid until a day has 7 days' grace, then the system
only shows what is kept, then an administrator may close it; its owner can
download all its data at any time. The Sixty's is paid with no end: nothing
changes for it. Rehearsed with `tests/sql/running_many.test.sql`. Applied
after `0108`, as each one before it: open
`supabase/migrations/0109_running_many.sql` on GitHub, **Raw**, copy all of
it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0110`

Migration `0110` brings **the restaurant parts**, each off for a café until
the owner turns it on (Settings → Plan and parts): kitchen screens and
stations (Menu → Kitchen; Settings → Kitchen stations), courses and seats on a
bill's lines, sent to the kitchen course by course, two bills joined into one,
and reservations with the waiting list (Menu → Reservations). Nothing changes
for The Sixty's until a part is turned on. Rehearsed with
`tests/sql/restaurant.test.sql`. Applied after `0109`, as each one before it:
open `supabase/migrations/0110_restaurant.sql` on GitHub, **Raw**, copy all
of it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0111`

Migration `0111` brings **the supplier parts**, off for a café until the
owner turns them on (Settings → Plan and parts): Menu → Wholesale, with
quotes invoiced at their own prices, delivery notes out with the driver and
signed for, credit notes, each customer's own prices, and a stock item put on
the menu as it is or by the carton. Rehearsed with
`tests/sql/supplier.test.sql`. Applied after `0110`, as each one before it:
open `supabase/migrations/0111_supplier.sql` on GitHub, **Raw**, copy all of
it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0112`

Migration `0112` brings **social insurance and the payslip**, off until the
owner turns it on (Payroll → Social insurance): the café's part (12%) and the
person's (5%) of each salary, taken when a payroll is approved, each person
left out while on a trial period; what each month owes the government, paid
from the bank or the safe; and each person's payslip, printed from the
payroll. Rehearsed with `tests/sql/social_insurance.test.sql`. Applied after
`0111`, as each one before it: open
`supabase/migrations/0112_social_insurance.sql` on GitHub, **Raw**, copy all of
it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0113`

Migration `0113` brings **loyalty points as money owed**, off until the owner
turns it on (Settings → Loyalty points as money owed): the points customers
hold are owed at the reward's value, a cost as they are earned, and owed no
more when they are spent. Rehearsed with `tests/sql/loyalty_owed.test.sql`.
Applied after `0112`, as each one before it: open
`supabase/migrations/0113_loyalty_owed.sql` on GitHub, **Raw**, copy all of it,
paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0114`

Migration `0114` closes **three of the books' smaller gaps**: a payment from
the till recorded a day late explains that day's short (a cost of that day,
today's drawer untouched); a prepaid expense is changed until its first share
is posted, and each month's share is posted by itself overnight; a payroll's
cost is shared between places by the hours clocked at each. Rehearsed with
`tests/sql/books_small_gaps.test.sql`. Applied after `0113`, as each one before
it: open `supabase/migrations/0114_books_small_gaps.sql` on GitHub, **Raw**,
copy all of it, paste it into Supabase's **SQL Editor** → **New query**,
**Run**.

## After `0115`

Migration `0115` closes **the supplier's smaller gaps**: a supplier's refund
of a credit in cash or to the bank is its own button on Vendors (They paid it
back…); credit notes and bills are dated as the supplier dated them, within
open months. Rehearsed with `tests/sql/supplier_gaps.test.sql`. Applied after
`0114`, as each one before it: open
`supabase/migrations/0115_supplier_gaps.sql` on GitHub, **Raw**, copy all of
it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0116`

Migration `0116` brings **the dollar's rate typed with each payment**: the
till offers the last rate a manager used and the cashier types today's; within
2% of it (the owner may set another band on Sales → Dollars) it is taken, and
beyond it a manager approves it with their PIN. How old the last rate is no
longer stops dollars being taken. Sales → Dollars shows the rates each person
used this week. Rehearsed with `tests/sql/dollar_rate_typed.test.sql`. Applied
after `0115`, as each one before it: open
`supabase/migrations/0116_dollar_rate_typed.sql` on GitHub, **Raw**, copy all
of it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0117`

Migration `0117` brings **budgets**: Reports → Against last year and the
budget shows each revenue and cost account beside the same days a year before
and the budget, and the owner or the accountant sets this month's budget there
(started from last month's figures with one press). Rehearsed with
`tests/sql/budgets.test.sql`. Applied after `0116`, as each one before it: open
`supabase/migrations/0117_budgets.sql` on GitHub, **Raw**, copy all of it,
paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0118`

Migration `0118` brings **the menu on customers' phones**, off until the owner
turns it on (Settings → The menu on customers' phones): print its QR for the
tables; customers choose on their phone and show the waiter their order as a
QR, which the till's scanner adds to the bill. Rehearsed with
`tests/sql/qr_menu.test.sql`. Applied after `0117`, as each one before it:
open `supabase/migrations/0118_qr_menu.sql` on GitHub, **Raw**, copy all of it,
paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0119`

Migration `0119` brings **orders sent from phones to the till**, off until
the owner turns each on (Settings → The menu on customers' phones): a table's
order straight to the till, and orders to take away or deliver. Each waits at
the till (From phones) to be added to the order or turned down; it is paid at
the café as always. Rehearsed with `tests/sql/phone_orders.test.sql`. Applied
after `0118`, as each one before it: open
`supabase/migrations/0119_phone_orders.sql` on GitHub, **Raw**, copy all of it,
paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0120`

Migration `0120` brings **practice for each type of business**: a practice café
of the real café's type, with the restaurant's tasks (send a table's order to
the kitchen, take a reservation) and the supplier's (make a quote, send a
delivery note) wherever those parts are on. Rehearsed with
`tests/sql/practice_by_type.test.sql`. Applied after `0119`, as each one before
it: open `supabase/migrations/0120_practice_by_type.sql` on GitHub, **Raw**,
copy all of it, paste it into Supabase's **SQL Editor** → **New query**,
**Run**.

## After `0121`

**Do not run `0098` now.** The live database was given `0099` to `0120` without
`0098` (found on 16 November 2026: the instructions then said to paste from
`0099`). Nothing failed, because the app carries on without use-by; but use-by
itself was not there. Run as it is now, `0098` would put its older rules and
alerts on top of `0099`'s and `0101`'s.

Migration `0121` is `0098` for that database: the same statements, put
underneath the later ones. It brings everything under "After `0098`" above (how
each item keeps, a delivery's own use-by, the warnings ahead of time, the
till's marks and its last guard). Where `0098` was applied in its turn it does
nothing, so a new database runs every file in order as always.

Rehearsed on a copy built as the live database was (every migration but
`0098`, then `0121`): its tables, columns, functions, grants, triggers and
policies end the same as a database built in order, line for line
(`scripts/test-sql.sh`, "0098 late"), and before that copy was repaired its
982 functions matched the live database's one for one. Applied after `0120`:
open `supabase/migrations/0121_use_by_late.sql` on GitHub, **Raw**, copy all of
it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0122`

Migration `0122` gives **a fixed `search_path` to the last 24 helper
functions**, which ends the security advisor's warning "Function Search Path
Mutable". A function with none looks for the tables and functions it names
wherever its caller says to look first; with a fixed one it only ever looks in
the system's own. None of these runs with raised rights and nobody but the
owner may add a table or a function, so it could not be used against the café
today; this closes it for good.

Nothing recorded changes and nothing answers differently. The cost, measured:
1 to 4 millionths of a second a call (a sale of ten lines: well under a
thousandth of a second; a report over 100,000 lines: about a third of a second
at most). Rehearsed with `tests/sql/search_path.test.sql`. Applied after
`0121`: open `supabase/migrations/0122_helpers_search_path.sql` on GitHub,
**Raw**, copy all of it, paste it into Supabase's **SQL Editor** → **New
query**, **Run**.

## After `0123`

Migration `0123` moves **the `citext` add-on out of the public schema**, which
ends the security advisor's warning "Extension in Public". `citext` is behind
one column, a member's email. Installed in `public`, the schema the app reads
through, its 47 small functions showed up as if they were the system's own,
callable by anyone. It moves to `extensions`, where Supabase keeps add-ons.

This was the one known difference between the live database and every
rehearsal ("identical, but for the schema `citext` lives in"); after it there
is none. Nothing recorded changes; an email is the same person however its
letters are written, as before. Rehearsed with
`tests/sql/search_path.test.sql`, and by moving `citext` to `public` in a copy
and back with this file. Applied after `0122`: open
`supabase/migrations/0123_citext_to_extensions.sql` on GitHub, **Raw**, copy all
of it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

If it answers "must be owner of extension citext", nothing was changed: say so,
and Supabase's support moves it (it is their add-on to move).

## After `0124`

Migration `0124` does three things the owner approved on 29 November (plan
13, item 3, [`docs/TUTORIALS.md`](../TUTORIALS.md)):

1. **Products and prices come with the till.** A café on the Starter plan
   changes its own prices and adds its own products; they take no stock
   ("Recipes are not in this plan"). Recipe lines, batch recipes and target
   margins still need the recipes part (Complete and Business).
2. **Courses and seats** are kept on a bill only while the courses part is on.
3. **Practice follows what is on**: a person is given a tutorial only when
   their role can do it, every part it needs is on, and its own switch is on
   (loyalty, packing, deals, phone orders, the till lock …). The "change a
   price" task asks for recipe editing, which changing a price needs.

Nothing recorded changes. Rehearsed with `tests/sql/menu_for_every_plan.test.sql`
and the whole SQL suite. Applied after `0123`: open
`supabase/migrations/0124_menu_for_every_plan.sql` on GitHub, **Raw**, copy all
of it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## After `0125`

Migration `0125` gives the practice café what the tutorials practise with
(plan 13): a customer on account (a hotel), a dollar rate a manager used, and
a meal deal (an espresso and a croissant). It adds ten tasks for the till: a
split payment, paid in dollars, a customer's points, a tip, a meal deal, the
kitchen's screen, courses and seats, bills joined, a pre-order, and the
customer's screen. Each is shown only where the café uses it, as `0124` says.
A screen that is only looked at is ticked when it is opened while practising.

Nothing recorded changes; a practice café made before gets these when it is
made fresh (Practice → Start again). Applied after `0124`: open
`supabase/migrations/0125_practice_tutorials.sql` on GitHub, **Raw**, copy all
of it, paste it into Supabase's **SQL Editor** → **New query**, **Run**.

## Clearing the test records

Every record of trading in the live database so far is a test (the owner, 25
September 2026). They are cleared **when the owner says so**, and not before,
with [`supabase/remediation/reset-test-data.sql`](../../supabase/remediation/reset-test-data.sql):

1. It keeps the business and its locations, the chart of accounts, the people
   and their roles, the menu (products, their sizes, categories, photos,
   prices, recipes, and the add-ons with their groups, prices and recipes),
   the stock items and their units, suppliers and who each item is bought
   from, tables, the café's rules and their history, the people who work here
   (with their pay and PINs), the customers and their addresses, and the audit
   trail, which gains one line saying what was cleared.
2. It clears sales (with their add-ons), open bills, voids and refunds, cash
   sessions, drawer counts and cash moved (each branch keeps its drawer), stock
   movements, the stock sent between places, losses and giveaways and their
   reviews, counts and batches with their lots
   (what was made stays kept batch by batch, from nothing), purchase orders,
   deliveries, returns to suppliers, supplier bills, payments and credits,
   expenses, the schedule, the hours and every PIN typed at the till,
   advances, payrolls and salary payments, the customers' points, which
   document went with which record (the files stay in Storage's `documents`
   bucket: remove them there if they should go too), the bank's statements
   with the lines they tick, the prepaid expenses with their shares, every
   journal and period, and the
   document numbers (journals start again at 1001, the café's bill numbers at
   0001, the cash sessions, refunds, orders, returns, credits, payrolls and
   transfers at 1).
3. Run it in the SQL editor with the confirmation set in the same session:
   `set sixties.reset = 'dry run';` first — it clears, checks, reports what it
   would clear and changes nothing — then
   `set sixties.reset = 'clear the test records';`. It is one transaction, and
   refuses without the confirmation, once a period is locked, or when a table
   it does not know holds records. `scripts/test-sql.sh` rehearses all of it
   on a day of test trading.
4. Then the opening balances (step 7): **Inventory → Opening stock** for each
   item before the first sale; open the drawer on the till, counting what is
   in it; and the float with **Sales → Move Cash**.
