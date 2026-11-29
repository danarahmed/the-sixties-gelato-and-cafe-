/**
 * The tutorials' captions (plan 13, items 2 and 3; docs/TUTORIALS.md): for
 * each practice task, the words shown under its video, in English, in the
 * order they come. The recorder (tests/e2e/tutorials.e2e.mjs) says each one
 * as the screen reaches it, and writes down when, for each language it
 * records (src/lib/help/timings.json); the captions are these words in the
 * person's language at those times, and a device's voice can read them.
 * Their Arabic and Kurdish are in src/lib/i18n/phrases/tutorials.ts.
 */
export const TUTORIAL_CUES: Record<string, string[]> = {
  open_drawer: [
    "A sale in cash goes into an open drawer.",
    "Paid in cash with the drawer shut, the till asks you to open it first.",
    "Count the cash in the drawer, and type what you counted.",
    "Open the drawer: cash sales go into it now.",
  ],
  sell_card: [
    "Press Menu, and tap Latte.",
    "Tapped the wrong size? Take the line off with −.",
    "Choose Small, twice: two small lattes.",
    "Press Card, and confirm. The sale is recorded.",
  ],
  sell_cash: [
    "Tap Espresso, then Cash.",
    "Type what the customer gave you: the till shows the change to give.",
    "Confirm, and give the change. The sale is recorded.",
  ],
  discount: [
    "Add what the customer is buying, then press Discount.",
    "Over your limit, the till asks for a manager's approval.",
    "Within it: 10%, and say why.",
    "Pay. The discount and its reason are on the sale.",
  ],
  table_bill: [
    "Tap the table, and add what they ordered.",
    "Save: the bill waits on its table.",
    "When they are ready to pay, tap the table again.",
    "Take payment. The table is free again.",
  ],
  close_drawer: [
    "At the end of the shift, open the drawer panel.",
    "Bills still open? Take payment for them, or cancel them, before counting.",
    "Count the cash in the drawer, and type what you counted.",
    "Close the drawer. Any difference goes to the manager.",
  ],
  waste: [
    "Something spoilt or dropped: choose the kind of loss, and the item.",
    "Type how much was lost, and why.",
    "Record the loss. A big one waits for a manager's approval.",
  ],
  batch: [
    "Choose what you made, and how many batches.",
    "Record the batch: what it used comes off the stock, and what it made goes in.",
  ],
  count: [
    "Start the count.",
    "Type what you find on the shelf, item by item.",
    "Every item counted: submit it. A manager reviews it.",
  ],
  approve_count: [
    "Choose the place, and open the count waiting for review.",
    "Check what is short or over.",
    "Approve it: the stock is corrected. A count is approved by someone other than who counted it.",
  ],
  refund: [
    "Find the sale, and press Refund.",
    "Say how many of each come back, and why.",
    "Confirm: the money goes back the way it was paid.",
  ],
  void: [
    "Find the sale, and press Void.",
    "Choose why it is voided: a void needs a reason.",
    "Confirm: the sale is cancelled, and what it took from stock comes back.",
  ],
  order: [
    "New order: choose the supplier, and what you need.",
    "Save the draft, then approve it. Over your limit, someone whose limit covers it approves it.",
    "Mark it as sent when the supplier has it.",
  ],
  receive: [
    "Choose the order the supplier delivered: what it said is filled in.",
    "Check the quantities and the prices, then receive the goods.",
    "A price far from the usual one is checked with you first.",
  ],
  transfer: [
    "Choose where the stock comes from, and where it goes.",
    "Add the item, and how much.",
    "Send it. The other place receives it when it arrives.",
  ],
  expense: [
    "Describe the expense, and type the amount.",
    "Choose where it was paid from. The account is suggested from the words.",
    "Post the expense.",
  ],
  price: [
    "Open the product, then Sizes & prices.",
    "Change a price, for each way of selling it.",
    "The new price is on the till at once.",
  ],
  reports: [
    "Reports: the sales, the week, the month.",
    "Each opens with the latest figures. Choose other dates at the top.",
  ],
};
