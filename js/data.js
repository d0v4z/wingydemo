/* Wingy · Tariq el Jdideh, Beirut.
   PRICES: set each item's price in USD (e.g. 6.5). null shows "price on WhatsApp". */
window.CD = (function () {
  var WA = '9613859954';
  var PHONE = '+9613859954';
  var MAP = 'https://www.google.com/maps/search/?api=1&query=Wingy+Tariq+El+Jdideh+Beirut';
  var IG = 'https://www.instagram.com/wingy.lb/';
  var TT = '';

  var ITEMS = [
    { id: 'wings', cat: 'wings', en: 'Wingy Wings', ar: 'جوانح وينغي', price: null, n: '01',
      desc: 'The signature. Juicy wings, made the Wingy way.', descAr: 'السر تبعنا. جوانح طرية عطريقة وينغي.' },
    { id: 'fried-wings', cat: 'wings', en: 'Fried Wings', ar: 'جوانح مقلية', price: null, n: '02',
      desc: 'Crispy outside, juicy inside. Fried the second you order.', descAr: 'مقرمشة من برّا وطرية من جوّا. بتنقلى لما تطلب.' },
    { id: 'shrimp', cat: 'shrimp', en: 'Shrimp', ar: 'قريدس', price: null, n: '03',
      desc: 'Golden shrimp, made fresh to order.', descAr: 'قريدس دهبي، بينعمل طازة عالطلب.' },
    { id: 'fries', cat: 'fries', en: 'Fries', ar: 'بطاطا', price: null, n: '04',
      desc: 'Hot, crispy, salted right. Goes with everything.', descAr: 'سخنة، مقرمشة وملحها مظبوط. بتمشي مع كل شي.' }
  ];
  ITEMS.forEach(function (i) { i.img = ''; i.tag = ''; });

  var CATS = [
    { id: 'wings', en: 'Wings', ar: 'جوانح' },
    { id: 'shrimp', en: 'Shrimp', ar: 'قريدس' },
    { id: 'fries', en: 'Fries', ar: 'بطاطا' }
  ];

  var T = {
    en: {
      nav_menu: 'Menu', nav_visit: 'Find us', nav_order: 'Order', order_now: 'Order on WhatsApp', see_menu: 'See the menu',
      eyebrow: 'Tariq el Jdideh, Beirut', h1a: 'Wings.', h1b: 'Shrimp.', h1c: 'Fries.',
      lead: 'Fried or saucy, made the second you order. Pick up or ask for delivery.',
      f1: 'on Instagram', f2: 'Beirut', f3: 'made to order', f2b: 'Tariq el Jdideh',
      menu_k: 'The menu', menu_t: 'Four things. Done right.', ask_price: 'Price on WhatsApp',
      proof_t: '39K people follow Wingy on Instagram.', proof_p: 'Watch what comes out of the kitchen every day.', follow_ig: 'Follow @wingy.lb',
      band: 'Hungry?', info: 'Add what you want, send it on WhatsApp, pay cash on pick-up or delivery.',
      call: 'Call', directions: 'Directions', ask: 'Ask a question', whatsapp: 'WhatsApp',
      foot_t: 'Wings, fried wings, shrimp and fries in Tariq el Jdideh, Beirut.', foot_menu: 'Menu', foot_table: 'Table menu', foot_order: 'Your order',
      made: 'Website by Yalla Website', follow: 'Follow', visit_k: 'Find us', c_wings: 'Wings', c_shrimp: 'Shrimp', c_fries: 'Fries', c_cup: '',
      add: 'Add', added: 'Added', cart: 'Your order', total: 'Total', from: 'from',
      menu_full_t: 'The menu', menu_p: 'Tap Add, then send your order on WhatsApp. Sauces and sizes: just ask.',
      search: 'Search…', drinks: 'Want a sauce, extra crispy or a bigger box? Ask on WhatsApp.',
      ord_t: 'Your order', ord_p: 'Check it, add your details, and send. It opens WhatsApp with everything filled in.',
      empty: 'Nothing here yet.', browse: 'See the menu',
      f_name: 'Your name', f_phone: 'Phone', f_type: 'How do you want it?', pickup: 'Pick up', delivery: 'Delivery',
      f_area: 'Area', f_addr: 'Building, floor, street', f_notes: 'Notes (sauce? extra crispy?)',
      send: 'Send order on WhatsApp', del_note: 'Delivery fee and timing confirmed on WhatsApp.', pay_note: 'Pay cash on pick-up or delivery.',
      table_t: 'Our menu', table_p: 'Tell us what you’d like.',
      wa_hi: 'Hi Wingy! I want to order:', wa_q: 'Hi Wingy! I have a question.', wa_o: 'Hi Wingy! I want to order:',
      need: 'Please add your name and phone.', needaddr: 'Please add your area and address for delivery.',
      subtotal: 'Total', lang: 'عربي', tag: '', tk1: 'Fried', tk2: 'Saucy', tk3: 'Crispy', tk4: 'Made to order'
    },
    ar: {
      nav_menu: 'المنيو', nav_visit: 'وينّا', nav_order: 'اطلب', order_now: 'اطلب عالواتساب', see_menu: 'شوف المنيو',
      eyebrow: 'طريق الجديدة، بيروت', h1a: 'جوانح.', h1b: 'قريدس.', h1c: 'بطاطا.',
      lead: 'مقلية أو بالصوص، بتنعمل بس تطلب. استلام أو اسأل عن التوصيل.',
      f1: 'على إنستغرام', f2: 'بيروت', f3: 'عالطلب', f2b: 'طريق الجديدة',
      menu_k: 'المنيو', menu_t: 'أربع أصناف. معمولين صح.', ask_price: 'السعر عالواتساب',
      proof_t: '٣٩ ألف شخص بيتابعوا وينغي على إنستغرام.', proof_p: 'شوف شو بيطلع من المطبخ كل يوم.', follow_ig: 'تابع ‎@wingy.lb',
      band: 'جوعان؟', info: 'زيد يلّي بدّك ياه، ابعته عالواتساب، وادفع كاش عند الاستلام أو التوصيل.',
      call: 'اتصل', directions: 'الموقع', ask: 'اسأل سؤال', whatsapp: 'واتساب',
      foot_t: 'جوانح، جوانح مقلية، قريدس وبطاطا بطريق الجديدة، بيروت.', foot_menu: 'المنيو', foot_table: 'منيو الطاولة', foot_order: 'طلبك',
      made: 'الموقع من Yalla Website', follow: 'تابعونا', visit_k: 'وينّا', c_wings: 'جوانح', c_shrimp: 'قريدس', c_fries: 'بطاطا', c_cup: '',
      add: 'زيد', added: 'انزاد', cart: 'طلبك', total: 'المجموع', from: 'من',
      menu_full_t: 'المنيو', menu_p: 'كبوس زيد وابعت طلبك عالواتساب. الصوص والأحجام: اسأل.',
      search: 'فتّش…', drinks: 'بدّك صوص، مقرمش زيادة أو علبة أكبر؟ اسأل عالواتساب.',
      ord_t: 'طلبك', ord_p: 'راجعه، زيد معلوماتك، وابعت. بيفتح واتساب وكل شي معبّى.',
      empty: 'بعد ما في شي هون.', browse: 'شوف المنيو',
      f_name: 'اسمك', f_phone: 'رقم التلفون', f_type: 'كيف بدّك ياه؟', pickup: 'استلام', delivery: 'توصيل',
      f_area: 'المنطقة', f_addr: 'البناية، الطابق، الشارع', f_notes: 'ملاحظات (صوص؟ مقرمش زيادة؟)',
      send: 'ابعت الطلب عالواتساب', del_note: 'كلفة ووقت التوصيل منأكّدهن عالواتساب.', pay_note: 'الدفع كاش عند الاستلام أو التوصيل.',
      table_t: 'المنيو', table_p: 'قلّنا شو بدّك.',
      wa_hi: 'مرحبا وينغي! بدّي اطلب:', wa_q: 'مرحبا وينغي! عندي سؤال.', wa_o: 'مرحبا وينغي! بدّي اطلب:',
      need: 'زيد اسمك ورقم تلفونك.', needaddr: 'زيد المنطقة والعنوان للتوصيل.',
      subtotal: 'المجموع', lang: 'EN', tag: '', tk1: 'مقلي', tk2: 'بالصوص', tk3: 'مقرمش', tk4: 'عالطلب'
    }
  };
  return { WA: WA, PHONE: PHONE, MAP: MAP, IG: IG, TT: TT, ITEMS: ITEMS, CATS: CATS, T: T };
})();
