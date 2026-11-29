import type { PhraseBook } from "./types";

/**
 * Practice (0096): the same app with pretend money and stock, in a practice
 * café of the person's own, with their role's tasks ticked as they do them.
 */
const phrases: PhraseBook = {
  // The banner on every screen.
  PRACTICE: { ar: "تدريب", ckb: "ڕاهێنان" },
  "Nothing here is real: no money, no stock, nothing in the books.": {
    ar: "لا شيء هنا حقيقي: لا مال ولا مخزون ولا شيء في الدفاتر.",
    ckb: "هیچ شتێک لێرە ڕاستەقینە نییە: نە پارە، نە کۆگا، نە هیچ لە دەفتەرەکان.",
  },
  "Your practice tasks": { ar: "مهام تدريبك", ckb: "ئەرکەکانی ڕاهێنانت" },
  "Stop practising": { ar: "أوقف التدريب", ckb: "ڕاهێنان ڕابگرە" },

  // The page.
  Practice: { ar: "التدريب", ckb: "ڕاهێنان" },
  "Carry on practising": { ar: "تابع التدريب", ckb: "بەردەوام بە لە ڕاهێنان" },
  "Start practising": { ar: "ابدأ التدريب", ckb: "دەست بە ڕاهێنان بکە" },
  "Start again with a fresh practice café? What you ticked stays ticked.": {
    ar: "هل تبدأ من جديد بمقهى تدريب جديد؟ ما أنجزته يبقى منجزًا.",
    ckb: "دووبارە بە کافێیەکی ڕاهێنانی نوێ دەست پێدەکەیتەوە؟ ئەوەی تەواوت کردووە وەک خۆی دەمێنێتەوە.",
  },
  "Start again from the first day": {
    ar: "ابدأ من جديد من اليوم الأول",
    ckb: "لە ڕۆژی یەکەمەوە دەست پێبکەرەوە",
  },
  "Practice has ended": { ar: "انتهى التدريب", ckb: "ڕاهێنان کۆتایی هات" },
  "This practice café is no more. Go back to the café, and start practice again when you want.": {
    ar: "مقهى التدريب هذا لم يعد موجودًا. عُد إلى المقهى، وابدأ التدريب من جديد متى شئت.",
    ckb: "ئەم کافێیەی ڕاهێنان چیتر نەماوە. بگەڕێوە بۆ کافێکە، و هەر کاتێک ویستت دووبارە دەست بە ڕاهێنان بکەرەوە.",
  },
  "Back to the café": { ar: "العودة إلى المقهى", ckb: "گەڕانەوە بۆ کافێ" },
  "This needs the database update 0096, which has not been applied yet.": {
    ar: "يحتاج هذا إلى تحديث قاعدة البيانات 0096، ولم يُطبَّق بعد.",
    ckb: "ئەمە پێویستی بە نوێکردنەوەی بنکەدراوەی 0096 هەیە، کە هێشتا جێبەجێ نەکراوە.",
  },
  "Practise your work in a practice café of your own: the same screens, a small menu, pretend money and stock. Nothing you do there reaches the café's books, so try everything, and make mistakes.":
    {
      ar: "تدرّب على عملك في مقهى تدريب خاص بك: الشاشات نفسها، وقائمة صغيرة، ومال ومخزون غير حقيقيين. لا شيء تفعله هناك يصل إلى دفاتر المقهى، فجرّب كل شيء، ولا تخشَ الخطأ.",
      ckb: "کارەکەت لە کافێیەکی ڕاهێنانی تایبەت بە خۆت ڕاهێنان پێبکە: هەمان شاشەکان، مینیوێکی بچووک، پارە و کۆگای ساختە. هیچ شتێک لەوێ ناگاتە دەفتەرەکانی کافێ، بۆیە هەموو شتێک تاقی بکەرەوە، و لە هەڵە مەترسە.",
    },
  "You are practising now. Every screen shows the practice banner.": {
    ar: "أنت تتدرّب الآن. كل شاشة تُظهر شريط التدريب.",
    ckb: "ئێستا ڕاهێنان دەکەیت. هەموو شاشەیەک شریتی ڕاهێنان پیشان دەدات.",
  },
  "Your tasks": { ar: "مهامك", ckb: "ئەرکەکانت" },
  "{done} of {n} done": { ar: "{done} من {n} منجزة", ckb: "{done} لە {n} تەواو کراون" },
  "You are ready: every task of your role is done.": {
    ar: "أنت جاهز: كل مهام دورك منجزة.",
    ckb: "ئامادەیت: هەموو ئەرکەکانی ڕۆڵەکەت تەواو کراون.",
  },
  "Done {when}": { ar: "أُنجزت {when}", ckb: "تەواو کرا {when}" },
  Go: { ar: "اذهب", ckb: "بڕۆ" },
  "Watch how": { ar: "شاهد كيف", ckb: "سەیر بکە چۆن" },
  "Your team's practice": { ar: "تدريب فريقك", ckb: "ڕاهێنانی تیمەکەت" },
  "Each person's tasks done in practice. Ready: every task of their role done.": {
    ar: "مهام كل شخص المنجزة في التدريب. جاهز: كل مهام دوره منجزة.",
    ckb: "ئەرکە تەواوکراوەکانی هەر کەسێک لە ڕاهێناندا. ئامادەیە: هەموو ئەرکەکانی ڕۆڵەکەی تەواو کراون.",
  },
  Role: { ar: "الدور", ckb: "ڕۆڵ" },
  "Last practised": { ar: "آخر تدريب", ckb: "دوایین ڕاهێنان" },
  "{done} of {n}": { ar: "{done} من {n}", ckb: "{done} لە {n}" },
  "Not started": { ar: "لم يبدأ", ckb: "دەستی پێنەکردووە" },
  "Practise first": { ar: "تدرّب أولًا", ckb: "سەرەتا ڕاهێنان بکە" },
  "New here? Practise your work in a practice café first: nothing you do there is real.": {
    ar: "جديد هنا؟ تدرّب على عملك في مقهى تدريب أولًا: لا شيء تفعله هناك حقيقي.",
    ckb: "نوێیت لێرە؟ سەرەتا لە کافێیەکی ڕاهێناندا ڕاهێنان بە کارەکەت بکە: هیچ شتێک لەوێ ڕاستەقینە نییە.",
  },

  "Practice is for the café's own people": {
    ar: "التدريب لأفراد المقهى أنفسهم",
    ckb: "ڕاهێنان بۆ خەڵکی خودی کافێیە",
  },

  "New here? Practise first": {
    ar: "جديد هنا؟ تدرّب أولًا",
    ckb: "نوێیت لێرە؟ سەرەتا ڕاهێنان بکە",
  },
  "{n} practice tasks left for your role. Nothing you do in practice is real.": {
    ar: "بقيت {n} من مهام التدريب لدورك. لا شيء تفعله في التدريب حقيقي.",
    ckb: "{n} ئەرکی ڕاهێنان بۆ ڕۆڵەکەت ماوە. هیچ شتێک لە ڕاهێناندا ڕاستەقینە نییە.",
  },
  "Try your work in a practice café of your own: nothing you do there is real.": {
    ar: "جرّب عملك في مقهى تدريب خاص بك: لا شيء تفعله هناك حقيقي.",
    ckb: "کارەکەت لە کافێیەکی ڕاهێنانی تایبەت بە خۆت تاقی بکەرەوە: هیچ شتێک لەوێ ڕاستەقینە نییە.",
  },

  // The tasks.
  "Open the drawer and count it": { ar: "افتح الدرج وعدّه", ckb: "دەخیلەکە بکەرەوە و بیژمێرە" },
  "On the till, press the drawer button, count the cash in it and open it.": {
    ar: "على شاشة البيع، اضغط زر الدرج، وعدّ النقود فيه وافتحه.",
    ckb: "لەسەر شاشەی فرۆشتن، دوگمەی دەخیلە دابگرە، پارەکەی ناوی بژمێرە و بیکەرەوە.",
  },
  "Sell 2 small lattes, paid by card": {
    ar: "بِع كوبين صغيرين من اللاتيه، الدفع بالبطاقة",
    ckb: "2 لاتێی بچووک بفرۆشە، بە کارت",
  },
  "On the till, press Menu, tap Latte and choose Small, twice, then Card.": {
    ar: "على شاشة البيع، اضغط القائمة، ثم لاتيه واختر صغير، مرتين، ثم بطاقة.",
    ckb: "لەسەر شاشەی فرۆشتن، مینیو دابگرە، لاتێ دابگرە و بچووک هەڵبژێرە، دوو جار، پاشان کارت.",
  },
  "Sell for cash and give change": {
    ar: "بِع نقدًا وأعطِ الباقي",
    ckb: "بە پارەی نەختینە بفرۆشە و باقی بدەرەوە",
  },
  "Sell an espresso, choose Cash and type 5000 as what the customer gave: the till says the change.":
    {
      ar: "بِع إسبريسو، واختر نقدًا واكتب 5000 على أنه ما دفعه الزبون: تُظهر الشاشة الباقي.",
      ckb: "ئێسپرێسۆیەک بفرۆشە، نەختینە هەڵبژێرە و 5000 بنووسە وەک ئەوەی کڕیار دای: شاشەکە باقییەکە دەڵێت.",
    },
  "Give a 10% discount": { ar: "أعطِ خصمًا بنسبة 10%", ckb: "داشکاندنی 10% بدە" },
  "Before paying, press Discount, choose 10% and a reason.": {
    ar: "قبل الدفع، اضغط خصم، واختر 10% وسببًا.",
    ckb: "پێش پارەدان، داشکاندن دابگرە، 10% و هۆکارێک هەڵبژێرە.",
  },
  "Serve a table: open its bill, add to it, then take payment": {
    ar: "خدمة طاولة: افتح فاتورتها، وأضف إليها، ثم استلم الدفع",
    ckb: "خزمەتی مێزێک بکە: پسوولەکەی بکەرەوە، شتی بۆ زیاد بکە، پاشان پارە وەربگرە",
  },
  "On Tables, tap Table 1, add two items, keep the bill, open it again and take payment.": {
    ar: "في الطاولات، اضغط الطاولة 1، وأضف مادتين، واحفظ الفاتورة، وافتحها مجددًا واستلم الدفع.",
    ckb: "لە مێزەکان، مێزی 1 دابگرە، دوو شت زیاد بکە، پسوولەکە هەڵبگرە، دووبارە بیکەرەوە و پارە وەربگرە.",
  },
  "Refund one item of a sale": {
    ar: "استرجع مادة واحدة من عملية بيع",
    ckb: "یەک شتی فرۆشتنێک بگەڕێنەوە",
  },
  "On Orders, find the sale, press Refund, choose the item and why.": {
    ar: "في الطلبات، ابحث عن البيع، واضغط استرجاع، واختر المادة والسبب.",
    ckb: "لە داواکارییەکان، فرۆشتنەکە بدۆزەوە، گەڕاندنەوە دابگرە، شتەکە و هۆکارەکە هەڵبژێرە.",
  },
  "Void a sale rung by mistake": {
    ar: "ألغِ بيعًا سُجّل خطأً",
    ckb: "فرۆشتنێک هەڵبوەشێنەوە کە بە هەڵە تۆمار کرا",
  },
  "On Orders, find the sale, press Void and say why.": {
    ar: "في الطلبات، ابحث عن البيع، واضغط إلغاء واذكر السبب.",
    ckb: "لە داواکارییەکان، فرۆشتنەکە بدۆزەوە، هەڵوەشاندنەوە دابگرە و هۆکارەکە بڵێ.",
  },
  "Count and close the drawer": { ar: "عدّ الدرج وأغلقه", ckb: "دەخیلەکە بژمێرە و دایبخە" },
  "At the end of the shift, press the drawer button, count the cash and close it.": {
    ar: "في نهاية الوردية، اضغط زر الدرج، وعدّ النقود وأغلقه.",
    ckb: "لە کۆتایی شەفتدا، دوگمەی دەخیلە دابگرە، پارەکە بژمێرە و دایبخە.",
  },
  "Record a batch you made": { ar: "سجّل دفعة صنعتها", ckb: "بەرهەمێک تۆمار بکە کە دروستت کرد" },
  "On Production, record a batch of the vanilla base: 5 L from milk and sugar.": {
    ar: "في الإنتاج، سجّل دفعة من قاعدة الفانيلا: 5 لترات من الحليب والسكر.",
    ckb: "لە بەرهەمهێنان، بەرهەمێکی بنکەی ڤانیلا تۆمار بکە: 5 لیتر لە شیر و شەکر.",
  },
  "Record something thrown away": { ar: "سجّل شيئًا رُمي", ckb: "شتێک تۆمار بکە کە فڕێدرا" },
  "On Stock, press Record a loss, choose the item, how much and why.": {
    ar: "في المخزون، اضغط تسجيل خسارة، واختر المادة والكمية والسبب.",
    ckb: "لە کۆگا، تۆمارکردنی زیان دابگرە، شتەکە، بڕەکەی و هۆکارەکەی هەڵبژێرە.",
  },
  "Count the stock and send the count": {
    ar: "اجرد المخزون وأرسل الجرد",
    ckb: "کۆگاکە بژمێرە و ژماردنەکە بنێرە",
  },
  "On Stock Count, start a count, type what is on the shelf, and send it.": {
    ar: "في جرد المخزون، ابدأ جردًا، واكتب ما على الرف، وأرسله.",
    ckb: "لە ژماردنی کۆگا، ژماردنێک دەست پێبکە، ئەوەی لەسەر ڕەفەکەیە بنووسە، و بینێرە.",
  },
  "Review Omar's count and approve it": {
    ar: "راجع جرد عمر ووافق عليه",
    ckb: "ژماردنەکەی عومەر بپشکنە و پەسەندی بکە",
  },
  "On Stock Count, at the practice kitchen, open the count Omar sent, look at what is short, and approve it.":
    {
      ar: "في جرد المخزون، في مطبخ التدريب، افتح الجرد الذي أرسله عمر، وانظر إلى الناقص، ووافق عليه.",
      ckb: "لە ژماردنی کۆگا، لە چێشتخانەی ڕاهێنان، ئەو ژماردنە بکەرەوە کە عومەر ناردی، سەیری کەمییەکان بکە، و پەسەندی بکە.",
    },
  "Order from the supplier": { ar: "اطلب من المورّد", ckb: "لە دابینکەر داوا بکە" },
  "On Purchasing, make an order to the practice supplier, approve it and send it.": {
    ar: "في المشتريات، أنشئ طلبية إلى مورّد التدريب، ووافق عليها وأرسلها.",
    ckb: "لە کڕین، داواکارییەک بۆ دابینکەری ڕاهێنان دروست بکە، پەسەندی بکە و بینێرە.",
  },
  "Receive a delivery": { ar: "استلم توريدًا", ckb: "بارێک وەربگرە" },
  "On Purchasing, receive what the supplier brought, with its prices.": {
    ar: "في المشتريات، استلم ما أحضره المورّد، مع أسعاره.",
    ckb: "لە کڕین، ئەوەی دابینکەر هێنای وەربگرە، لەگەڵ نرخەکانی.",
  },
  "Send stock from the kitchen to the branch": {
    ar: "أرسل مخزونًا من المطبخ إلى الفرع",
    ckb: "کۆگا لە چێشتخانەوە بنێرە بۆ لق",
  },
  "On Transfers, send coffee beans from the practice kitchen to the practice branch.": {
    ar: "في التحويلات، أرسل حبوب القهوة من مطبخ التدريب إلى فرع التدريب.",
    ckb: "لە گواستنەوەکان، دانەوێڵەی قاوە لە چێشتخانەی ڕاهێنانەوە بنێرە بۆ لقی ڕاهێنان.",
  },
  "Record an expense": { ar: "سجّل مصروفًا", ckb: "خەرجییەک تۆمار بکە" },
  "On Expenses, record what was paid, for what, and from where.": {
    ar: "في المصروفات، سجّل ما دُفع، ولماذا، ومن أين.",
    ckb: "لە خەرجییەکان، ئەوەی دراوە، بۆ چی، و لە کوێوە تۆمار بکە.",
  },
  "Change a price": { ar: "غيّر سعرًا", ckb: "نرخێک بگۆڕە" },
  "On Products, open Espresso and give it a new price.": {
    ar: "في المنتجات، افتح إسبريسو وأعطه سعرًا جديدًا.",
    ckb: "لە بەرهەمەکان، ئێسپرێسۆ بکەرەوە و نرخێکی نوێی بدەرێ.",
  },
  "Open three reports": { ar: "افتح ثلاثة تقارير", ckb: "سێ ڕاپۆرت بکەرەوە" },
  "On Reports, open any three, and read what each says.": {
    ar: "في التقارير، افتح أي ثلاثة، واقرأ ما يقوله كل منها.",
    ckb: "لە ڕاپۆرتەکان، هەر سێیەک بکەرەوە، و بیخوێنەرەوە هەر یەکەیان چی دەڵێت.",
  },
  // For each type of business (0120).
  "Send a table's order to the kitchen": {
    ar: "أرسل طلب طاولة إلى المطبخ",
    ckb: "داواکاری مێزێک بنێرە بۆ چێشتخانە",
  },
  "On Tables, open a table's bill, add a dish and press Send to the kitchen.": {
    ar: "في الطاولات، افتح فاتورة طاولة، أضف طبقًا واضغط أرسل إلى المطبخ.",
    ckb: "لە مێزەکان، پسوولەی مێزێک بکەرەوە، خواردنێک زیاد بکە و ناردن بۆ چێشتخانە دابگرە.",
  },
  "Take a reservation": { ar: "خذ حجزًا", ckb: "حیجزێک وەربگرە" },
  "On Reservations, add a booking: a name, the time and how many.": {
    ar: "في الحجوزات، أضف حجزًا: اسمًا والوقت والعدد.",
    ckb: "لە حیجزەکان، حیجزێک زیاد بکە: ناوێک، کات و ژمارە.",
  },
  "Make a quote for a customer": {
    ar: "اعمل عرض سعر لزبون",
    ckb: "نرخنامەیەک بۆ کڕیارێک دروست بکە",
  },
  "On Wholesale, choose a customer on account, add what they want and save the quote.": {
    ar: "في الجملة، اختر زبونًا بالحساب، أضف ما يريده واحفظ عرض السعر.",
    ckb: "لە کۆفرۆشی، کڕیارێکی هەژمار هەڵبژێرە، ئەوەی دەیەوێت زیاد بکە و نرخنامەکە پاشەکەوت بکە.",
  },
  "Send a delivery note with an invoice": {
    ar: "أرسل إشعار تسليم مع فاتورة",
    ckb: "پسوولەی گەیاندن لەگەڵ فاکتورێک بنێرە",
  },
  "On Wholesale, make a delivery note for an invoice, with the driver, and mark it out.": {
    ar: "في الجملة، اعمل إشعار تسليم لفاتورة مع السائق، وعلّمه كمُرسَل.",
    ckb: "لە کۆفرۆشی، پسوولەی گەیاندن بۆ فاکتورێک دروست بکە، لەگەڵ شۆفێرەکە، و بە نێردراو نیشانی بدە.",
  },
  // More of the till (plan 13).
  "Split a payment: part cash, part card": {
    ar: "قسّم الدفع: جزء نقدًا وجزء بالبطاقة",
    ckb: "پارەدان دابەش بکە: بەشێک نەختینە، بەشێک کارت",
  },
  "On the pay screen, press Split, take part in cash and the rest by card.": {
    ar: "في شاشة الدفع، اضغط تقسيم، وخذ جزءًا نقدًا والباقي بالبطاقة.",
    ckb: "لە شاشەی پارەدان، دابەشکردن دابگرە، بەشێک بە نەختینە و ئەوەی تر بە کارت وەربگرە.",
  },
  "Take payment in dollars": { ar: "خذ الدفع بالدولار", ckb: "پارە بە دۆلار وەربگرە" },
  "On the pay screen, press Dollars, type today's rate and the dollars handed over; the change is in dinars.":
    {
      ar: "في شاشة الدفع، اضغط دولار، واكتب سعر اليوم والدولارات المسلَّمة؛ الباقي بالدينار.",
      ckb: "لە شاشەی پارەدان، دۆلار دابگرە، نرخی ئەمڕۆ و ئەو دۆلارانەی دران بنووسە؛ باقییەکە بە دینارە.",
    },
  "Give a customer their points": { ar: "امنح الزبون نقاطه", ckb: "خاڵەکانی کڕیار بدە" },
  "On the till, press Customer, find or add them, then sell: they earn points, and take a reward when they have enough.":
    {
      ar: "على الصندوق، اضغط زبون، ابحث عنه أو أضفه، ثم بِع: يكسب نقاطًا، ويأخذ مكافأة عندما تكفي.",
      ckb: "لەسەر تیل، کڕیار دابگرە، بیدۆزەرەوە یان زیادی بکە، پاشان بفرۆشە: خاڵ کۆ دەکاتەوە، و کاتێک بەس بوو خەڵاتێک وەردەگرێت.",
    },
  "Add a tip to a sale": { ar: "أضف إكرامية إلى البيع", ckb: "بەخشیش بخە سەر فرۆشتن" },
  "On the pay screen, type the tip the customer leaves, then take payment.": {
    ar: "في شاشة الدفع، اكتب الإكرامية التي يتركها الزبون، ثم خذ الدفع.",
    ckb: "لە شاشەی پارەدان، ئەو بەخشیشە بنووسە کە کڕیار جێی دەهێڵێت، پاشان پارە وەربگرە.",
  },
  "Sell a meal deal": { ar: "بِع وجبة عرض", ckb: "ئۆفەرێک بفرۆشە" },
  "On the till, tap the deal, choose what goes in it, and take payment.": {
    ar: "على الصندوق، اختر العرض، واختر ما فيه، وخذ الدفع.",
    ckb: "لەسەر تیل، ئۆفەرەکە هەڵبژێرە، ئەوەی تێیدایە دیاری بکە، و پارە وەربگرە.",
  },
  "Mark an order ready, then done": {
    ar: "علّم الطلب جاهزًا، ثم منتهيًا",
    ckb: "داواکارییەک وەک ئامادە، پاشان وەک تەواو نیشانە بکە",
  },
  "On Kitchen, mark a ticket ready when it is made, and done when it has gone out.": {
    ar: "في المطبخ، علّم البطاقة جاهزة عند تحضيرها، ومنتهية عندما تخرج.",
    ckb: "لە چێشتخانە، کاتێک دروست کرا پسوولەکە وەک ئامادە نیشانە بکە، و کاتێک دەرچوو وەک تەواو.",
  },
  "Send a table's mains after the starters": {
    ar: "أرسل الأطباق الرئيسية للطاولة بعد المقبلات",
    ckb: "خواردنی سەرەکیی مێزێک دوای پێشخواردن بنێرە",
  },
  "On a table's bill, give each line its course and seat; send course 1 now, and course 2 when they are ready for it.":
    {
      ar: "في فاتورة الطاولة، حدّد لكل سطر طبقه ومقعده؛ أرسل الطبق 1 الآن، والطبق 2 عندما يكونون مستعدين له.",
      ckb: "لە پسوولەی مێزێکدا، بۆ هەر دێڕێک قۆناغ و کورسییەکەی دیاری بکە؛ قۆناغی 1 ئێستا بنێرە، و قۆناغی 2 کاتێک ئامادەن.",
    },
  "Join two bills": { ar: "ادمج فاتورتين", ckb: "دوو پسوولە یەک بخە" },
  "On a table's bill, press Join another bill and choose the other one: it all becomes one bill.": {
    ar: "في فاتورة الطاولة، اضغط ادمج فاتورة أخرى واختر الأخرى: تصبح كلها فاتورة واحدة.",
    ckb: "لە پسوولەی مێزێکدا، یەکخستنی پسوولەیەکی تر دابگرە و ئەوی تر هەڵبژێرە: هەمووی دەبێتە یەک پسوولە.",
  },
  "Take a pre-order with a deposit": {
    ar: "خذ طلبًا مسبقًا مع عربون",
    ckb: "داواکارییەکی پێشوەختە لەگەڵ پێشەکی وەربگرە",
  },
  "On the till, press Pre-orders: the customer's name, what they want, when they collect it and the deposit.":
    {
      ar: "على الصندوق، اضغط الطلبات المسبقة: اسم الزبون، وما يريده، ومتى يستلمه، والعربون.",
      ckb: "لەسەر تیل، داواکارییە پێشوەختەکان دابگرە: ناوی کڕیار، ئەوەی دەیەوێت، کەی وەریدەگرێت، و پێشەکییەکە.",
    },
  "Show the customer their own screen": {
    ar: "اعرض للزبون شاشته الخاصة",
    ckb: "شاشەی تایبەتی کڕیار پیشانی بدە",
  },
  "From the till's menu, open the customer's screen on the second display: they see what they are buying.":
    {
      ar: "من قائمة الصندوق، افتح شاشة الزبون على الشاشة الثانية: يرى ما يشتريه.",
      ckb: "لە لیستی تیل، شاشەی کڕیار لەسەر شاشەی دووەم بکەرەوە: دەبینێت چی دەکڕێت.",
    },
};

export default phrases;
