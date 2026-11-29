import type { PhraseBook } from "./types";

/**
 * The tutorials' captions (src/lib/help/tutorials.ts), shown under each
 * practice video and read aloud in the person's language.
 */
const phrases: PhraseBook = {
  // Open the drawer.
  "A sale in cash goes into an open drawer.": {
    ar: "البيع النقدي يدخل في درج مفتوح.",
    ckb: "فرۆشتنی نەختینە دەچێتە ناو چەکمەجەیەکی کراوە.",
  },
  "Paid in cash with the drawer shut, the till asks you to open it first.": {
    ar: "عند الدفع نقدًا والدرج مغلق، يطلب منك الصندوق فتحه أولًا.",
    ckb: "کاتێک بە نەختینە پارە دەدرێت و چەکمەجە داخراوە، تیل داوات لێدەکات سەرەتا بیکەیتەوە.",
  },
  "Count the cash in the drawer, and type what you counted.": {
    ar: "عُدّ النقد في الدرج، واكتب ما عددته.",
    ckb: "پارەی ناو چەکمەجەکە بژمێرە، و ئەوەی ژماردت بینووسە.",
  },
  "Open the drawer: cash sales go into it now.": {
    ar: "افتح الدرج: المبيعات النقدية تدخله الآن.",
    ckb: "چەکمەجەکە بکەرەوە: ئێستا فرۆشتنی نەختینە دەچێتە ناوی.",
  },

  // Sell by card.
  "Press Menu, and tap Latte.": {
    ar: "اضغط القائمة، ثم اختر لاتيه.",
    ckb: "مینیو دابگرە، و لاتێ هەڵبژێرە.",
  },
  "Tapped the wrong size? Take the line off with −.": {
    ar: "اخترت الحجم الخطأ؟ احذف السطر بـ −.",
    ckb: "قەبارەی هەڵەت هەڵبژارد؟ دێڕەکە بە − لابەرە.",
  },
  "Choose Small, twice: two small lattes.": {
    ar: "اختر صغير مرتين: كوبا لاتيه صغيران.",
    ckb: "دوو جار بچووک هەڵبژێرە: دوو لاتێی بچووک.",
  },
  "Press Card, and confirm. The sale is recorded.": {
    ar: "اضغط بطاقة، ثم أكّد. تم تسجيل البيع.",
    ckb: "کارت دابگرە، و پشتڕاستی بکەرەوە. فرۆشتنەکە تۆمار کرا.",
  },

  // Sell for cash.
  "Tap Espresso, then Cash.": {
    ar: "اختر إسبريسو، ثم نقدًا.",
    ckb: "ئێسپرێسۆ هەڵبژێرە، پاشان نەختینە.",
  },
  "Type what the customer gave you: the till shows the change to give.": {
    ar: "اكتب ما أعطاك الزبون: يُظهر الصندوق الباقي الذي تعيده.",
    ckb: "ئەوەی کڕیار پێی دایت بینووسە: تیل ئەو باقییە پیشان دەدات کە دەیدەیتەوە.",
  },
  "Confirm, and give the change. The sale is recorded.": {
    ar: "أكّد، وأعطِ الباقي. تم تسجيل البيع.",
    ckb: "پشتڕاستی بکەرەوە، و باقییەکە بدەرەوە. فرۆشتنەکە تۆمار کرا.",
  },

  // A discount.
  "Add what the customer is buying, then press Discount.": {
    ar: "أضف ما يشتريه الزبون، ثم اضغط خصم.",
    ckb: "ئەوەی کڕیار دەیکڕێت زیاد بکە، پاشان داشکاندن دابگرە.",
  },
  "Over your limit, the till asks for a manager's approval.": {
    ar: "فوق حدّك، يطلب الصندوق موافقة المدير.",
    ckb: "لە سنوورەکەت زیاتر بێت، تیل ڕەزامەندیی بەڕێوەبەر داوا دەکات.",
  },
  "Within it: 10%, and say why.": {
    ar: "ضمن حدّك: 10%، واذكر السبب.",
    ckb: "لە ناو سنوورەکەت: 10%، و هۆکارەکە بڵێ.",
  },
  "Pay. The discount and its reason are on the sale.": {
    ar: "ادفع. الخصم وسببه مسجّلان على البيع.",
    ckb: "پارە وەربگرە. داشکاندنەکە و هۆکارەکەی لەسەر فرۆشتنەکە تۆمارن.",
  },

  // A table's bill.
  "Tap the table, and add what they ordered.": {
    ar: "اختر الطاولة، وأضف ما طلبوه.",
    ckb: "مێزەکە هەڵبژێرە، و ئەوەی داوایان کردووە زیاد بکە.",
  },
  "Save: the bill waits on its table.": {
    ar: "احفظ: الفاتورة تنتظر على طاولتها.",
    ckb: "پاشەکەوتی بکە: پسوولەکە لەسەر مێزەکەی چاوەڕێ دەکات.",
  },
  "When they are ready to pay, tap the table again.": {
    ar: "عندما يكونون مستعدين للدفع، اختر الطاولة مرة أخرى.",
    ckb: "کاتێک ئامادەن پارە بدەن، دووبارە مێزەکە هەڵبژێرە.",
  },
  "Take payment. The table is free again.": {
    ar: "خذ الدفع. الطاولة متاحة من جديد.",
    ckb: "پارە وەربگرە. مێزەکە دووبارە بەتاڵە.",
  },

  // Close the drawer.
  "At the end of the shift, open the drawer panel.": {
    ar: "في نهاية الوردية، افتح لوحة الدرج.",
    ckb: "لە کۆتایی دەوامدا، پەنجەرەی چەکمەجەکە بکەرەوە.",
  },
  "Bills still open? Take payment for them, or cancel them, before counting.": {
    ar: "فواتير ما زالت مفتوحة؟ خذ دفعها أو ألغها قبل العدّ.",
    ckb: "پسوولەی کراوە ماوە؟ پێش ژماردن پارەیان وەربگرە، یان هەڵیانبوەشێنەرەوە.",
  },
  "Close the drawer. Any difference goes to the manager.": {
    ar: "أغلق الدرج. أي فرق يذهب إلى المدير.",
    ckb: "چەکمەجەکە دابخە. هەر جیاوازییەک بۆ بەڕێوەبەر دەچێت.",
  },

  // A loss.
  "Something spoilt or dropped: choose the kind of loss, and the item.": {
    ar: "شيء فسد أو سقط: اختر نوع الخسارة، والصنف.",
    ckb: "شتێک خراپ بوو یان کەوت: جۆری زیانەکە و کاڵاکە هەڵبژێرە.",
  },
  "Type how much was lost, and why.": {
    ar: "اكتب الكمية المفقودة، والسبب.",
    ckb: "بنووسە چەندە لەدەست چوو، و بۆچی.",
  },
  "Record the loss. A big one waits for a manager's approval.": {
    ar: "سجّل الخسارة. الكبيرة تنتظر موافقة المدير.",
    ckb: "زیانەکە تۆمار بکە. زیانی گەورە چاوەڕێی ڕەزامەندیی بەڕێوەبەر دەکات.",
  },

  // A batch.
  "Choose what you made, and how many batches.": {
    ar: "اختر ما صنعته، وعدد الدفعات.",
    ckb: "ئەوەی دروستت کرد هەڵبژێرە، و چەند دەفعە.",
  },
  "Record the batch: what it used comes off the stock, and what it made goes in.": {
    ar: "سجّل الدفعة: ما استُخدم يُخصم من المخزون، وما صُنع يُضاف إليه.",
    ckb: "دەفعەکە تۆمار بکە: ئەوەی بەکارهات لە کۆگا کەم دەبێتەوە، و ئەوەی دروست کرا دەچێتە ناوی.",
  },

  // A count.
  "Start the count.": { ar: "ابدأ الجرد.", ckb: "ژماردن دەست پێبکە." },
  "Type what you find on the shelf, item by item.": {
    ar: "اكتب ما تجده على الرف، صنفًا صنفًا.",
    ckb: "ئەوەی لەسەر ڕەفەکە دەیدۆزیتەوە بینووسە، کاڵا بە کاڵا.",
  },
  "Every item counted: submit it. A manager reviews it.": {
    ar: "كل الأصناف معدودة: أرسله. يراجعه المدير.",
    ckb: "هەموو کاڵاکان ژمێردران: بینێرە. بەڕێوەبەر پێیدا دەچێتەوە.",
  },

  // Approve a count.
  "Choose the place, and open the count waiting for review.": {
    ar: "اختر المكان، وافتح الجرد الذي ينتظر المراجعة.",
    ckb: "شوێنەکە هەڵبژێرە، و ئەو ژماردنە بکەرەوە کە چاوەڕێی پێداچوونەوەیە.",
  },
  "Check what is short or over.": {
    ar: "راجع ما هو ناقص أو زائد.",
    ckb: "سەیری ئەوە بکە چی کەمە یان زیادە.",
  },
  "Approve it: the stock is corrected. A count is approved by someone other than who counted it.": {
    ar: "وافق عليه: يُصحَّح المخزون. يوافق على الجرد شخص غير الذي عدّه.",
    ckb: "ڕەزامەندی بدە: کۆگا ڕاست دەکرێتەوە. ژماردن کەسێکی تر جگە لەوەی ژماردوویەتی ڕەزامەندی لەسەر دەدات.",
  },

  // A refund.
  "Find the sale, and press Refund.": {
    ar: "ابحث عن البيع، واضغط استرداد.",
    ckb: "فرۆشتنەکە بدۆزەرەوە، و گەڕاندنەوە دابگرە.",
  },
  "Say how many of each come back, and why.": {
    ar: "اذكر كم يعود من كل صنف، ولماذا.",
    ckb: "بڵێ چەند دانە لە هەر یەکێک دەگەڕێتەوە، و بۆچی.",
  },
  "Confirm: the money goes back the way it was paid.": {
    ar: "أكّد: يعود المال بالطريقة التي دُفع بها.",
    ckb: "پشتڕاستی بکەرەوە: پارەکە بەو ڕێگایە دەگەڕێتەوە کە پێی درابوو.",
  },

  // A void.
  "Find the sale, and press Void.": {
    ar: "ابحث عن البيع، واضغط إلغاء.",
    ckb: "فرۆشتنەکە بدۆزەرەوە، و هەڵوەشاندنەوە دابگرە.",
  },
  "Choose why it is voided: a void needs a reason.": {
    ar: "اختر سبب الإلغاء: الإلغاء يحتاج إلى سبب.",
    ckb: "هۆکاری هەڵوەشاندنەوە هەڵبژێرە: هەڵوەشاندنەوە هۆکاری پێویستە.",
  },
  "Confirm: the sale is cancelled, and what it took from stock comes back.": {
    ar: "أكّد: يُلغى البيع، ويعود ما أخذه من المخزون.",
    ckb: "پشتڕاستی بکەرەوە: فرۆشتنەکە هەڵدەوەشێتەوە، و ئەوەی لە کۆگا بردبووی دەگەڕێتەوە.",
  },

  // An order.
  "New order: choose the supplier, and what you need.": {
    ar: "طلب جديد: اختر المورّد، وما تحتاجه.",
    ckb: "داواکاریی نوێ: دابینکەر هەڵبژێرە، و ئەوەی پێویستتە.",
  },
  "Save the draft, then approve it. Over your limit, someone whose limit covers it approves it.": {
    ar: "احفظ المسودة، ثم وافق عليها. فوق حدّك، يوافق عليها من يغطيها حدّه.",
    ckb: "ڕەشنووسەکە پاشەکەوت بکە، پاشان ڕەزامەندی لەسەر بدە. لە سنوورەکەت زیاتر بێت، کەسێک ڕەزامەندی دەدات کە سنوورەکەی دەیگرێتەوە.",
  },
  "Mark it as sent when the supplier has it.": {
    ar: "علّمه كمُرسَل عندما يستلمه المورّد.",
    ckb: "کاتێک دابینکەر وەریگرت، وەک نێردراو نیشانەی بکە.",
  },

  // Receive.
  "Choose the order the supplier delivered: what it said is filled in.": {
    ar: "اختر الطلب الذي سلّمه المورّد: تُملأ بنوده تلقائيًا.",
    ckb: "ئەو داواکارییە هەڵبژێرە کە دابینکەر گەیاندی: ناوەڕۆکەکەی خۆی پڕ دەبێتەوە.",
  },
  "Check the quantities and the prices, then receive the goods.": {
    ar: "راجع الكميات والأسعار، ثم استلم البضاعة.",
    ckb: "بڕ و نرخەکان بپشکنە، پاشان کاڵاکان وەربگرە.",
  },
  "A price far from the usual one is checked with you first.": {
    ar: "السعر البعيد عن المعتاد يُراجَع معك أولًا.",
    ckb: "نرخێک کە دوور بێت لە نرخی ئاسایی، سەرەتا لەگەڵ تۆ پشتڕاست دەکرێتەوە.",
  },

  // A transfer.
  "Choose where the stock comes from, and where it goes.": {
    ar: "اختر من أين يأتي المخزون، وإلى أين يذهب.",
    ckb: "هەڵبژێرە کاڵاکە لە کوێوە دێت، و بۆ کوێ دەچێت.",
  },
  "Add the item, and how much.": {
    ar: "أضف الصنف، والكمية.",
    ckb: "کاڵاکە زیاد بکە، و بڕەکەی.",
  },
  "Send it. The other place receives it when it arrives.": {
    ar: "أرسله. يستلمه المكان الآخر عند وصوله.",
    ckb: "بینێرە. شوێنەکەی تر کاتێک گەیشت وەریدەگرێت.",
  },

  // An expense.
  "Describe the expense, and type the amount.": {
    ar: "صِف المصروف، واكتب المبلغ.",
    ckb: "خەرجییەکە باس بکە، و بڕەکەی بینووسە.",
  },
  "Choose where it was paid from. The account is suggested from the words.": {
    ar: "اختر من أين دُفع. يُقترح الحساب من الكلمات.",
    ckb: "هەڵبژێرە لە کوێوە دراوە. هەژمارەکە لە وشەکانەوە پێشنیار دەکرێت.",
  },
  "Post the expense.": { ar: "سجّل المصروف.", ckb: "خەرجییەکە تۆمار بکە." },

  // A price.
  "Open the product, then Sizes & prices.": {
    ar: "افتح المنتج، ثم الأحجام والأسعار.",
    ckb: "بەرهەمەکە بکەرەوە، پاشان قەبارە و نرخەکان.",
  },
  "Change a price, for each way of selling it.": {
    ar: "غيّر السعر، لكل طريقة بيع.",
    ckb: "نرخەکە بگۆڕە، بۆ هەر ڕێگایەکی فرۆشتن.",
  },
  "The new price is on the till at once.": {
    ar: "السعر الجديد على الصندوق فورًا.",
    ckb: "نرخە نوێیەکە دەستبەجێ لەسەر تیلە.",
  },

  // Reports.
  "Reports: the sales, the week, the month.": {
    ar: "التقارير: المبيعات، الأسبوع، الشهر.",
    ckb: "ڕاپۆرتەکان: فرۆشتن، هەفتە، مانگ.",
  },
  "Each opens with the latest figures. Choose other dates at the top.": {
    ar: "كل تقرير يفتح بأحدث الأرقام. اختر تواريخ أخرى في الأعلى.",
    ckb: "هەر یەکێک بە نوێترین ژمارەکان دەکرێتەوە. لە سەرەوە ڕێکەوتی تر هەڵبژێرە.",
  },
};

export default phrases;
