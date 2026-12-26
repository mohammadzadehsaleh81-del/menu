// تنظیمات مشترک منو و پنل
window.FEATURES = [
  ['هدر', [['logo','لوگو',1],['banner','عکس پس‌زمینه‌ی هدر',1],['name','نام رستوران',1],['tagline','شعار',1],['notice','نوار اطلاعیه',1],['marquee','متحرک بودن اطلاعیه',0],['openStatus','نشان «باز است / بسته است»',0]]],
  ['پوستر و مناسبت‌ها', [['slider','اسلایدر پوستر و تبریک',1],['popup','پنجره‌ی اعلان هنگام ورود',0],['effect','افکت مناسبتی (برف، شکوفه و…)',0],['splash','صفحه‌ی خوش‌آمد',0]]],
  ['منو و غذاها', [['nav','نوار دسته‌ها',1],['search','جستجو',0],['featured','بخش «پیشنهاد ویژه»',1],['catImages','عکس سردر دسته‌ها',1],['images','عکس غذاها',1],['desc','توضیح غذا',1],['prices','قیمت',1],['details','صفحه‌ی جزئیات غذا (با لمس)',1],['gallery','چند عکس برای هر غذا',1],['video','ویدیوی غذا',1],['sizes','چند سایز و قیمت',1],['badges','برچسب‌ها (جدید، پرفروش)',1],['discount','قیمت خط‌خورده‌ی تخفیف',1],['extra','مواد، کالری، زمان آماده‌سازی',1],['soldOut','نمایش غذاهای تمام‌شده',1]]],
  ['امکانات مشتری', [['order','لیست انتخاب مشتری (برای گارسون)',0],['orderWhatsapp','ارسال لیست با واتساپ',0],['lang2','منوی دوزبانه (انگلیسی)',0],['darkBtn','دکمه‌ی حالت شب',0],['share','دکمه‌ی اشتراک‌گذاری',0],['toTop','دکمه‌ی برگشت به بالا',1],['anim','انیمیشن ظاهر شدن',1]]],
  ['پایین صفحه', [['footer','کل بخش پایین',1],['hours','ساعت کاری',1],['address','آدرس',1],['phone','تلفن',1],['instagram','اینستاگرام',1],['telegram','تلگرام',1],['whatsapp','واتساپ',1],['wifi','رمز وای‌فای',0],['map','دکمه‌ی مسیریابی',0],['footerText','متن پایانی',1]]]
];
window.isOn = function (data, key) {
  if (data.on && data.on[key] !== undefined) return data.on[key];
  var t = data.theme || {};               // سازگاری با نسخه‌ی قبلی
  if (key === 'search' && t.search !== undefined) return t.search;
  if (key === 'name' && t.hideName) return false;
  var found = false;
  window.FEATURES.forEach(function (g) { g[1].forEach(function (f) { if (f[0] === key) found = !!f[2]; }); });
  return found;
};
// تاریخ امروز تهران به شمسی، مثل 1405/10/05
window.jalaliToday = function () {
  var p = {};
  new Intl.DateTimeFormat('en-US-u-ca-persian', {year:'numeric', month:'2-digit', day:'2-digit', timeZone:'Asia/Tehran'})
    .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  return p.year + '/' + p.month + '/' + p.day;
};
window.toLatin = function (s) {
  return String(s).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
                  .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
};
window.jalaliNorm = function (s) {
  var m = window.toLatin(s || '').trim().match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
  return m ? m[1] + '/' + ('0' + m[2]).slice(-2) + '/' + ('0' + m[3]).slice(-2) : '';
};
window.inDates = function (x) {
  var t = window.jalaliToday(), a = window.jalaliNorm(x.from), b = window.jalaliNorm(x.to);
  return (!a || t >= a) && (!b || t <= b);
};
