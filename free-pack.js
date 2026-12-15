/* حكّاوي — حزمة الأبطال (free-pack.js)
   أربع شخصيات اتعملت مخصوص لحكّاوي: أنوبيس، حورس، إيزيس، بس.
   مفيش فيها أي رسم أو صورة من حد تاني، فمفيش حقوق على استخدامها.
   الصور متخزنة كملفات ثابتة (free-pack-1.js) — مفيش أي اتصال بخدمة خارجية وقت التشغيل.
   عشان توقف الحزمة كلها بخطوة واحدة: خلي enabled:false، أو امسح الـscript tags من الصفحة.
*/
window.FREE_PACK = {
  enabled: true,
  label: 'أبطال أصلية',
  attribution: '',
  items: (function (a) { var out = []; (a || []).forEach(function (x) { if (Object.prototype.toString.call(x) === '[object Array]') out = out.concat(x); else out.push(x); }); return out; })(window.FREE_PACK_ITEMS)
};
