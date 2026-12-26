var ASSETS=window.WORLD_ASSETS||{};
var HEROES=window.HERO_ASSETS||{};
// دمج مكتبة الشخصيات (cast.js) وحزمة الشخصيات المعروفة (famous.js) لو موجودين ومفعّلين
var CAST=(window.CAST_PACK&&window.CAST_PACK.enabled!==false)?window.CAST_PACK:null;
var FAMOUS=(window.FAMOUS_PACK&&window.FAMOUS_PACK.enabled!==false)?window.FAMOUS_PACK:null;
var FREE=(window.FREE_PACK&&window.FREE_PACK.enabled!==false&&window.FREE_PACK.items&&window.FREE_PACK.items.length)?window.FREE_PACK:null;
(function(){function add(l){(l||[]).forEach(function(it){if(it&&it.key&&it.img)HEROES[it.key]=it.img;});}
 if(CAST)CAST.groups.forEach(function(g){add(g.items);});
 if(FAMOUS)add(FAMOUS.items);
 if(FREE)add(FREE.items);})();
/* حكّاوي — الاستوديو: الطفل يختار مكان، يحط البطل، يكتب سطره، ويتكلم. الفيلم بيتسجل على جهازه. */
(function () {
  var W = 720, H = 1280, FPS = 24;
  var DUR = 9000;
  var cv = document.getElementById('cv'), ctx = cv.getContext('2d');
  var statusEl = document.getElementById('status');
  var editor = document.getElementById('editor'), result = document.getElementById('result');
  var vid = document.getElementById('vid'), dl = document.getElementById('dl');

  var state = { scene: 'garden', hero: 'boy', pos: 0.62, size: 0.52, line: '', mic: true, style: 'warm', dur: 9, multi: false, pose: 'auto', cine: true, line2: '', name: '', voiceClip: '', vA: 0, vT: 0, line2At: 0.64, voiceOn: true, storyLines: null };
  // رفيق البطل: بيقف جنبه في نفس المشهد
  var COMPANIONS = [
    { key: '',           name: 'لوحده',   scale: 0 },
    { key: 'c_cat',      name: 'قطة',     scale: 0.62 },
    { key: 'c_dog',      name: 'كلب',     scale: 0.66 },
    { key: 'c_rabbit',   name: 'أرنب',    scale: 0.58 },
    { key: 'c_sparrow',  name: 'عصفور',   scale: 0.42 },
    { key: 'c_turtle',   name: 'سلحفاة',  scale: 0.48 },
    { key: 'c_dove',     name: 'يمامة',   scale: 0.46 },
    { key: 'c_father',   name: 'بابا',    scale: 0.94 },
    { key: 'c_mother',   name: 'ماما',    scale: 0.92 },
    { key: 'c_grandfather', name: 'جدو',  scale: 0.90 },
    { key: 'c_grandmother', name: 'تيتة', scale: 0.88 }
  ];
  var compImgs = {};

  var plates = {}; Object.keys(ASSETS).forEach(function(k){ plates[k]=new Image(); });
  var hero = new Image();
  var heroImgs = { boy: hero };
  var ready = false, pending = 0;

  function onLoad() { pending++; }
  function done() { if (--pending === 0) { ready = true; buildLayers(); drawStill(); } }
  Object.keys(plates).forEach(function (k) {
    onLoad(); plates[k].onload = done; plates[k].onerror = done;
    plates[k].src = ASSETS[k];
  });
  onLoad(); hero.onload = done; hero.onerror = done; hero.src = ASSETS.hero;
  Object.keys(HEROES).forEach(function (k) {
    if (!HEROES[k]) return;
    var im = new Image(); heroImgs[k] = im;
    im.onload = function () {
      if (state.hero !== k) return;
      hero = im; heroStyled = null; heroStyledFor = null; buildLayers(); drawStill();
    };
    im.src = HEROES[k];
  });
  COMPANIONS.forEach(function (c) {
    if (!c.key || !HEROES[c.key]) return;
    var ci = new Image();
    ci.onload = function () { if (state.companion === c.key) drawStill(); };
    ci.src = HEROES[c.key];
    compImgs[c.key] = ci;
  });

  // ---------- رسم ----------
  var dust = [];
  for (var i = 0; i < 26; i++) {
    dust.push({ x: Math.random(), y: Math.random(), r: 1.2 + Math.random() * 2.4, a: 0.18 + Math.random() * 0.35, s: 0.06 + Math.random() * 0.12 });
  }


  // ---- رسم عربي صح على الكانفس ----
  // الكروم هنا بيرتّب كلمات السطر من الشمال لليمين (direction مش بيأثر)، فبنحسب مواضع الكلمات بنفسنا من اليمين.
  function arSpan(c, str, font) {
    var old = c.font; c.font = font;
    var words = String(str).split(' '), sw = c.measureText(' ').width, tot = 0;
    for (var i = 0; i < words.length; i++) tot += c.measureText(words[i]).width + (i ? sw : 0);
    c.font = old; return tot;
  }
  function arText(c, str, xRight, y, font, mode) {
    var words = String(str).split(' ');
    var pf = c.font, pa = c.textAlign, pd = c.direction;
    c.font = font; c.textAlign = 'right'; c.direction = 'rtl';
    var sw = c.measureText(' ').width, x = xRight;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], ww = c.measureText(w).width;
      if (mode === 'stroke+fill') c.strokeText(w, x, y);
      c.fillText(w, x, y);
      x -= (ww + sw);
    }
    c.font = pf; c.textAlign = pa; c.direction = pd;
    return x + sw;
  }
  function arCenter(c, str, y, font, mode) {
    return arText(c, str, W / 2 + arSpan(c, str, font) / 2, y, font, mode);
  }
  // نفس arCenter بس بيصغّر الخط لحد ما السطر يدخل في العرض المتاح (اسم الطفل ممكن يكون طويل)
  function arFit(c, str, y, font, maxW, mode) {
    var m = /(\d+(?:\.\d+)?)px/.exec(font), size = m ? parseFloat(m[1]) : 40;
    for (var s = size; s >= 16; s -= 2) {
      var f = font.replace(/\d+(?:\.\d+)?px/, s + 'px');
      if (arSpan(c, str, f) <= maxW) return arCenter(c, str, y, f, mode);
    }
    return arCenter(c, str, y, font.replace(/\d+(?:\.\d+)?px/, '16px'), mode);
  }
  function wrap(text, maxW) {
    ctx.font = '600 46px Cairo, sans-serif';
    var words = text.split(/\s+/), lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var t = cur ? cur + ' ' + words[i] : words[i];
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; }
      else cur = t;
    }
    if (cur) lines.push(cur);
    return lines.slice(0, 3);
  }


  // ---------- استايلات ----------
  var styleCache = {};
  function stylePlate(src, mode, w, h) {
    if (mode === 'warm') return src;
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'); x.drawImage(src, 0, 0, w, h);
    var d = x.getImageData(0, 0, w, h), p = d.data, i, r, g, b, q;
    for (i = 0; i < p.length; i += 4) {
      r = p[i]; g = p[i + 1]; b = p[i + 2];
      if (mode === 'rain') { r = r * 0.80 + 6; g = g * 0.87 + 10; b = b * 0.96 + 20; }
      else if (mode === 'bw') { var gy = r * 0.32 + g * 0.58 + b * 0.10; r = gy * 1.04; g = gy * 1.04; b = gy * 1.02; }
      else if (mode === 'ramadan') { r = r * 1.04 + 16; g = g * 0.90 + 6; b = b * 0.68; }
      else if (mode === 'meshwar') { r = r * 0.86 + 34; g = g * 0.80 + 26; b = b * 0.70 + 20; }
      else if (mode === 'night') {
        r = r * 0.50 + 14; g = g * 0.52 + 20; b = b * 0.74 + 48;
      } else if (mode === 'line') {
        q = 40;
        r = Math.round(r / q) * q * 1.05 + 8;
        g = Math.round(g / q) * q * 1.00 + 6;
        b = Math.round(b / q) * q * 0.92 + 4;
      }
      p[i] = r > 255 ? 255 : r; p[i + 1] = g > 255 ? 255 : g; p[i + 2] = b > 255 ? 255 : b;
    }
    x.putImageData(d, 0, 0);
    if (mode === 'night') {
      var lg = x.createRadialGradient(w * 0.5, h * 0.80, 8, w * 0.5, h * 0.80, w * 0.60);
      lg.addColorStop(0, 'rgba(255,198,120,0.34)'); lg.addColorStop(1, 'rgba(255,198,120,0)');
      x.fillStyle = lg; x.fillRect(0, 0, w, h);
    }
    if (mode === 'meshwar') { // MESHWAR GLOW: low sun, warm paper, nothing black
      var mg = x.createRadialGradient(w * 0.78, h * 0.16, 6, w * 0.78, h * 0.16, w * 0.85);
      mg.addColorStop(0, 'rgba(255,244,214,0.42)'); mg.addColorStop(0.35, 'rgba(249,227,184,0.20)'); mg.addColorStop(1, 'rgba(249,227,184,0)');
      x.fillStyle = mg; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(171,114,72,0.06)'; x.fillRect(0, 0, w, h);
    }
    return c;
  }
  /* MESHWAR WHOLE-FRAME PASS: cheap composite grade, no per-pixel loop */
  (function(){
    var _origRenderTo = renderTo;
    renderTo = function(_ctx, _W, _H, _t, _m){
      _origRenderTo(_ctx, _W, _H, _t, _m);
      if (typeof state === 'undefined' || state.style !== 'meshwar' || !_ctx || !_ctx.canvas) return;
      var _vis = document.querySelector('#result canvas') || document.querySelector('canvas');
      if (_vis && _ctx.canvas !== _vis) return;
      var x = _ctx, w = _ctx.canvas.width, h = _ctx.canvas.height;
      x.save();
      x.globalCompositeOperation = 'multiply';
      x.fillStyle = 'rgba(255,238,200,0.90)';
      x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'screen';
      x.fillStyle = 'rgba(84,58,45,0.16)';
      x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'source-over';
      var sg = x.createRadialGradient(w * 0.78, h * 0.16, 6, w * 0.78, h * 0.16, w * 0.90);
      sg.addColorStop(0, 'rgba(255,246,218,0.34)'); sg.addColorStop(0.40, 'rgba(249,227,184,0.16)'); sg.addColorStop(1, 'rgba(249,227,184,0)');
      x.fillStyle = sg; x.fillRect(0, 0, w, h);
      x.restore();
    };
  })();

  function styledFor(scene) {
    var key = state.style + ':' + scene;
    if (styleCache[key]) return styleCache[key];
    var pl = plates[scene];
    if (!pl || !pl.complete || !pl.naturalWidth) return null;
    styleCache[key] = stylePlate(pl, state.style, W, H);
    return styleCache[key];
  }
  var heroStyled = null, heroStyledFor = null;
  function styledHero() {
    if (state.hero && state.hero.indexOf('rig') === 0) return null;
    if (state.style === 'warm') return hero;
    if (heroStyledFor === state.style) return heroStyled;
    if (!hero.complete || !hero.naturalWidth) return hero;
    heroStyled = stylePlate(hero, state.style, hero.width, hero.height);
    heroStyledFor = state.style;
    return heroStyled;
  }

  function drawOld(t) {
    var p = styledFor(state.scene) || plates[state.scene] || plates.garden;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#FFF7E8'; ctx.fillRect(0, 0, W, H);
    if ((p.naturalWidth === undefined && p.width) || (p.complete && p.naturalWidth)) ctx.drawImage(p, 0, 0, W, H);

    // غبار بيتحرك لفوق
    for (var i = 0; i < dust.length; i++) {
      var d = dust[i];
      var yy = (d.y - d.s * t) % 1; if (yy < 0) yy += 1;
      var x = d.x * W, y = (0.08 + yy * 0.84) * H;
      ctx.beginPath(); ctx.arc(x, y, d.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(255,247,224,' + d.a + ')'; ctx.fill();
    }

    // الرفيق (تحت البطل لو الاتنين في نفس المكان)
    drawCompanion(ctx, t);

    // البطل
    var hs = styledHero();
    if (hs && (hs.naturalWidth || hs.width)) {
      var hh = H * state.size, hw = hs.width * hh / hs.height;
      var bx = state.pos * W - hw / 2, by = H * 0.815 - hh + Math.sin(t * 6.2832 * 0.6) * 2.0;
      // ظل على الأرض
      ctx.save(); ctx.globalAlpha = 0.20; ctx.fillStyle = '#5E4630';
      ctx.beginPath(); ctx.ellipse(bx + hw * 0.58, by + hh - hh * 0.008, hw * 0.36, hh * 0.020, 0, 0, 6.2832); ctx.fill();
      ctx.restore();
      ctx.drawImage(hs, bx, by, hw, hh);
    }

    // السطر مكتوب على الشاشة
    var line = (state.line || '').trim();
    if (line) {
      var fade = Math.min(1, Math.max(0, (t - 0.6) / 0.8));
      var lines = wrap(line, W * 0.84);
      ctx.save();
      ctx.globalAlpha = fade;
      var lh = 56, top = H * 0.775 - (lines.length - 1) * lh;
      ctx.font = '600 40px Cairo, sans-serif';
      var maxW1 = 0;
      for (var mw = 0; mw < lines.length; mw++) maxW1 = Math.max(maxW1, arSpan(ctx, lines[mw], '600 40px Cairo, sans-serif'));
      var padX1 = 32, padY1 = 24;
      var bw1 = Math.min(W - 36, maxW1 + padX1 * 2), bh1 = (lines.length - 1) * lh + 44 + padY1 * 2;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect((W - bw1) / 2, top - 22 - padY1, bw1, bh1, 26);
      else ctx.rect((W - bw1) / 2, top - 22 - padY1, bw1, bh1);
      ctx.fill();
      ctx.textAlign = 'center'; ctx.direction = 'rtl'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFF7E8';
      for (var j = 0; j < lines.length; j++) arCenter(ctx, lines[j], top + j * lh, '600 40px Cairo, sans-serif');
      ctx.restore();
    }

    // التوقيع
    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(42,32,54,0.72)'; arText(ctx, 'حكّاوي · © جمال أيمن', W - 24, 42, '700 26px Cairo, sans-serif');
    ctx.restore();
  }


  // ---------- محرك الحركة الجديد: كل حاجة على شبكة نبضات ١٢٠ ----------
  var BPM = 120, BEAT = 60 / BPM;          // ٠.٥ ثانية = خطوتين في الثانية
  function easeOut(x) { return 1 - (1 - x) * (1 - x); }

  function motion(t, dur, mode) {
    if (mode === 'old') {
      return { dy: Math.sin(t * 6.2832 * 0.6) * 2.0, lean: 0, sway: 0, glow: 0 };
    }
    var steps = Math.floor(t / BEAT);            // رقم الخطوة
    var ph = (t % BEAT) / BEAT;                  // ٠..١ جوه الخطوة
    // ارتفاع وطي: نازل عند الارتطام، طالع في النص
    var bob = -4.5 * Math.cos(ph * 6.2832);
    // تحضير قبل أول خطوة: غطسة صغيرة في أول نص ثانية
    var prep = (t < BEAT) ? -3.2 * Math.sin((t / BEAT) * Math.PI) : 0;
    // توقف قصير في آخر نص ثانية (settle) مع ارتداد بسيط
    var endT = dur - BEAT;
    var settle = 0;
    if (t > endT) {
      var k = (t - endT) / BEAT;
      settle = -3.0 * Math.sin(k * Math.PI) * (1 - 0.35 * k);
    }
    var lean = (mode === 'new') ? (1.6 * Math.sin(t * 6.2832 / (BEAT * 2))) : 0;
    return { dy: bob + prep + settle, lean: lean, sway: 0.8 * Math.sin(t * 6.2832 / BEAT), glow: Math.max(0, 1 - ph * 2) };
  }

  // ===== مخرج الفيلم: 3 لقطات بدل لقطة واحدة ثابتة =====
  function sm(x) { return x <= 0 ? 0 : (x >= 1 ? 1 : x * x * (3 - 2 * x)); }
  function filmP(t) { return Math.min(1, Math.max(0, t / Math.max(1, state.dur || 9))); }
  var GY = 0.795;   // خط الأرض في الكادر بعد الكاميرا — ثابت عشان رجلين البطل ما تدخلش في السطر
  function camFor(t) {
    if (!state.cine) return { z: 1, cx: W / 2, cy: H * 0.5 };
    var p = filmP(t), z, cx;
    if (p < 0.32) {                      // لقطة ١: واسعة + دفع بطيء
      var a = sm(p / 0.32); z = 1 + 0.05 * a; cx = W * 0.5;
    } else if (p < 0.66) {               // لقطة ٢: زوم خفيف + بانت ناحية الرفيق
      var b = sm((p - 0.32) / 0.34); z = 1.05 + 0.05 * b; cx = W * (0.5 + 0.06 * b);
    } else {                             // لقطة ٣: قريب على البطل والرفيق
      var c = sm((p - 0.66) / 0.34); z = 1.10 + 0.18 * c; cx = W * (0.56 - 0.06 * c);
    }
    var cy = (z === 1) ? H * 0.5 : H * (GY - 0.815 * z) / (1 - z);
    return { z: z, cx: cx, cy: cy };
  }
  function heroPosAt(t) {
    if (!state.cine) return state.pos;
    var p = filmP(t);
    if (p >= 0.24) return state.pos;
    return -0.12 + (state.pos + 0.12) * sm(p / 0.24);
  }

  // السطر اللي بيظهر في اللحظة دي: سطر أول في الأول، وسطر تاني في الآخر
  function captionAt(t) {
    var l1 = (state.line || '').trim(), l2 = (state.line2 || '').trim();
    var d = Math.max(1, state.dur || 9);
    if (!state.cine) {
      if (l2 && t > d * 0.5) return { text: l2, a: Math.min(1, Math.max(0, (t - d * 0.5) / 0.8)) };
      return { text: l1, a: Math.min(1, Math.max(0, (t - 0.6) / 0.8)) };
    }
    var p = filmP(t);
    var sw = state.line2At || 0.64;   // لحظة تبديل السطر: بتتظبط على صوت الراوي لو موجود
    if (l1 && p < sw) {
      var fi = sm((p - 0.05) / 0.07), fo = 1 - sm((p - (sw - 0.08)) / 0.08);
      return { text: l1, a: Math.max(0, Math.min(fi, fo)) };
    }
    if (l2) return { text: l2, a: sm((p - sw) / 0.06) };
    return { text: l1, a: p < sw ? 0 : 1 };
  }

  // حكايات جاهزة: بضغطة واحدة كل حاجة تتظبط (مكان/بطل/رفيق/ستايل/سطرين/مدة)
  var STORIES = [
    { name: 'النجمة الصغيرة', scene: 'garden', hero: 'rig_girl', comp: 'c_dove', style: 'night', dur: 9,
      l1: 'نجمة صغيرة نزلت من السماء… وخافت تقرب',
      l2: 'فمدّت البنت يدها وقالت: لا تخافي',
      v: 'audio/story-01.mp3', vA: 6.1, vT: 10.96 },
    { name: 'أول يوم مدرسة', scene: 'school', hero: 'rig_anime', comp: 'c_mother', style: 'warm', dur: 9,
      l1: 'شنطة أكبر منها… وقلب صغير خايف',
      l2: 'خطوة واحدة… فوجدت صديقة تنتظرها',
      v: 'audio/story-02.mp3', vA: 5.69, vT: 11.77 },
    { name: 'المحفظة', scene: 'street', hero: 'rig', comp: '', style: 'warm', dur: 9,
      l1: 'وجد محفظة على الرصيف… والمال ظاهر',
      l2: 'أعادها إلى صاحبها… فنام مرتاح القلب',
      v: 'audio/story-03.mp3', vA: 5.5, vT: 11.22 },
    { name: 'السلحفاة والشاطئ', scene: 'coast', hero: 'rig_cap', comp: 'c_turtle', style: 'warm', dur: 12,
      l1: 'سلحفاة صغيرة وقفت على الرمل',
      l2: 'حملها برفق… وأعادها إلى البحر',
      v: 'audio/story-04.mp3', vA: 4.03, vT: 9.25 },
    { name: 'النخلة', scene: 'desert', hero: 'anubis', comp: '', style: 'warm', dur: 12,
      l1: 'غرس نخلة في الرمل… وسقاها كل يوم',
      l2: 'سنين عدّت… وبقت ظل وتمر',
      v: 'audio/story-05.mp3', vA: 5.45, vT: 10.86 },
    { name: 'نص الرغيف', scene: 'home', hero: 'c_boy_galabeya', comp: '', style: 'warm', dur: 9,
      l1: 'رغيف واحد… وأخوه جوعان',
      l2: 'قسمه نصفين… وضحكوا سوا',
      v: 'audio/story-06.mp3', vA: 4.85, vT: 9.85 },
    { name: 'مقعد الجد', scene: 'garden', hero: 'knight', comp: '', style: 'warm', dur: 9,
      l1: 'الجد وقف تعبان… ومفيش مكان',
      l2: 'قام له الفارس وقال: اتفضل مكاني',
      v: 'audio/story-07.mp3', vA: 5.38, vT: 10.38 },
    { name: 'الوعد', scene: 'snow', hero: 'mage', comp: '', style: 'warm', dur: 12,
      l1: 'وعد صاحبه يرجع قبل ما الشمس تغيب',
      l2: 'نزل التلج… ورجع في الميعاد',
      v: 'audio/story-08.mp3', vA: 4.3, vT: 9.25 },
    { name: 'القطة اللي ضاعت', scene: 'street', hero: 'rig_girl', comp: 'c_cat', style: 'warm', dur: 9,
      l1: 'القطة مشيت في الشارع… والبنت دورت عليها',
      l2: 'ندهت باسمها… فسمعت مواء صغير',
      v: 'audio/story-09.mp3', vA: 5.9, vT: 11.44 },
    { name: 'الغيمة العطشانة', scene: 'oasis', hero: 'rig', comp: '', style: 'warm', dur: 12,
      l1: 'الأرض كانت عطشانة… والغيمة عدّت بعيد',
      l2: 'رجعت تاني… ونزل المطر',
      v: 'audio/story-10.mp3', vA: 5.54, vT: 10.43 },
    { name: 'أمانة الكتاب', scene: 'classroom', hero: 'rig_anime', comp: '', style: 'warm', dur: 9,
      l1: 'لقى كتاب مش بتاعه… وفيه اسم صاحبه',
      l2: 'رجّعهوله… وقال: دي أمانة',
      v: 'audio/story-11.mp3', vA: 5.54, vT: 10.69 },
    { name: 'الفانوس', scene: 'street', hero: 'c_boy_galabeya', comp: '', style: 'ramadan', dur: 9,
      l1: 'فانوس صغير على الشباك',
      l2: 'نوّر الشارع… وفرحة في كل بيت',
      v: 'audio/story-12.mp3', vA: 3.24, vT: 8.53 }
  ];

  function setSceneUI(id) {
    var a = document.querySelectorAll('.scene'), b = document.querySelectorAll('.world');
    for (var i = 0; i < a.length; i++) a[i].classList.toggle('on', a[i].getAttribute('data-scene') === id);
    for (var j = 0; j < b.length; j++) b[j].classList.toggle('on', b[j].getAttribute('data-world') === id);
  }
  function setHeroUI(k) {
    var h = document.querySelectorAll('.hero');
    for (var i = 0; i < h.length; i++) {
      if (h[i].getAttribute('data-comp') !== null) continue;
      h[i].classList.toggle('on', h[i].getAttribute('data-hero') === k);
    }
    var im = heroImgs[k];
    if (im) { hero = im; heroStyled = null; heroStyledFor = null; if (hero.complete && hero.naturalWidth) buildLayers(); }
    if (typeof syncPoseRow === 'function') syncPoseRow();
  }
  function setCompUI(k) {
    var b = document.querySelectorAll('[data-comp]');
    for (var i = 0; i < b.length; i++) b[i].classList.toggle('on', (b[i].getAttribute('data-comp') || '') === k);
  }
  function setStyleUI(v) {
    var b = document.querySelectorAll('.styles button');
    for (var i = 0; i < b.length; i++) b[i].classList.toggle('on', b[i].getAttribute('data-style') === v);
  }
  function setDurUI(v) {
    var b = document.querySelectorAll('.durs button');
    for (var i = 0; i < b.length; i++) b[i].classList.toggle('on', b[i].getAttribute('data-dur') === String(v));
  }
  // ---------- صوت الراوي: ملف mp3 جاهز لكل حكاية، بيتحط في الفيلم نفسه ----------
  var VOICE_DELAY = 0.30;   // الصوت بيبدأ بعد ٣٠٠ مللي من أول الفيلم
  function voiceHint(s) { var el = document.getElementById('voiceHint'); if (el) el.textContent = s || ''; }
  function prefetchVoice() {
    if (!state.voiceClip) return;
    try { fetch(state.voiceClip, { cache: 'force-cache' }).catch(function () {}); } catch (e) {}
  }
  function applyVoiceDur() {
    var btns = document.querySelectorAll('.durs button'), i;
    var fit = 0;
    if (state.voiceOn && state.voiceClip && state.vT) {
      fit = Math.min(14, Math.max(9, Math.ceil(state.vT + 1.1)));
    }
    if (fit) {
      state.dur = fit;
      state.line2At = Math.min(0.82, Math.max(0.30, (VOICE_DELAY + state.vA + 0.3) / fit));
      for (i = 0; i < btns.length; i++) { btns[i].disabled = true; btns[i].classList.remove('on'); }
      voiceHint('الحكاية دي معاها صوت راوي — مدة الفيلم ' + fit + ' ثانية على قد الصوت.');
    } else {
      state.line2At = 0.64;
      for (i = 0; i < btns.length; i++) btns[i].disabled = false;
      voiceHint(state.voiceClip ? '' : 'مفيش صوت راوي على الكلام المكتوب — سجّل صوتك من الميكروفون.');
    }
    setDurUI(state.dur);
    drawStill();
  }
  function killVoiceIfEdited() {
    if (!state.voiceClip) return;
    var sl = state.storyLines || [];
    var a = (state.line || '').trim(), b = (state.line2 || '').trim();
    if (a !== String(sl[0] || '').trim() || b !== String(sl[1] || '').trim()) {
      state.voiceClip = ''; state.vA = 0; state.vT = 0;
      applyVoiceDur();
      voiceHint('غيّرت كلام الحكاية، فصوت الراوي اتشال. رجّع كلامها زي ما كان لو عايزه تاني.');
    }
  }

  function applyStory(st) {
    state.scene = st.scene; state.hero = st.hero; state.companion = st.comp || '';
    state.style = st.style; state.dur = st.dur; state.line = st.l1; state.line2 = st.l2 || '';
    state.storyLines = [st.l1, st.l2 || ''];
    state.voiceClip = st.v || ''; state.vA = st.vA || 0; state.vT = st.vT || 0;
    setSceneUI(st.scene); setHeroUI(st.hero); setCompUI(state.companion); setStyleUI(st.style); setDurUI(st.dur);
    var l1 = document.getElementById('line'); if (l1) l1.value = st.l1;
    var l2 = document.getElementById('line2'); if (l2) l2.value = st.l2 || '';
    syncInkHero();
    applyVoiceDur();
    prefetchVoice();
    ensureWorld(st.scene, function () { syncInkHero(); drawStill(); });
  }

  var animalState = { animal: 'none' };
  var weatherState = { weather: 'clear' };
  function weatherOverlay(c2, t) {
    var w = weatherState.weather;
    if (!w || w === 'clear') return;
    if (w === 'storm') { c2.fillStyle = 'rgba(36,40,70,0.26)'; c2.fillRect(0, 0, W, H); }
    if (w === 'rain' || w === 'storm') {
      c2.save(); c2.strokeStyle = 'rgba(200,222,255,0.60)'; c2.lineWidth = 2.2;
      var n = (w === 'storm') ? 92 : 66;
      for (var i = 0; i < n; i++) {
        var x = ((i * 89) % 100) / 100 * W;
        var y = (((((i * 47) % 100) / 100) * H) + t * (700 + (i % 6) * 80)) % H;
        c2.beginPath(); c2.moveTo(x, y); c2.lineTo(x - 9 - windState.dir * windState.power * 26, y + 42); c2.stroke();
      }
      c2.restore();
    }
    if (w === 'snow') {
      c2.save(); c2.fillStyle = 'rgba(255,255,255,0.92)';
      for (var s2 = 0; s2 < 72; s2++) {
        var sx2 = (((s2 * 61) % 100) / 100) * W + Math.sin(t * 1.4 + s2) * 16 + windState.dir * windState.power * 40 * Math.sin(t * 0.8 + s2);
        var sy2 = (((((s2 * 37) % 100) / 100) * H) + t * (60 + (s2 % 5) * 26)) % H;
        c2.beginPath(); c2.arc(sx2, sy2, 2 + (s2 % 3), 0, 6.2832); c2.fill();
      }
      c2.restore();
    }
    if (w === 'wind') {
      c2.save(); c2.strokeStyle = 'rgba(255,255,255,0.55)'; c2.lineWidth = 2;
      for (var k2 = 0; k2 < 16; k2++) {
        var wy = (((k2 * 43) % 100) / 100) * H;
        var wx = ((t * (220 + (k2 % 4) * 90) + k2 * 137) % (W + 220)) - 110;
        c2.beginPath(); c2.moveTo(wx, wy); c2.quadraticCurveTo(wx + 40, wy - 8, wx + 84, wy); c2.stroke();
      }
      c2.restore();
    }
    if (w === 'storm') {
      var ph = t % 3.4;
      if (ph < 0.16) {
        c2.save(); c2.globalAlpha = 0.75 * (1 - ph / 0.16);
        c2.fillStyle = '#FFF6D8'; c2.fillRect(0, 0, W, H); c2.restore();
      }
    }
  }
  function overlay(c2, t, m) {
    var st = state.style;
    if (st === 'night' || st === 'bw') {
      for (var i = 0; i < 34; i++) {
        var sx = ((i * 137.5) % 100) / 100, sy = ((i * 71.3) % 60) / 100;
        var tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.6 + i));
        c2.beginPath(); c2.arc(sx * W, sy * H, 1.6 + (i % 3), 0, 6.2832);
        c2.fillStyle = 'rgba(255,248,220,' + (0.55 * tw).toFixed(3) + ')'; c2.fill();
      }
      // قمر كامل: قرص دافي + هالة + فوهات خفيفة (مفيش أي تفريغ للكانفس)
      var mx = W * 0.28, my = H * 0.16, mr = 52;
      c2.save();
      var mg = c2.createRadialGradient(mx, my, 6, mx, my, 190);
      mg.addColorStop(0, 'rgba(255,240,200,0.55)');
      mg.addColorStop(0.40, 'rgba(255,232,175,0.20)');
      mg.addColorStop(1, 'rgba(255,232,175,0)');
      c2.fillStyle = mg; c2.beginPath(); c2.arc(mx, my, 190, 0, 6.2832); c2.fill();
      var md = c2.createRadialGradient(mx - mr * 0.35, my - mr * 0.35, mr * 0.15, mx, my, mr);
      md.addColorStop(0, '#FFFBEB'); md.addColorStop(0.75, '#FFF0C8'); md.addColorStop(1, '#F3DCA6');
      c2.fillStyle = md; c2.beginPath(); c2.arc(mx, my, mr, 0, 6.2832); c2.fill();
      c2.fillStyle = 'rgba(214,186,138,0.35)';
      c2.beginPath(); c2.arc(mx - mr * 0.30, my - mr * 0.12, mr * 0.16, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(mx + mr * 0.26, my + mr * 0.20, mr * 0.12, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(mx + mr * 0.08, my - mr * 0.42, mr * 0.09, 0, 6.2832); c2.fill();
      c2.restore();
    }
    if (st === 'rain') {
      c2.save(); c2.strokeStyle = 'rgba(210,228,255,0.55)'; c2.lineWidth = 2.4;
      for (var r = 0; r < 70; r++) {
        var px = ((r * 97) % 100) / 100 * W;
        var py = ((((r * 53) % 100) / 100) * H + t * (620 + (r % 7) * 90)) % H;
        c2.beginPath(); c2.moveTo(px, py); c2.lineTo(px - 10, py + 44); c2.stroke();
      }
      c2.restore();
      c2.fillStyle = 'rgba(70,90,120,0.12)'; c2.fillRect(0, 0, W, H);
    }
    if (st === 'ramadan') {
      var gx = W * 0.80, gy = H * 0.30;
      var lg = c2.createRadialGradient(gx, gy, 6, gx, gy, 200);
      lg.addColorStop(0, 'rgba(255,196,110,0.55)'); lg.addColorStop(1, 'rgba(255,196,110,0)');
      c2.fillStyle = lg; c2.fillRect(0, 0, W, H);
      c2.fillStyle = 'rgba(60,30,10,0.55)'; c2.fillRect(gx - 3, gy - 210, 6, 210);
      c2.beginPath(); c2.ellipse(gx, gy + 26, 34, 46, 0, 0, 6.2832); c2.fill();
      c2.fillStyle = 'rgba(255,214,130,0.95)';
      c2.beginPath(); c2.ellipse(gx, gy + 26, 20, 30, 0, 0, 6.2832); c2.fill();
    }
    if (st === 'bw') {
      var tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H;
      tmp.getContext('2d').drawImage(c2.canvas, 0, 0);
      c2.save(); c2.filter = 'grayscale(1) contrast(1.08)';
      c2.clearRect(0, 0, W, H); c2.drawImage(tmp, 0, 0); c2.restore();
    }
    if (animalState.animal === 'bird') {
      var bx = W * 0.30, by = H * 0.52 + Math.sin(t * 2.4) * 9;
      var flap = Math.sin(t * 9) * 0.5;
      c2.save(); c2.translate(bx, by); c2.scale(1.35, 1.35); c2.fillStyle = '#3B2A22';
      c2.beginPath(); c2.ellipse(0, 0, 26, 15, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.moveTo(16, -6); c2.lineTo(40, -18 - flap * 16); c2.lineTo(40, 4 + flap * 10); c2.closePath(); c2.fill();
      c2.beginPath(); c2.arc(20, -12, 9, 0, 6.2832); c2.fill();
      c2.fillStyle = '#E8A33D'; c2.beginPath(); c2.moveTo(28, -14); c2.lineTo(40, -11); c2.lineTo(28, -8); c2.closePath(); c2.fill();
      c2.restore();
    } else if (animalState.animal === 'bee') {
      var bw = windWave(t, 2.3);
      var bxx = W * 0.22 + Math.sin(t * 1.7) * 26 + bw * 120;
      var byy = H * 0.47 + Math.cos(t * 2.3) * 22 + bw * 10;
      c2.save(); c2.translate(bxx, byy);
      c2.globalAlpha = 0.55; c2.fillStyle = '#FFFFFF';
      var wf = 0.5 + 0.5 * Math.abs(Math.sin(t * 26));
      c2.beginPath(); c2.ellipse(-7, -12, 13 * wf, 8, -0.5, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.ellipse(7, -12, 13 * wf, 8, 0.5, 0, 6.2832); c2.fill();
      c2.globalAlpha = 1;
      c2.fillStyle = '#F2B33D';
      c2.beginPath(); c2.ellipse(0, 0, 15, 10, 0, 0, 6.2832); c2.fill();
      c2.fillStyle = '#3B2A22';
      c2.fillRect(-4, -9, 4, 18); c2.fillRect(3, -9, 4, 18);
      c2.beginPath(); c2.arc(-13, -2, 6, 0, 6.2832); c2.fill();
      c2.restore();
    } else if (animalState.animal === 'ant') {
      var ax = ((t * 30 * windState.dir + 600) % (W + 200)) - 100;
      var ay = H * 0.795;
      c2.save(); c2.translate(ax, ay); c2.fillStyle = '#3A2A22';
      c2.beginPath(); c2.ellipse(0, 0, 9, 6, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.ellipse(-11, -2, 6, 5, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(-19, -5, 5, 0, 6.2832); c2.fill();
      c2.strokeStyle = '#3A2A22'; c2.lineWidth = 1.8; c2.lineCap = 'round';
      for (var lg2 = 0; lg2 < 3; lg2++) {
        var lx = -6 + lg2 * 6;
        var ph2 = Math.sin(t * 12 + lg2 * 2) * 3;
        c2.beginPath(); c2.moveTo(lx, 4); c2.lineTo(lx - 2 + ph2, 11); c2.stroke();
        c2.beginPath(); c2.moveTo(lx, -4); c2.lineTo(lx + 2 - ph2, -11); c2.stroke();
      }
      c2.beginPath(); c2.moveTo(-23, -8); c2.quadraticCurveTo(-30, -16, -26, -20); c2.stroke();
      c2.restore();
    } else if (animalState.animal === 'dragonfly') {
      var dw = windWave(t, 3.9);
      var dxx = W * 0.80 + Math.sin(t * 1.1) * 34 + dw * 140;
      var dyy = H * 0.40 + Math.cos(t * 1.9) * 22;
      c2.save(); c2.translate(dxx, dyy);
      c2.globalAlpha = 0.5; c2.fillStyle = '#CFEAF2';
      var df = 0.35 + 0.65 * Math.abs(Math.sin(t * 22));
      c2.beginPath(); c2.ellipse(-14, -6, 20 * df, 6, -0.25, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.ellipse(14, -6, 20 * df, 6, 0.25, 0, 6.2832); c2.fill();
      c2.globalAlpha = 1;
      c2.fillStyle = '#4B8FA8';
      c2.beginPath(); c2.ellipse(0, 0, 6, 22, 0, 0, 6.2832); c2.fill();
      c2.fillStyle = '#2F6B82';
      c2.beginPath(); c2.arc(0, -20, 7, 0, 6.2832); c2.fill();
      c2.restore();
    } else if (animalState.animal === 'butterfly') {
      var px2 = W * 0.30 + Math.sin(t * 1.1) * 44, py2 = H * 0.46 + Math.cos(t * 1.7) * 28;
      var wing = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
      c2.save(); c2.translate(px2, py2); c2.scale(1.25, 1.25);
      c2.fillStyle = 'rgba(232,150,60,0.92)';
      c2.beginPath(); c2.ellipse(-13 * wing, -6, 16 * wing, 22, -0.4, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.ellipse(13 * wing, -6, 16 * wing, 22, 0.4, 0, 6.2832); c2.fill();
      c2.fillStyle = 'rgba(120,70,30,0.95)'; c2.fillRect(-2, -14, 4, 30);
      c2.restore();
    }
    // ===== حشرات حية دايماً في المشهد =====
    (function () {
      function flyBee(x, y, ph) {
        var wf = 0.5 + 0.5 * Math.abs(Math.sin(t * 24 + ph));
        c2.save(); c2.translate(x, y);
        c2.globalAlpha = 0.5; c2.fillStyle = '#FFFFFF';
        c2.beginPath(); c2.ellipse(-4, -7, 7 * wf, 4.5, -0.5, 0, 6.2832); c2.fill();
        c2.beginPath(); c2.ellipse(4, -7, 7 * wf, 4.5, 0.5, 0, 6.2832); c2.fill();
        c2.globalAlpha = 1; c2.fillStyle = '#F2B33D';
        c2.beginPath(); c2.ellipse(0, 0, 8, 5.6, 0, 0, 6.2832); c2.fill();
        c2.fillStyle = '#3B2A22'; c2.fillRect(-2.4, -5, 2.2, 10); c2.fillRect(1.6, -5, 2.2, 10);
        c2.beginPath(); c2.arc(-7, -1, 3.4, 0, 6.2832); c2.fill();
        c2.restore();
      }
      function flyBfly(x, y, ph) {
        var wg = 0.55 + 0.45 * Math.abs(Math.sin(t * 8 + ph));
        c2.save(); c2.translate(x, y);
        c2.fillStyle = 'rgba(232,150,60,0.92)';
        c2.beginPath(); c2.ellipse(-6 * wg, -3, 8 * wg, 11, -0.4, 0, 6.2832); c2.fill();
        c2.beginPath(); c2.ellipse(6 * wg, -3, 8 * wg, 11, 0.4, 0, 6.2832); c2.fill();
        c2.fillStyle = 'rgba(120,70,30,0.95)'; c2.fillRect(-1, -7, 2, 15);
        c2.restore();
      }
      flyBee(W * 0.24 + Math.sin(t * 0.9) * W * 0.13 + windWave(t, 2.3) * 40, H * 0.30 + Math.cos(t * 1.6) * 14, 0);
      flyBfly(W * 0.72 + Math.sin(t * 0.7 + 2) * W * 0.12 + windWave(t, 3.1) * 46, H * 0.34 + Math.cos(t * 1.2 + 1) * 16, 1.4);
      var ambAx = ((t * 26 * windState.dir + W * 0.55) % (W + 120) + W + 120) % (W + 120) - 60;
      var ambAy = H * 0.885;
      c2.save(); c2.translate(ambAx, ambAy); c2.fillStyle = '#3A2A22';
      c2.beginPath(); c2.ellipse(0, 0, 6.4, 4.4, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.ellipse(-8, -1.4, 4.4, 3.6, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(-13.6, -3.4, 3.6, 0, 6.2832); c2.fill();
      c2.strokeStyle = '#3A2A22'; c2.lineWidth = 1.4; c2.lineCap = 'round';
      for (var al = 0; al < 3; al++) {
        var alx = -4 + al * 4, alp = Math.sin(t * 14 + al * 2) * 2.2;
        c2.beginPath(); c2.moveTo(alx, 3); c2.lineTo(alx - 1.4 + alp, 8); c2.stroke();
      }
      c2.restore();
    })();
  }


  // ===== ريح + عوالم مرسومة + شجر =====

  // ===== مصغّرات العوالم: كل عالم بيتصوّر لوحده صورة صغيرة على الكارت =====
  (function () {
    try {
      function thumb(key, w, h) {
        var P = PROC[key]; if (!P) return null;
        if (P.interior) {
          var ic = document.createElement('canvas'); ic.width = w; ic.height = h;
          var ix = ic.getContext('2d');
          var ig = ix.createLinearGradient(0, 0, 0, h * 0.72);
          ig.addColorStop(0, P.sky[0]); ig.addColorStop(1, P.sky[2]);
          ix.fillStyle = ig; ix.fillRect(0, 0, w, h * 0.72);
          var ifg = ix.createLinearGradient(0, h * 0.70, 0, h);
          ifg.addColorStop(0, P.ground[0]); ifg.addColorStop(1, P.ground[1]);
          ix.fillStyle = ifg; ix.fillRect(0, h * 0.70, w, h * 0.30);
          ix.fillStyle = key === 'classroom' ? '#2F5A44' : '#9B6B8A';
          if (key === 'classroom') ix.fillRect(w * 0.50, h * 0.14, w * 0.40, h * 0.24);
          else ix.fillRect(w * 0.52, h * 0.48, w * 0.40, h * 0.16);
          ix.fillStyle = key === 'classroom' ? '#BFE3F2' : '#FFE1B0';
          ix.fillRect(w * 0.08, h * 0.14, w * 0.28, h * 0.28);
          return ic.toDataURL('image/png');
        }
        var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        var x = cv.getContext('2d');
        var sky = x.createLinearGradient(0, 0, 0, h * 0.62);
        sky.addColorStop(0, P.sky[0]); sky.addColorStop(0.6, P.sky[1]); sky.addColorStop(1, P.sky[2]);
        x.fillStyle = sky; x.fillRect(0, 0, w, h * 0.62);
        // شمس
        var sx = P.sun[0] * w, sy = P.sun[1] * h, sr = Math.max(7, P.sun[2] * (w / 720) * 1.5);
        var gl = x.createRadialGradient(sx, sy, 1, sx, sy, sr * 3.4);
        gl.addColorStop(0, P.sun[3]); gl.addColorStop(0.28, P.sun[3]); gl.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = gl; x.beginPath(); x.arc(sx, sy, sr * 3.4, 0, 6.2832); x.fill();
        // جبال بعيدة
        x.fillStyle = P.far[0];
        x.beginPath(); x.moveTo(-w * 0.1, h * 0.62);
        x.lineTo(w * 0.20, h * 0.40); x.lineTo(w * 0.42, h * 0.62); x.closePath(); x.fill();
        x.fillStyle = P.far[1];
        x.beginPath(); x.moveTo(w * 0.34, h * 0.62);
        x.lineTo(w * 0.64, h * 0.36); x.lineTo(w * 0.98, h * 0.62); x.closePath(); x.fill();
        // أرض
        var gr = x.createLinearGradient(0, h * 0.60, 0, h);
        gr.addColorStop(0, P.ground[0]); gr.addColorStop(1, P.ground[1]);
        x.fillStyle = gr; x.fillRect(0, h * 0.60, w, h * 0.40);
        // مية
        if (P.water) { x.fillStyle = 'rgba(140,205,225,0.85)'; x.beginPath(); x.ellipse(w * 0.5, h * 0.80, w * 0.30, h * 0.05, 0, 0, 6.2832); x.fill(); }
        // شجر
        for (var i = 0; i < P.trees.length && i < 3; i++) {
          var tr = P.trees[i], tx = tr[1] * w, sc = Math.min(1.15, tr[2]) * (w / 720) * 2.2;
          var base = h * 0.72;
          x.strokeStyle = key === 'snow' ? '#6B4A33' : '#8A5A34'; x.lineWidth = Math.max(2, 5 * sc);
          x.beginPath(); x.moveTo(tx, base); x.lineTo(tx + 1, base - 46 * sc); x.stroke();
          if (key === 'snow') {
            x.fillStyle = '#2E5A3C';
            for (var t2 = 0; t2 < 3; t2++) {
              var yy = base - 34 * sc - t2 * 16 * sc, hw = (26 - t2 * 6) * sc;
              x.beginPath(); x.moveTo(tx - hw, yy); x.lineTo(tx + hw, yy); x.lineTo(tx, yy - 30 * sc); x.closePath(); x.fill();
            }
            x.fillStyle = 'rgba(255,255,255,0.75)';
            x.beginPath(); x.moveTo(tx - 10 * sc, base - 62 * sc); x.lineTo(tx + 10 * sc, base - 62 * sc); x.lineTo(tx, base - 74 * sc); x.closePath(); x.fill();
          } else {
            x.fillStyle = key === 'jungle' ? '#2F6B3E' : '#3E8C4E';
            for (var f = 0; f < 5; f++) {
              var ang = -1.9 + f * 0.42;
              x.save(); x.translate(tx, base - 46 * sc); x.rotate(ang);
              x.beginPath(); x.ellipse(0, -16 * sc, 6 * sc, 18 * sc, 0, 0, 6.2832); x.fill(); x.restore();
            }
          }
        }
        return cv.toDataURL('image/png');
      }
      function paintThumbs() {
        var btns = document.querySelectorAll('.world[data-world]');
        for (var i = 0; i < btns.length; i++) {
          var key = btns[i].getAttribute('data-world');
          var url = thumb(key, 220, 150);
          if (url) { btns[i].style.backgroundImage = 'url(' + url + ')'; btns[i].style.backgroundSize = 'cover'; btns[i].style.backgroundPosition = 'center'; }
        }
      }
      setTimeout(paintThumbs, 0);
    } catch (e) { if (window.console) console.warn('thumb', e); }
  })();

  var windState = { power: 0.55, dir: 1 };
  function windWave(t, seed) {
    var p = windState.power;
    return windState.dir * p * (Math.sin(t * 1.25 + seed) * 0.62 + Math.sin(t * 0.43 + seed * 2.1) * 0.38);
  }

  var PROC = {
    oasis: { sky: ['#FDF0CE', '#F8CE8C', '#E9A45C'], sun: [0.74, 0.19, 66, '#FFF0B8'],
             far: ['#E0A96A', '#C98F52'], ground: ['#EBC485', '#D6A462'],
             trees: [['palm', 0.18, 1.00], ['palm', 0.82, 1.08], ['palm', 0.60, 0.80], ['palm', 0.34, 0.72]],
             grass: '#B98F4E', cloud: 0.25, water: true },
    snow:  { sky: ['#E7F1FA', '#C4DAEC', '#9CBBD6'], sun: [0.22, 0.17, 48, '#FFFFFF'],
             far: ['#BFD6E8', '#9DB8CF'], ground: ['#FBFDFF', '#DEE9F3'],
             trees: [['pine', 0.16, 1.0], ['pine', 0.84, 0.9], ['pine', 0.30, 0.7]],
             grass: null, cloud: 0.5 },
    coast: { sky: ['#DCF0FB', '#A8D8F0', '#6FB9DF'], sun: [0.30, 0.20, 58, '#FFF6CF'],
             far: ['#7FC3D8', '#4E9DBE'], ground: ['#F2DFAF', '#DDC183'],
             trees: [['palm', 0.15, 1.04], ['palm', 0.88, 0.94]],
             grass: '#C8A96A', cloud: 0.45, sea: true },
    jungle: { sky: ['#B7D7B0', '#7FAE7C', '#4E7A55'], sun: [0.62, 0.16, 44, '#EAF7C8'],
             far: ['#5C8A5E', '#3F6A48'], ground: ['#5F7F45', '#456031'],
             trees: [['broad', 0.18, 1.06], ['broad', 0.82, 0.98], ['palm', 0.52, 0.86]],
             grass: '#3F6A3A', cloud: 0.2, mist: true },
    garden: { sky: ['#DCEFFB', '#B6DDF2', '#8CC6E4'], sun: [0.24, 0.18, 54, '#FFF7D6'],
             far: ['#9ECB9A', '#7BB27C'], ground: ['#8CC46A', '#5E9B4C'],
             trees: [['broad', 0.12, 1.05], ['broad', 0.86, 0.95], ['broad', 0.66, 0.8]],
             grass: '#4E8B3F', cloud: 0.35, water: true, props: 'garden' },
    pyramids: { sky: ['#FCE9C2', '#F6CE8C', '#E9A85E'], sun: [0.78, 0.20, 62, '#FFF2BE'],
             far: ['#DDB277', '#C79154'], ground: ['#EBCB90', '#D3A868'],
             trees: [['palm', 0.90, 0.98]], grass: null, cloud: 0.12, props: 'pyramids' },
    street: { sky: ['#CFE6F7', '#A9CDE8', '#7FA9C9'], sun: [0.30, 0.16, 46, '#FFF4CC'],
             far: ['#8FA7BC', '#6E879C'], ground: ['#9AA3AC', '#6F7780'],
             trees: [['broad', 0.50, 0.6]], grass: null, cloud: 0.3, props: 'street' },
    school: { sky: ['#DCEFFB', '#BBDCF0', '#93C4E2'], sun: [0.72, 0.18, 50, '#FFF8DA'],
             far: ['#A9B8C6', '#8496A6'], ground: ['#C9C3B2', '#9E9782'],
             trees: [['broad', 0.10, 0.9]], grass: null, cloud: 0.35, props: 'school' },
    classroom: { interior: true, sky: ['#F3E7CF', '#EFDFC2', '#E6D3B0'], sun: [0.20, 0.22, 40, '#FFF3D0'],
             far: ['#E2CFAC', '#D8C39C'], ground: ['#C9A87A', '#A98A5F'],
             trees: [], grass: null, cloud: 0, props: 'classroom' },
    home: { interior: true, sky: ['#F7E6D2', '#F3DCC4', '#EBD0B4'], sun: [0.78, 0.24, 36, '#FFE9BC'],
             far: ['#EBD3B8', '#DFC0A0'], ground: ['#C99A6B', '#A87A4E'],
             trees: [], grass: null, cloud: 0, props: 'home' }
  };

  function drawCloud(c2, cx, cy, s, a) {
    c2.save(); c2.globalAlpha = a; c2.fillStyle = '#FFFFFF';
    c2.beginPath(); c2.arc(cx, cy, 26 * s, 0, 6.2832);
    c2.arc(cx + 30 * s, cy + 6 * s, 20 * s, 0, 6.2832);
    c2.arc(cx - 30 * s, cy + 8 * s, 17 * s, 0, 6.2832);
    c2.arc(cx + 8 * s, cy - 14 * s, 18 * s, 0, 6.2832);
    c2.fill(); c2.restore();
  }

  function drawPalm(c2, x, yb, h, t, seed) {
    var sway = windWave(t, seed) * h * 0.07;
    var topX = x + sway, topY = yb - h;
    var tw = h * 0.075;
    c2.save();
    // ظل على الأرض
    c2.globalAlpha = 0.16; c2.fillStyle = '#5E4630';
    c2.beginPath(); c2.ellipse(x + h * 0.03, yb + 2, h * 0.16, h * 0.022, 0, 0, 6.2832); c2.fill();
    c2.globalAlpha = 1;
    // جذع مخروطي
    c2.beginPath();
    c2.moveTo(x - tw, yb);
    c2.quadraticCurveTo(x + sway * 0.4 - tw * 0.6, yb - h * 0.55, topX - tw * 0.55, topY);
    c2.lineTo(topX + tw * 0.55, topY);
    c2.quadraticCurveTo(x + sway * 0.4 + tw * 0.6, yb - h * 0.55, x + tw, yb);
    c2.closePath(); c2.fillStyle = '#A57442'; c2.fill();
    c2.strokeStyle = 'rgba(88,56,28,0.28)'; c2.lineWidth = 2;
    for (var r = 1; r < 8; r++) {
      var ry = yb - h * r / 8, rx = x + (topX - x) * (r / 8);
      c2.beginPath(); c2.moveTo(rx - tw * 0.75, ry); c2.lineTo(rx + tw * 0.75, ry); c2.stroke();
    }
    // سعف
    for (var i = 0; i < 9; i++) {
      var a = -Math.PI / 2 + (i - 4) * 0.36 + sway * 0.10;
      var len = h * (0.44 + (i % 3) * 0.04);
      var ca = Math.cos(a), sa = Math.sin(a);
      var droop = len * 0.36 * Math.abs(ca);
      var tipX = topX + ca * len;
      var tipY = topY + sa * len * 0.55 + droop;
      var cxx = topX + ca * len * 0.60;
      var cyy = topY + sa * len * 0.30 - len * 0.14;
      var wdt = len * 0.17;
      c2.beginPath();
      c2.moveTo(topX, topY);
      c2.quadraticCurveTo(cxx, cyy - wdt, tipX, tipY);
      c2.quadraticCurveTo(cxx, cyy + wdt, topX, topY);
      c2.fillStyle = (i % 2) ? '#2E7A4E' : '#41A06A';
      c2.fill();
    }
    c2.fillStyle = '#8A5A32';
    c2.beginPath(); c2.arc(topX - 8, topY + 10, 8, 0, 6.2832); c2.fill();
    c2.beginPath(); c2.arc(topX + 9, topY + 12, 7, 0, 6.2832); c2.fill();
    c2.restore();
  }

  function drawPine(c2, x, yb, h, t, seed) {
    var sway = windWave(t, seed) * h * 0.05;
    c2.save();
    c2.strokeStyle = '#6B4A2E'; c2.lineWidth = Math.max(6, h * 0.045); c2.lineCap = 'round';
    c2.beginPath(); c2.moveTo(x, yb); c2.lineTo(x + sway * 0.5, yb - h * 0.95); c2.stroke();
    for (var i = 0; i < 4; i++) {
      var ly = yb - h * (0.34 + i * 0.17);
      var lw = h * (0.30 - i * 0.055);
      var off = sway * (0.25 + i * 0.18);
      c2.fillStyle = i % 2 ? '#2E6B4F' : '#3A7E5C';
      c2.beginPath();
      c2.moveTo(x - lw + off, ly);
      c2.lineTo(x + off, ly - h * 0.22);
      c2.lineTo(x + lw + off, ly);
      c2.closePath(); c2.fill();
    }
    c2.restore();
  }

  function drawBroad(c2, x, yb, h, t, seed) {
    var sway = windWave(t, seed) * h * 0.045;
    c2.save();
    c2.strokeStyle = '#5E4128'; c2.lineWidth = Math.max(8, h * 0.06); c2.lineCap = 'round';
    c2.beginPath(); c2.moveTo(x, yb);
    c2.quadraticCurveTo(x + sway * 0.3, yb - h * 0.42, x + sway * 0.7, yb - h * 0.60); c2.stroke();
    var cx = x + sway, cy = yb - h * 0.74;
    c2.fillStyle = '#356B43';
    c2.beginPath();
    c2.arc(cx, cy, h * 0.24, 0, 6.2832);
    c2.arc(cx - h * 0.20, cy + h * 0.06, h * 0.17, 0, 6.2832);
    c2.arc(cx + h * 0.21, cy + h * 0.05, h * 0.18, 0, 6.2832);
    c2.fill();
    c2.fillStyle = 'rgba(255,255,255,0.10)';
    c2.beginPath(); c2.arc(cx - h * 0.06, cy - h * 0.07, h * 0.13, 0, 6.2832); c2.fill();
    c2.restore();
  }

  function drawTree(c2, kind, x, yb, h, t, seed) {
    if (kind === 'palm') drawPalm(c2, x, yb, h, t, seed);
    else if (kind === 'pine') drawPine(c2, x, yb, h, t, seed);
    else drawBroad(c2, x, yb, h, t, seed);
  }

  function drawGrass(c2, y, color, t, seed) {
    if (!color) return;
    c2.save(); c2.strokeStyle = color; c2.lineWidth = 3; c2.lineCap = 'round';
    for (var i = 0; i < 26; i++) {
      var gx = ((i * 71.7) % 100) / 100 * W;
      var gy = y + (((i * 37.3) % 100) / 100) * (H - y) * 0.85;
      var sw = windWave(t, i * 0.7) * 14;
      c2.beginPath(); c2.moveTo(gx, gy);
      c2.quadraticCurveTo(gx + sw * 0.4, gy - 12, gx + sw, gy - 20);
      c2.stroke();
    }
    c2.restore();
  }


  // ===== ديكور العوالم الجديدة (كلها بالكود) =====
  function drawProps(c2, t, id, w) {
    try {
      if (w.props === 'garden') {
        // شجيرات + ورد
        for (var b = 0; b < 7; b++) {
          var bx = (b * 0.16 + 0.05) * W, by = H * (0.735 + (b % 2) * 0.012);
          c2.fillStyle = b % 2 ? '#3E7A38' : '#4A8C41';
          c2.beginPath(); c2.ellipse(bx, by, W * 0.075, H * 0.028, 0, 0, 6.2832); c2.fill();
          for (var fl = 0; fl < 3; fl++) {
            c2.fillStyle = ['#F2A6B8', '#F6D46A', '#E88C7A'][fl % 3];
            c2.beginPath(); c2.arc(bx - W * 0.03 + fl * W * 0.028, by - H * 0.020, 4.2, 0, 6.2832); c2.fill();
          }
        }
        // سور خشبي قصير
        c2.strokeStyle = '#B98450'; c2.lineWidth = 5;
        c2.beginPath(); c2.moveTo(W * 0.02, H * 0.700); c2.lineTo(W * 0.30, H * 0.700); c2.stroke();
      }
      if (w.props === 'pyramids') {
        // 3 أهرامات: وش مضيء + وش في الظل + خطوط حجر + ظل على الرمل
        var pyr = [[0.20, 0.760, 0.19], [0.44, 0.760, 0.29], [0.78, 0.755, 0.12]];
        for (var pz = 0; pz < pyr.length; pz++) {
          var q = pyr[pz], cxp = q[0] * W, byp = q[1] * H, hwp = q[2] * W, hp = q[2] * W * 1.45;
          // ظل على الأرض
          c2.save(); c2.globalAlpha = 0.18; c2.fillStyle = '#8A6231';
          c2.beginPath(); c2.ellipse(cxp + hwp * 0.35, byp + H * 0.004, hwp * 1.15, H * 0.010, 0, 0, 6.2832); c2.fill(); c2.restore();
          // الوش المضيء (الشمال)
          var lit = c2.createLinearGradient(cxp - hwp, byp - hp, cxp, byp);
          lit.addColorStop(0, '#F0C98B'); lit.addColorStop(1, '#DDAE6A');
          c2.fillStyle = lit;
          c2.beginPath(); c2.moveTo(cxp - hwp, byp); c2.lineTo(cxp, byp - hp); c2.lineTo(cxp, byp); c2.closePath(); c2.fill();
          // الوش في الظل (اليمين)
          var shd = c2.createLinearGradient(cxp, byp - hp, cxp + hwp, byp);
          shd.addColorStop(0, '#B47C3E'); shd.addColorStop(1, '#94612C');
          c2.fillStyle = shd;
          c2.beginPath(); c2.moveTo(cxp, byp - hp); c2.lineTo(cxp + hwp, byp); c2.lineTo(cxp, byp); c2.closePath(); c2.fill();
          // خطوط الحجر
          c2.strokeStyle = 'rgba(120,80,38,0.16)'; c2.lineWidth = 1.6;
          for (var cl = 1; cl < 9; cl++) {
            var ly = byp - hp * (cl / 9), lw = hwp * (cl / 9);
            c2.beginPath(); c2.moveTo(cxp - lw, ly); c2.lineTo(cxp + lw, ly); c2.stroke();
          }
          // حد خارجي خفيف
          c2.strokeStyle = 'rgba(110,72,32,0.35)'; c2.lineWidth = 2;
          c2.beginPath(); c2.moveTo(cxp - hwp, byp); c2.lineTo(cxp, byp - hp); c2.lineTo(cxp + hwp, byp); c2.stroke();
        }
        // أطلال صغيرة على اليمين
        c2.fillStyle = '#C69258';
        c2.fillRect(W * 0.90, H * 0.700, W * 0.030, H * 0.060);
        c2.fillRect(W * 0.945, H * 0.716, W * 0.022, H * 0.044);
        c2.fillStyle = 'rgba(120,80,38,0.30)';
        c2.fillRect(W * 0.90, H * 0.700, W * 0.012, H * 0.060);
        // كثبان خفيفة قدام
        c2.fillStyle = 'rgba(232,200,146,0.55)';
        for (var dn = 0; dn < 3; dn++) { c2.beginPath(); c2.ellipse(W * (0.24 + dn * 0.28), H * 0.775, W * 0.22, H * 0.016, 0, 0, 6.2832); c2.fill(); }
      }
      if (w.props === 'street') {
        // عمارات على الجانبين
        var bl = [[0.02, 0.20, 0.44, '#D8CFC2'], [0.20, 0.26, 0.36, '#C9BFB0'], [0.74, 0.22, 0.42, '#D2C7B8'], [0.92, 0.28, 0.34, '#C3B8A8']];
        for (var i2 = 0; i2 < bl.length; i2++) {
          var b2 = bl[i2], x2 = b2[0] * W, w2 = b2[1] * W, h2 = b2[2] * H, y2 = H * 0.655 - h2;
          c2.fillStyle = b2[3]; c2.fillRect(x2, y2, w2, h2);
          c2.fillStyle = 'rgba(120,150,175,0.85)';
          for (var wy = 0; wy < 3; wy++) for (var wx2 = 0; wx2 < 2; wx2++) {
            c2.fillRect(x2 + w2 * (0.18 + wx2 * 0.42), y2 + h2 * (0.14 + wy * 0.24), w2 * 0.24, h2 * 0.14);
          }
        }
        // رصيف + أسفلت + خطوط
        c2.fillStyle = '#B9B3A8'; c2.fillRect(0, H * 0.655, W, H * 0.035);
        c2.fillStyle = '#5E666E'; c2.fillRect(0, H * 0.69, W, H * 0.31);
        c2.fillStyle = 'rgba(250,246,232,0.85)';
        for (var ln = 0; ln < 5; ln++) c2.fillRect(W * (0.06 + ln * 0.20), H * 0.845, W * 0.09, H * 0.012);
        // عمود نور
        c2.strokeStyle = '#4E5860'; c2.lineWidth = 7;
        c2.beginPath(); c2.moveTo(W * 0.86, H * 0.70); c2.lineTo(W * 0.86, H * 0.40); c2.stroke();
        c2.fillStyle = '#FFE9A8'; c2.beginPath(); c2.arc(W * 0.86, H * 0.385, 11, 0, 6.2832); c2.fill();
      }
      if (w.props === 'school') {
        // مبنى المدرسة
        var bX = W * 0.12, bY = H * 0.285, bW = W * 0.76, bH = H * 0.375;
        var bg2 = c2.createLinearGradient(0, bY, 0, bY + bH);
        bg2.addColorStop(0, '#F1E6CE'); bg2.addColorStop(1, '#DCCBAA');
        c2.fillStyle = bg2; c2.fillRect(bX, bY, bW, bH);
        c2.fillStyle = '#C9704E'; c2.fillRect(bX - 4, bY - H * 0.014, bW + 8, H * 0.030);
        c2.fillStyle = 'rgba(150,90,60,0.35)'; c2.fillRect(bX, bY + H * 0.300, bW, H * 0.010);
        // شبابيك بدورين
        for (var sw = 0; sw < 4; sw++) {
          for (var srow = 0; srow < 2; srow++) {
            var wx3 = bX + bW * (0.08 + sw * 0.225), wy3 = bY + bH * (0.12 + srow * 0.34);
            c2.fillStyle = 'rgba(132,176,204,0.95)'; c2.fillRect(wx3, wy3, bW * 0.145, bH * 0.20);
            c2.fillStyle = 'rgba(255,255,255,0.45)'; c2.fillRect(wx3, wy3, bW * 0.145, bH * 0.06);
            c2.strokeStyle = '#9A7B57'; c2.lineWidth = 3; c2.strokeRect(wx3, wy3, bW * 0.145, bH * 0.20);
          }
        }
        // باب + درجة
        c2.fillStyle = '#8A5A34'; c2.fillRect(W * 0.44, H * 0.505, W * 0.13, H * 0.155);
        c2.fillStyle = '#6E4526'; c2.fillRect(W * 0.505, H * 0.505, W * 0.065, H * 0.155);
        c2.fillStyle = '#C9C0AC'; c2.fillRect(W * 0.425, H * 0.655, W * 0.16, H * 0.012);
        // سور
        c2.fillStyle = '#B9C4CE'; c2.fillRect(0, H * 0.690, W, H * 0.014);
        c2.fillStyle = 'rgba(185,196,206,0.85)';
        for (var f2 = 0; f2 < 16; f2++) c2.fillRect(W * (0.01 + f2 * 0.064), H * 0.660, W * 0.012, H * 0.032);
        // سلة بيسك
        c2.strokeStyle = '#7C8894'; c2.lineWidth = 6;
        c2.beginPath(); c2.moveTo(W * 0.855, H * 0.690); c2.lineTo(W * 0.855, H * 0.560); c2.stroke();
        c2.fillStyle = '#F2EEE2'; c2.fillRect(W * 0.805, H * 0.520, W * 0.10, H * 0.048);
        c2.strokeStyle = '#8A6A4A'; c2.lineWidth = 3; c2.strokeRect(W * 0.805, H * 0.520, W * 0.10, H * 0.048);
        c2.strokeStyle = '#D2694A'; c2.lineWidth = 4;
        c2.beginPath(); c2.ellipse(W * 0.855, H * 0.578, W * 0.032, H * 0.008, 0, 0, 6.2832); c2.stroke();
      }
    } catch (e) { if (window.console) console.warn('props', e); }
  }

  function drawInterior(c2, t, id) {
    try {
      var room = (id === 'classroom');
      // حيطة
      var wg2 = c2.createLinearGradient(0, 0, 0, H * 0.72);
      if (room) { wg2.addColorStop(0, '#F4E9D2'); wg2.addColorStop(1, '#E7D6B4'); }
      else { wg2.addColorStop(0, '#F9E9D7'); wg2.addColorStop(1, '#EFD6BC'); }
      c2.fillStyle = wg2; c2.fillRect(0, 0, W, H * 0.72);
      // أرضية
      var fg = c2.createLinearGradient(0, H * 0.70, 0, H);
      if (room) { fg.addColorStop(0, '#C9A87A'); fg.addColorStop(1, '#A3835A'); }
      else { fg.addColorStop(0, '#C99A6B'); fg.addColorStop(1, '#9E7248'); }
      c2.fillStyle = fg; c2.fillRect(0, H * 0.70, W, H * 0.30);
      // خط الحيط/الأرض
      c2.fillStyle = 'rgba(90,64,42,0.18)'; c2.fillRect(0, H * 0.70, W, 6);

      var winX = room ? W * 0.06 : W * 0.62, winY = H * 0.14, winW = W * 0.30, winH = H * 0.30;
      // نور الشباك
      var lightC = room ? 'rgba(255,246,214,0.55)' : 'rgba(255,226,178,0.55)';
      c2.fillStyle = lightC;
      c2.beginPath();
      c2.moveTo(winX, winY + winH);
      c2.lineTo(winX + winW, winY + winH);
      c2.lineTo(winX + winW + W * 0.26, H * 0.95);
      c2.lineTo(winX - W * 0.10, H * 0.95);
      c2.closePath(); c2.fill();
      // الشباك
      c2.fillStyle = room ? '#BFE3F2' : '#FFE1B0'; c2.fillRect(winX, winY, winW, winH);
      c2.fillStyle = room ? 'rgba(150,205,230,0.75)' : 'rgba(255,196,120,0.65)';
      c2.fillRect(winX, winY, winW, winH * 0.5);
      c2.strokeStyle = room ? '#8A6A4A' : '#C08F5E'; c2.lineWidth = 6; c2.strokeRect(winX, winY, winW, winH);
      c2.lineWidth = 4;
      c2.beginPath(); c2.moveTo(winX + winW / 2, winY); c2.lineTo(winX + winW / 2, winY + winH); c2.stroke();
      c2.beginPath(); c2.moveTo(winX, winY + winH / 2); c2.lineTo(winX + winW, winY + winH / 2); c2.stroke();

      if (room) {
        // سبورة
        c2.fillStyle = '#2F5A44'; c2.fillRect(W * 0.52, H * 0.16, W * 0.42, H * 0.26);
        c2.strokeStyle = '#8A6A4A'; c2.lineWidth = 7; c2.strokeRect(W * 0.52, H * 0.16, W * 0.42, H * 0.26);
        c2.strokeStyle = 'rgba(255,255,255,0.55)'; c2.lineWidth = 4;
        c2.beginPath(); c2.moveTo(W * 0.57, H * 0.26); c2.lineTo(W * 0.72, H * 0.26); c2.stroke();
        c2.beginPath(); c2.moveTo(W * 0.57, H * 0.33); c2.lineTo(W * 0.66, H * 0.33); c2.stroke();
        // ديسكات
        for (var d2 = 0; d2 < 3; d2++) {
          var dx2 = W * (0.10 + d2 * 0.30), dy2 = H * (0.62 + (d2 % 2) * 0.03);
          c2.fillStyle = '#B9854F'; c2.fillRect(dx2, dy2, W * 0.24, H * 0.030);
          c2.fillStyle = '#8A5F38'; c2.fillRect(dx2 + W * 0.02, dy2 + H * 0.030, W * 0.02, H * 0.10);
          c2.fillRect(dx2 + W * 0.20, dy2 + H * 0.030, W * 0.02, H * 0.10);
        }
      } else {
        // كنبة بحشوات + سجادة + لمبة + نبات + برواز
        var sX = W * 0.50, sY = H * 0.470, sW = W * 0.42, sH = H * 0.165;
        c2.fillStyle = '#8E6B8F'; c2.fillRect(sX, sY + sH * 0.35, sW, sH * 0.65);
        // مسند الظهر
        c2.fillStyle = '#A97FA6';
        for (var cu = 0; cu < 3; cu++) {
          c2.beginPath();
          c2.ellipse(sX + sW * (0.18 + cu * 0.32), sY + sH * 0.30, sW * 0.175, sH * 0.32, 0, 0, 6.2832);
          c2.fill();
        }
        // مسندين + قاعدة
        c2.fillStyle = '#7E5C80';
        c2.fillRect(sX - sW * 0.02, sY + sH * 0.30, sW * 0.09, sH * 0.70);
        c2.fillRect(sX + sW * 0.93, sY + sH * 0.30, sW * 0.09, sH * 0.70);
        c2.fillStyle = '#9C7398'; c2.fillRect(sX, sY + sH * 0.62, sW, sH * 0.20);
        // رجلين
        c2.fillStyle = '#5C4632';
        c2.fillRect(sX + sW * 0.08, sY + sH * 0.86, W * 0.012, sH * 0.16);
        c2.fillRect(sX + sW * 0.86, sY + sH * 0.86, W * 0.012, sH * 0.16);
        // سجادة
        c2.fillStyle = '#D98B7E';
        c2.beginPath(); c2.ellipse(W * 0.44, H * 0.845, W * 0.36, H * 0.040, 0, 0, 6.2832); c2.fill();
        c2.strokeStyle = 'rgba(255,235,220,0.65)'; c2.lineWidth = 4;
        c2.beginPath(); c2.ellipse(W * 0.44, H * 0.845, W * 0.30, H * 0.030, 0, 0, 6.2832); c2.stroke();
        // لمبة
        c2.strokeStyle = '#6B5A48'; c2.lineWidth = 6;
        c2.beginPath(); c2.moveTo(W * 0.18, H * 0.06); c2.lineTo(W * 0.18, H * 0.16); c2.stroke();
        c2.fillStyle = '#F6D98C';
        c2.beginPath(); c2.moveTo(W * 0.12, H * 0.17); c2.lineTo(W * 0.24, H * 0.17); c2.lineTo(W * 0.205, H * 0.095); c2.lineTo(W * 0.155, H * 0.095); c2.closePath(); c2.fill();
        var lampG = c2.createRadialGradient(W * 0.18, H * 0.20, 8, W * 0.18, H * 0.20, W * 0.46);
        lampG.addColorStop(0, 'rgba(255,222,150,0.40)'); lampG.addColorStop(1, 'rgba(255,222,150,0)');
        c2.fillStyle = lampG; c2.fillRect(0, 0, W, H);
        // نبات في أصيص
        c2.fillStyle = '#B4653F';
        c2.beginPath(); c2.moveTo(W * 0.10, H * 0.760); c2.lineTo(W * 0.17, H * 0.760); c2.lineTo(W * 0.155, H * 0.700); c2.lineTo(W * 0.115, H * 0.700); c2.closePath(); c2.fill();
        c2.fillStyle = '#3F7A44';
        for (var lf = 0; lf < 5; lf++) {
          var la = -1.2 + lf * 0.55;
          c2.save(); c2.translate(W * 0.135, H * 0.700); c2.rotate(la);
          c2.beginPath(); c2.ellipse(0, -H * 0.035, W * 0.014, H * 0.038, 0, 0, 6.2832); c2.fill(); c2.restore();
        }
        // برواز على الحيطة
        c2.fillStyle = '#C9A063'; c2.fillRect(W * 0.30, H * 0.10, W * 0.14, H * 0.12);
        c2.fillStyle = '#9CC7D6'; c2.fillRect(W * 0.313, H * 0.113, W * 0.114, H * 0.094);
      }
    } catch (e) { if (window.console) console.warn('interior', e); }
  }

  function drawWorld(c2, t, id) {
    var w = PROC[id]; if (!w) return;
    if (w.interior) {
      drawInterior(c2, t, id);
    } else {
    var g = c2.createLinearGradient(0, 0, 0, H * 0.66);
    g.addColorStop(0, w.sky[0]); g.addColorStop(0.55, w.sky[1]); g.addColorStop(1, w.sky[2]);
    c2.fillStyle = g; c2.fillRect(0, 0, W, H * 0.66);
    // شمس + هالة
    var sx = w.sun[0] * W, sy = w.sun[1] * H, sr = w.sun[2];
    var sg = c2.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 3.2);
    sg.addColorStop(0, 'rgba(255,246,200,0.85)'); sg.addColorStop(1, 'rgba(255,246,200,0)');
    c2.fillStyle = sg; c2.beginPath(); c2.arc(sx, sy, sr * 3.2, 0, 6.2832); c2.fill();
    c2.fillStyle = w.sun[3]; c2.beginPath(); c2.arc(sx, sy, sr, 0, 6.2832); c2.fill();
    // سحاب بيتحرك بالريح
    if (w.cloud > 0) {
      for (var i = 0; i < 5; i++) {
        var base = (i * 220) + 40;
        var cx = ((base + t * 26 * windState.dir * (0.35 + windState.power)) % (W + 320)) - 160;
        drawCloud(c2, cx, H * (0.06 + (i % 3) * 0.055), 0.8 + (i % 3) * 0.3, w.cloud * 0.55);
      }
    }
    // طبقات بعيدة
    c2.fillStyle = w.far[0];
    c2.beginPath(); c2.moveTo(0, H * 0.58);
    for (var k = 0; k <= 8; k++) {
      var px = k / 8 * W;
      c2.lineTo(px, H * 0.58 - Math.abs(Math.sin(k * 1.7 + 0.6)) * H * 0.10 - H * 0.02);
    }
    c2.lineTo(W, H * 0.66); c2.lineTo(0, H * 0.66); c2.closePath(); c2.fill();
    c2.fillStyle = w.far[1];
    c2.beginPath(); c2.moveTo(0, H * 0.63);
    for (var k2 = 0; k2 <= 7; k2++) {
      var px2 = k2 / 7 * W;
      c2.lineTo(px2, H * 0.63 - Math.abs(Math.sin(k2 * 2.1 + 1.4)) * H * 0.07);
    }
    c2.lineTo(W, H * 0.70); c2.lineTo(0, H * 0.70); c2.closePath(); c2.fill();
    // أرض
    var gg = c2.createLinearGradient(0, H * 0.62, 0, H);
    gg.addColorStop(0, w.ground[0]); gg.addColorStop(1, w.ground[1]);
    c2.fillStyle = gg; c2.fillRect(0, H * 0.655, W, H * 0.345);
    // بحر / مية
    if (w.sea) {
      c2.fillStyle = '#4FA3C7'; c2.fillRect(0, H * 0.60, W, H * 0.075);
      c2.fillStyle = 'rgba(255,255,255,0.55)';
      for (var s2 = 0; s2 < 14; s2++) {
        var wx = ((s2 * 63 + t * 22 * windState.dir) % (W + 60)) - 30;
        c2.fillRect(wx, H * (0.612 + (s2 % 4) * 0.011), 26, 3);
      }
    }
    if (w.water) {
      c2.fillStyle = '#6FC3B8';
      c2.beginPath(); c2.ellipse(W * 0.52, H * 0.775, W * 0.30, H * 0.030, 0, 0, 6.2832); c2.fill();
      c2.fillStyle = 'rgba(255,255,255,0.45)';
      c2.beginPath(); c2.ellipse(W * 0.46, H * 0.771, W * 0.13, H * 0.010, 0, 0, 6.2832); c2.fill();
    }
    // عشب
    drawGrass(c2, H * 0.70, w.grass, t, 3.1);
    // شجر
    for (var ti = 0; ti < w.trees.length; ti++) {
      var tr = w.trees[ti];
      var th = H * 0.30 * tr[2];
      drawTree(c2, tr[0], tr[1] * W, H * 0.735, th, t, ti * 1.9 + 0.4);
    }
    // ضباب الغابة
    if (w.mist) {
      var mg = c2.createLinearGradient(0, H * 0.52, 0, H * 0.74);
      mg.addColorStop(0, 'rgba(226,242,214,0)'); mg.addColorStop(1, 'rgba(226,242,214,0.45)');
      c2.fillStyle = mg; c2.fillRect(0, H * 0.52, W, H * 0.22);
    }
    if (w.props) drawProps(c2, t, id, w);
    }
    // ستايل ليلي
    if (state.style === 'night') { c2.fillStyle = 'rgba(26,24,58,0.42)'; c2.fillRect(0, 0, W, H); }
    if (state.style === 'ramadan') {
      var rg = c2.createRadialGradient(W * 0.8, H * 0.3, 8, W * 0.8, H * 0.3, 260);
      rg.addColorStop(0, 'rgba(255,196,110,0.45)'); rg.addColorStop(1, 'rgba(255,196,110,0)');
      c2.fillStyle = rg; c2.fillRect(0, 0, W, H);
    }
  }


  // ===== نظام ستايل موحّد + بطل مرسوم بالكود بوضعيات =====
  var STY = {
    skin: '#F2C7A3', skinD: '#DCA57E', hair: '#3A2A22', hairHi: '#503A2C',
    shirt: '#3E9E8A', shirtD: '#2E7F6E', shorts: '#3E6FA8', shortsD: '#2F5A8C',
    shoe: '#F7F6F2', sole: '#D9D5CB', line: '#2C2230', mouth: '#A94C3A'
  };

  function rigPose(name, t) {
    var p = { aL: 9, fL: 4, aR: -9, fR: -4, lL: 3, lR: -3, kL: 0, kR: 0, lean: 0, bob: 0, mouth: 'smile', eye: 1, tilt: 0, open: 0 };
    if (name === 'walk') {
      var sw = Math.sin(t * 4.2);
      p.lL = 26 * sw; p.lR = -26 * sw;
      p.kL = 20 * Math.max(0, sw); p.kR = 20 * Math.max(0, -sw);
      p.aL = -24 * sw + 5; p.aR = 24 * sw - 5;
      p.bob = -Math.abs(sw) * 0.012;
    } else if (name === 'wave') {
      p.aR = -158; p.fR = -158 + Math.sin(t * 8.5) * 26; p.aL = 12; p.tilt = -5; p.mouth = 'open';
    } else if (name === 'point') {
      p.aR = -96; p.fR = -96; p.aL = 10; p.lean = 2; p.mouth = 'open'; p.eye = 1.05;
    } else if (name === 'jump') {
      var j = Math.abs(Math.sin(t * 2.1));
      p.bob = -0.12 * j; p.lean = -1.5;
      p.aL = 118; p.fL = 26 + 6 * j;
      p.aR = -142; p.fR = -20 - 5 * j;
      p.lL = 20 * j; p.lR = -12 * j; p.kL = 40 * j; p.kR = 16 * j;
      p.mouth = 'open'; p.eye = 1.1;
    } else if (name === 'surprise') {
      p.aL = 138; p.aR = -138; p.fL = 152; p.fR = -152; p.mouth = 'o'; p.eye = 1.25; p.bob = -0.012;
    } else {
      var br = Math.sin(t * 1.6);
      p.aL = 9 + br * 2; p.aR = -9 - br * 2; p.bob = br * 0.004; p.tilt = br * 1.2;
    }
    return p;
  }

  // ===== شخصيات أصلية مرسومة بالكود (نفس نظام الستايل) =====
  var RIG_CHARS = {
    rig:       { name: 'الولد',      skin: '#F2C7A3', skinD: '#DCA57E', hair: '#3A2A22', hairHi: '#503A2C', shirt: '#3E9E8A', shirtD: '#2E7F6E', bottom: '#3E6FA8', bottomD: '#2F5A8C', shoe: '#F7F6F2', outfit: 'tee', hairStyle: 'curly', headScale: 1.0, eyeScale: 1.0 },
    rig_anime: { name: 'أنمي',       skin: '#F6D2B4', skinD: '#E0B492', hair: '#2E2748', hairHi: '#6A5F9E', shirt: '#E4633F', shirtD: '#C44E2F', bottom: '#2B2F45', bottomD: '#20233A', shoe: '#2E2E38', outfit: 'jacket', hairStyle: 'spiky', headScale: 1.02, eyeScale: 1.45 },
    rig_girl:  { name: 'بنت كرتون',  skin: '#F7D0B0', skinD: '#E2B08C', hair: '#6B3B22', hairHi: '#8A5233', shirt: '#E4699B', shirtD: '#C9507F', bottom: '#E4699B', bottomD: '#C9507F', shoe: '#FFFFFF', outfit: 'dress', hairStyle: 'pony', headScale: 1.0, eyeScale: 1.3 },
    rig_cap:   { name: 'بطل كاب',    skin: '#E8B98F', skinD: '#D2A176', hair: '#2C2320', hairHi: '#463830', shirt: '#5B8FD6', shirtD: '#4774B4', bottom: '#4A4F5A', bottomD: '#3A3E47', shoe: '#F2F0EA', outfit: 'hoodie', hairStyle: 'cap', headScale: 1.0, eyeScale: 1.1 }
  };

  function drawRig(c2, t, poseName, heroKey, hOverride) {
    try {
      var C = RIG_CHARS[heroKey] || RIG_CHARS.rig;
      var h = hOverride || H * state.size * 0.86;
      var x = state.pos * W, yb = H * 0.815;
      var P = rigPose(poseName || 'idle', t);
      var line = '#2C2230';
      var outW = Math.max(1.8, h * 0.009);
      var headR = h * 0.135 * C.headScale;
      var headCy = yb - h + headR * 1.04 + P.bob * h;
      var neckY = headCy + headR * 0.86 + P.bob * h;
      var hipY = yb - h * 0.40 + P.bob * h;
      var shY = neckY + h * 0.018;
      var shW = h * 0.085, waistW = h * 0.078;
      var armU = h * 0.155, armF = h * 0.145, armW = h * 0.040;
      var thigh = h * 0.205, shin = h * 0.185, legW = h * 0.062;

      function endOf(px, py, a1, l1, a2, l2) {
        var r1 = a1 * Math.PI / 180, r2 = (a1 + a2) * Math.PI / 180;
        return { x: px - Math.sin(r1) * l1 - Math.sin(r2) * l2, y: py + Math.cos(r1) * l1 + Math.cos(r2) * l2 };
      }
      // طرف بعرض بيتغيّر: أعرض عند الكتف/الورك، بيضيق عند المرفق/الركبة، وأرفع عند الرسغ/الكاحل
      function limb(px, py, a1, l1, a2, l2, w, col, wEnd) {
        var r1 = a1 * Math.PI / 180, r2 = (a1 + a2) * Math.PI / 180;
        var mx = px - Math.sin(r1) * l1, my = py + Math.cos(r1) * l1;
        var ex = mx - Math.sin(r2) * l2, ey = my + Math.cos(r2) * l2;
        var wS = w * 1.55, wM = w * 1.00, wE = wEnd || w * 0.55;
        var n1x = Math.cos(r1), n1y = Math.sin(r1), n2x = Math.cos(r2), n2y = Math.sin(r2);
        var p = new Path2D();
        function quad(ax, ay, bx, by, wa, wb, nx, ny) {
          p.moveTo(ax + nx * wa / 2, ay + ny * wa / 2);
          p.lineTo(bx + nx * wb / 2, by + ny * wb / 2);
          p.lineTo(bx - nx * wb / 2, by - ny * wb / 2);
          p.lineTo(ax - nx * wa / 2, ay - ny * wa / 2);
          p.closePath();
        }
        quad(px, py, mx, my, wS, wM, n1x, n1y);
        quad(mx, my, ex, ey, wM, wE, n2x, n2y);
        p.moveTo(px + wS / 2, py); p.arc(px, py, wS / 2, 0, 6.2832);
        p.moveTo(mx + wM * 0.56, my); p.arc(mx, my, wM * 0.56, 0, 6.2832);
        p.moveTo(ex + wE / 2, ey); p.arc(ex, ey, wE / 2, 0, 6.2832);
        c2.lineCap = 'round';
        c2.strokeStyle = line; c2.lineWidth = outW * 1.9; c2.stroke(p);
        c2.fillStyle = col; c2.fill(p);
        // ثنية المفصل: خط رفيع عبر الكوع/الركبة
        c2.strokeStyle = 'rgba(40,24,18,0.22)'; c2.lineWidth = Math.max(1.4, outW * 0.85);
        c2.beginPath();
        c2.moveTo(mx - n2x * wM * 0.34, my - n2y * wM * 0.34);
        c2.lineTo(mx + n2x * wM * 0.34, my + n2y * wM * 0.34);
        c2.stroke();
        return { x: ex, y: ey, a: r2 };
      }
      function shoe(ex, ey, s) {
        var sw = h * 0.058, sh2 = h * 0.030, dir = (s >= 0 ? 1 : -1);
        c2.save(); c2.translate(ex + h * 0.010 * dir, ey + h * 0.008);
        c2.fillStyle = C.shoe; c2.strokeStyle = line; c2.lineWidth = outW; c2.lineJoin = 'round';
        c2.beginPath();
        c2.moveTo(-sw * 0.44, -sh2 * 0.62);
        c2.quadraticCurveTo(-sw * 0.62, sh2 * 0.10, -sw * 0.46, sh2 * 0.40);
        c2.lineTo(sw * 0.50, sh2 * 0.40);
        c2.quadraticCurveTo(sw * 0.72, sh2 * 0.08, sw * 0.50, -sh2 * 0.56);
        c2.quadraticCurveTo(0, -sh2 * 0.96, -sw * 0.44, -sh2 * 0.62);
        c2.closePath(); c2.fill(); c2.stroke();
        c2.strokeStyle = 'rgba(40,30,40,0.45)'; c2.lineWidth = Math.max(1.2, outW * 0.7);
        c2.beginPath();
        c2.moveTo(-sw * 0.10, sh2 * 0.34);
        c2.quadraticCurveTo(sw * 0.30 * dir, sh2 * 0.02, sw * 0.52 * dir, -sh2 * 0.30);
        c2.stroke();
        c2.fillStyle = 'rgba(44,34,48,0.80)';
        c2.beginPath();
        if (c2.roundRect) c2.roundRect(-sw * 0.52, sh2 * 0.24, sw * 1.08, sh2 * 0.24, sh2 * 0.12);
        else c2.rect(-sw * 0.52, sh2 * 0.24, sw * 1.08, sh2 * 0.24);
        c2.fill();
        c2.restore();
      }
      // إيد بكف وأربع صوابع وإبهام، متوجّهة على امتداد الساعد
      function hand(ex, ey, ang) {
        var s = h * 0.042;
        c2.save(); c2.translate(ex, ey); c2.rotate(ang || 0);
        c2.fillStyle = C.skin; c2.strokeStyle = line; c2.lineWidth = outW * 0.9;
        c2.beginPath();
        if (c2.roundRect) c2.roundRect(-s * 0.76, -s * 0.34, s * 1.52, s * 1.16, s * 0.44);
        else c2.rect(-s * 0.76, -s * 0.34, s * 1.52, s * 1.16);
        c2.fill(); c2.stroke();
        for (var f = 0; f < 4; f++) {
          var fx = -s * 0.60 + f * s * 0.40;
          c2.beginPath();
          if (c2.roundRect) c2.roundRect(fx - s * 0.165, s * 0.70, s * 0.33, s * 0.82, s * 0.165);
          else c2.rect(fx - s * 0.165, s * 0.70, s * 0.33, s * 0.82);
          c2.fill(); c2.stroke();
        }
        c2.beginPath(); c2.ellipse(-s * 0.92, s * 0.24, s * 0.30, s * 0.52, -0.55, 0, 6.2832); c2.fill(); c2.stroke();
        c2.restore();
      }

      c2.save();
      c2.globalAlpha = 0.18; c2.fillStyle = '#5E4630';
      c2.beginPath(); c2.ellipse(x, yb + h * 0.010, h * 0.125, h * 0.021, 0, 0, 6.2832); c2.fill();
      c2.globalAlpha = 1;
      c2.translate(x, yb); c2.rotate((P.lean * Math.PI / 180) * 0.35); c2.translate(-x, -yb);

      // الرجل والإيد البعيدة
      var eBack = limb(x - h * 0.040, hipY, P.lR, thigh, P.kR, shin, legW, C.skinD, legW * 0.50);
      shoe(eBack.x, eBack.y, -0.4);
      var eBackArm = limb(x - shW * 0.92, shY, P.aL, armU, P.fL, armF, armW, C.shirtD, armW * 0.52);
      hand(eBackArm.x, eBackArm.y, eBackArm.a);

      // الرجل القريبة
      var eFront = limb(x + h * 0.040, hipY, P.lL, thigh, P.kL, shin, legW, C.skin, legW * 0.50);
      shoe(eFront.x, eFront.y, 1);

      // تحت (شورت / جيبة)
      c2.strokeStyle = line; c2.lineWidth = outW;
      if (C.outfit === 'dress') {
        c2.fillStyle = C.bottom;
        c2.beginPath();
        c2.moveTo(x - waistW * 1.02, hipY - h * 0.025);
        c2.quadraticCurveTo(x - waistW * 0.86, hipY + h * 0.045, x - waistW * 1.78, hipY + h * 0.118);
        c2.lineTo(x + waistW * 1.78, hipY + h * 0.118);
        c2.quadraticCurveTo(x + waistW * 0.86, hipY + h * 0.045, x + waistW * 1.02, hipY - h * 0.025);
        c2.closePath(); c2.fill(); c2.stroke();
      } else {
        c2.fillStyle = C.bottom;
        c2.beginPath();
        c2.moveTo(x - waistW * 1.02, hipY - h * 0.030);
        c2.lineTo(x + waistW * 1.02, hipY - h * 0.030);
        c2.lineTo(x + waistW * 0.98, hipY + h * 0.075);
        c2.lineTo(x + h * 0.012, hipY + h * 0.075);
        c2.lineTo(x + h * 0.012, hipY + h * 0.010);
        c2.lineTo(x - h * 0.012, hipY + h * 0.010);
        c2.lineTo(x - h * 0.012, hipY + h * 0.075);
        c2.lineTo(x - waistW * 0.98, hipY + h * 0.075);
        c2.closePath(); c2.fill(); c2.stroke();
      }

      // الجسم
      c2.fillStyle = C.shirt; c2.strokeStyle = line; c2.lineWidth = outW;
      var waistY = shY + (hipY - shY) * 0.60;
      c2.beginPath();
      c2.moveTo(x - shW * 0.50, shY - h * 0.028);
      c2.quadraticCurveTo(x - shW * 0.98, shY - h * 0.018, x - shW * 1.10, shY + h * 0.046);
      c2.quadraticCurveTo(x - waistW * 0.86, waistY - h * 0.030, x - waistW * 0.78, waistY);
      c2.quadraticCurveTo(x - waistW * 0.98, hipY - h * 0.055, x - waistW * 1.14, hipY - h * 0.010);
      c2.lineTo(x + waistW * 1.14, hipY - h * 0.010);
      c2.quadraticCurveTo(x + waistW * 0.98, hipY - h * 0.055, x + waistW * 0.78, waistY);
      c2.quadraticCurveTo(x + waistW * 0.86, waistY - h * 0.030, x + shW * 1.10, shY + h * 0.046);
      c2.quadraticCurveTo(x + shW * 0.98, shY - h * 0.018, x + shW * 0.50, shY - h * 0.028);
      c2.quadraticCurveTo(x, shY + h * 0.004, x - shW * 0.50, shY - h * 0.028);
      c2.closePath(); c2.fill(); c2.stroke();
      if (C.outfit === 'jacket' || C.outfit === 'hoodie') {
        c2.strokeStyle = C.shirtD; c2.lineWidth = Math.max(2, h * 0.010);
        c2.beginPath(); c2.moveTo(x, shY + h * 0.010); c2.lineTo(x, hipY - h * 0.020); c2.stroke();
        c2.fillStyle = C.shirtD;
        c2.beginPath(); c2.moveTo(x - shW * 0.55, shY - h * 0.005); c2.lineTo(x, shY + h * 0.045); c2.lineTo(x - shW * 0.95, shY + h * 0.050); c2.closePath(); c2.fill();
        c2.beginPath(); c2.moveTo(x + shW * 0.55, shY - h * 0.005); c2.lineTo(x, shY + h * 0.045); c2.lineTo(x + shW * 0.95, shY + h * 0.050); c2.closePath(); c2.fill();
      }

      // الرقبة
      c2.fillStyle = C.skinD;
      c2.beginPath(); c2.rect(x - h * 0.026, neckY - h * 0.030, h * 0.052, h * 0.045); c2.fill();

      // الراس
      var hx = x + Math.sin(P.tilt * Math.PI / 180) * headR * 0.30, hy = headCy;
      c2.save(); c2.translate(hx, hy); c2.rotate(P.tilt * Math.PI / 180);
      if (C.hairStyle === 'pony') {
        c2.fillStyle = C.hair;
        c2.beginPath(); c2.ellipse(-headR * 1.05, headR * 0.30, headR * 0.34, headR * 0.62, 0.35, 0, 6.2832); c2.fill();
      }
      c2.fillStyle = C.skin; c2.strokeStyle = line; c2.lineWidth = outW;
      c2.beginPath(); c2.ellipse(0, 0, headR * 0.94, headR * 1.00, 0, 0, 6.2832); c2.fill(); c2.stroke();
      c2.beginPath(); c2.ellipse(-headR * 0.92, headR * 0.06, headR * 0.16, headR * 0.21, 0, 0, 6.2832); c2.fill(); c2.stroke();
      c2.beginPath(); c2.ellipse(headR * 0.92, headR * 0.06, headR * 0.16, headR * 0.21, 0, 0, 6.2832); c2.fill(); c2.stroke();

      // الشعر
      c2.fillStyle = C.hair; c2.strokeStyle = line; c2.lineWidth = outW * 0.8;
      if (C.hairStyle === 'spiky') {
        c2.beginPath(); c2.ellipse(0, -headR * 0.26, headR * 0.97, headR * 0.52, 0, Math.PI, 6.2832); c2.fill(); c2.stroke();
        for (var sp = 0; sp < 7; sp++) {
          var a2 = Math.PI * 1.045 + sp * (Math.PI * 0.91 / 6);
          var ux2 = Math.cos(a2), uy2 = Math.sin(a2);
          var bx2 = ux2 * headR * 0.90, by2 = uy2 * headR * 0.86 - headR * 0.05;
          var tx2 = ux2 * headR * 1.46, ty2 = uy2 * headR * 1.42 - headR * 0.05;
          var w2 = headR * 0.20;
          c2.beginPath();
          c2.moveTo(bx2 - uy2 * w2, by2 + ux2 * w2);
          c2.lineTo(tx2, ty2);
          c2.lineTo(bx2 + uy2 * w2, by2 - ux2 * w2);
          c2.closePath(); c2.fill(); c2.stroke();
        }
      } else if (C.hairStyle === 'cap') {
        c2.fillStyle = C.hair;
        c2.beginPath(); c2.ellipse(0, -headR * 0.30, headR * 0.97, headR * 0.56, 0, Math.PI, 6.2832); c2.fill();
        c2.fillStyle = C.shirt; c2.strokeStyle = line; c2.lineWidth = outW;
        c2.beginPath(); c2.ellipse(0, -headR * 0.50, headR * 0.99, headR * 0.60, 0, Math.PI, 6.2832); c2.fill(); c2.stroke();
        c2.fillStyle = C.shirtD;
        c2.beginPath(); c2.ellipse(0, -headR * 0.50, headR * 1.22, headR * 0.20, 0, 0, 6.2832); c2.fill(); c2.stroke();
        c2.fillStyle = C.shirt;
        c2.beginPath(); c2.arc(0, -headR * 1.09, headR * 0.10, 0, 6.2832); c2.fill(); c2.stroke();
      } else {
        c2.beginPath(); c2.ellipse(0, -headR * 0.40, headR * 1.00, headR * 0.70, 0, Math.PI, 6.2832); c2.fill(); c2.stroke();
        for (var cu = 0; cu < 5; cu++) {
          var cang = -1.95 + cu * 0.55;
          c2.beginPath();
          c2.arc(Math.cos(cang) * headR * 0.78, -headR * 0.26 + Math.sin(cang) * headR * 0.32, headR * 0.29, 0, 6.2832);
          c2.fill();
        }
        if (C.hairStyle === 'pony') {
          c2.beginPath(); c2.ellipse(0, -headR * 0.30, headR * 1.00, headR * 0.60, 0, Math.PI, 6.2832); c2.fill();
        }
      }
      if (C.hairStyle !== 'cap') {
        // خصلات: خطوط شعر منفصلة بدل كتلة واحدة
        c2.strokeStyle = 'rgba(20,12,10,0.40)'; c2.lineWidth = Math.max(1.6, headR * 0.062); c2.lineCap = 'round';
        for (var hs = 0; hs < 5; hs++) {
          var bxs = -headR * 0.62 + hs * headR * 0.31;
          c2.beginPath();
          c2.moveTo(bxs, -headR * 0.94);
          c2.quadraticCurveTo(bxs + headR * 0.13, -headR * 0.68, bxs + headR * 0.03, -headR * 0.44);
          c2.stroke();
        }
        c2.fillStyle = C.hairHi;
        c2.beginPath(); c2.ellipse(-headR * 0.28, -headR * 0.62, headR * 0.26, headR * 0.13, -0.5, 0, 6.2832); c2.fill();
      }

      // العينين
      var eS = C.eyeScale;
      var ey = headR * 0.12, ex = headR * 0.36, ew = headR * 0.150 * eS * P.eye, eh = headR * 0.190 * eS * P.eye;
      c2.fillStyle = '#FFFFFF'; c2.strokeStyle = line; c2.lineWidth = outW * 0.8;
      c2.beginPath(); c2.ellipse(-ex, ey, ew, eh, 0, 0, 6.2832); c2.fill(); c2.stroke();
      c2.beginPath(); c2.ellipse(ex, ey, ew, eh, 0, 0, 6.2832); c2.fill(); c2.stroke();
      c2.fillStyle = C.hairStyle === 'spiky' ? '#4A3FA8' : '#3A2A2A';
      c2.beginPath(); c2.arc(-ex + headR * 0.02, ey + headR * 0.015, headR * 0.085 * eS, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(ex + headR * 0.02, ey + headR * 0.015, headR * 0.085 * eS, 0, 6.2832); c2.fill();
      c2.fillStyle = '#FFFFFF';
      c2.beginPath(); c2.arc(-ex + headR * 0.06, ey - headR * 0.02, headR * 0.032, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(ex + headR * 0.06, ey - headR * 0.02, headR * 0.032, 0, 6.2832); c2.fill();

      // الحواجب
      c2.strokeStyle = C.hair; c2.lineWidth = Math.max(1.8, headR * 0.075); c2.lineCap = 'round';
      var bl = (P.mouth === 'o' || P.mouth === 'open') ? -headR * 0.07 : 0;
      c2.beginPath(); c2.moveTo(-ex - headR * 0.13, ey - headR * 0.36 + bl); c2.lineTo(-ex + headR * 0.13, ey - headR * 0.42 + bl); c2.stroke();
      c2.beginPath(); c2.moveTo(ex - headR * 0.13, ey - headR * 0.42 + bl); c2.lineTo(ex + headR * 0.13, ey - headR * 0.36 + bl); c2.stroke();

      // خدود + بوز
      c2.fillStyle = 'rgba(232,142,120,0.30)';
      c2.beginPath(); c2.ellipse(-headR * 0.58, headR * 0.42, headR * 0.15, headR * 0.09, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.ellipse(headR * 0.58, headR * 0.42, headR * 0.15, headR * 0.09, 0, 0, 6.2832); c2.fill();
      if (P.mouth === 'o') {
        c2.fillStyle = STY.mouth;
        c2.beginPath(); c2.ellipse(0, headR * 0.50, headR * 0.12, headR * 0.16, 0, 0, 6.2832); c2.fill();
      } else if (P.mouth === 'open') {
        c2.fillStyle = STY.mouth;
        c2.beginPath(); c2.ellipse(0, headR * 0.50, headR * 0.18, headR * 0.12, 0, 0, 6.2832); c2.fill();
        c2.fillStyle = '#FFFFFF';
        c2.beginPath(); c2.ellipse(0, headR * 0.44, headR * 0.14, headR * 0.040, 0, 0, 6.2832); c2.fill();
      } else {
        c2.strokeStyle = STY.mouth; c2.lineWidth = Math.max(2, headR * 0.070); c2.lineCap = 'round';
        c2.beginPath(); c2.arc(0, headR * 0.34, headR * 0.24, 0.35, Math.PI - 0.35); c2.stroke();
      }
      c2.restore();

      // الإيد القريبة
      var eArm = limb(x + shW * 0.92, shY, P.aR, armU, P.fR, armF, armW, C.shirt, armW * 0.52);
      hand(eArm.x, eArm.y, eArm.a);

      c2.restore();
    } catch (e) { if (window.console) console.warn('rig', e); }
  }

  function rigPoseForTime(t) {
    var seq = ['idle', 'walk', 'point', 'wave', 'jump', 'surprise'];
    var dur = Math.max(2, state.dur || 9);
    var idx = Math.floor((t / dur) * seq.length) % seq.length;
    if (t < 0.6) return 'idle';
    return seq[idx];
  }

  // عالم من لوحة حبر (ملك عام)؟ بيحتاج سكريم غامق ونص أبيض عشان يتقري
  function isInkWorld(id) {
    var P = window.PD_WORLDS;
    if (!P || !P.items) return false;
    for (var i = 0; i < P.items.length; i++) if (P.items[i].key === id) return true;
    return false;
  }

  function renderTo(c2, cw, ch, t, mode) {
    var isNew = (mode === 'new');
    var k = cw / W;
    c2.save(); c2.scale(k, k);
    c2.clearRect(0, 0, W, H);
    c2.fillStyle = '#FFF7E8'; c2.fillRect(0, 0, W, H);
    var cam = camFor(t), camOn = (cam.z !== 1);
    if (camOn) { c2.save(); c2.translate(cam.cx, cam.cy); c2.scale(cam.z, cam.z); c2.translate(-cam.cx, -cam.cy); }
    var sceneId = state.scene;
    if (state.multi && PROC[state.scene]) {
      var ord = ['garden', 'pyramids', 'street', 'school', 'classroom', 'home', 'oasis', 'snow', 'coast', 'jungle'];
      var i0 = ord.indexOf(state.scene); if (i0 < 0) i0 = 0;
      var seg = t / Math.max(0.5, state.dur);
      if (seg >= 0.67) sceneId = ord[(i0 + 6) % ord.length];
      else if (seg >= 0.34) sceneId = ord[(i0 + 3) % ord.length];
    }
    var ink = !PROC[sceneId] && (isInkWorld(sceneId) || !!(plates[sceneId] || ASSETS[sceneId]));
    if (PROC[sceneId]) {
      drawWorld(c2, t, sceneId);
    } else {
      var p = styledFor(state.scene) || plates[state.scene] || plates.garden;
      if ((p.naturalWidth === undefined && p.width) || (p.complete && p.naturalWidth)) c2.drawImage(p, 0, 0, W, H);
    }

    // غبار: في الجديد بينبض مع النبضة
    var m = motion(t, state.dur, mode);
    if (state.cine) {
      var wp = filmP(t);
      if (wp < 0.24) { var wk = wp / 0.24; m.dy += -Math.abs(Math.sin(wk * Math.PI * 5)) * 11; m.lean += Math.sin(wk * Math.PI * 10) * 2.2; }
    }
    for (var i = 0; i < dust.length; i++) {
      var d = dust[i];
      var yy = (d.y - d.s * t) % 1; if (yy < 0) yy += 1;
      var a = d.a * (mode === 'old' ? 1 : (0.75 + 0.5 * m.glow));
      c2.beginPath(); c2.arc(d.x * W, (0.08 + yy * 0.84) * H, d.r, 0, 6.2832);
      c2.fillStyle = 'rgba(255,247,224,' + a + ')'; c2.fill();
    }

    drawCompanion(c2, t);

    var hs = styledHero();
    if (hs && (hs.naturalWidth || hs.width)) {
      var hh = H * state.size, hw = hs.width * hh / hs.height;
      var bx = heroPosAt(t) * W - hw / 2 + m.sway, by = H * 0.815 - hh + m.dy;
      // ظل واحد على الأرض
      c2.save(); c2.fillStyle = '#3A2A1E';
      if (ink) {
        // على لوحة الحبر: ظل بتدرّج شعاعي (بيبان على الحبر المزدحم أكتر من إهليلج شفاف)
        var scx = bx + hw * 0.5, scy = H * 0.815 + 2;
        var sg = c2.createRadialGradient(scx, scy, 1, scx, scy, hw * 0.52);
        sg.addColorStop(0, 'rgba(26,17,10,0.50)');
        sg.addColorStop(0.45, 'rgba(26,17,10,0.30)');
        sg.addColorStop(1, 'rgba(26,17,10,0)');
        c2.save();
        c2.translate(scx, scy); c2.scale(1, (hh * 0.055) / (hw * 0.52)); c2.translate(-scx, -scy);
        c2.fillStyle = sg;
        c2.beginPath(); c2.arc(scx, scy, hw * 0.52, 0, 6.2832); c2.fill();
        c2.restore();
      } else {
        c2.globalAlpha = 0.20;
        c2.beginPath(); c2.ellipse(bx + hw * 0.58, H * 0.815 - 2, hw * 0.36, hh * 0.020, 0, 0, 6.2832); c2.fill();
      }
      c2.restore();
      c2.save();
      c2.translate(bx + hw / 2, by + hh);
      c2.rotate(m.lean * Math.PI / 180);
      if (mode === 'new' && rimHero) {
        c2.globalAlpha = 0.9;
        c2.drawImage(rimHero, -hw / 2 - hw * 0.013, -hh - hh * 0.004, hw, hh);
        c2.globalAlpha = 1;
      }
      c2.drawImage(hs, -hw / 2, -hh, hw, hh);
      c2.restore();
    }

    if (state.hero && state.hero.indexOf('rig') === 0) {
      var pn = (state.pose && state.pose !== 'auto') ? state.pose : (mode === 'new' ? rigPoseForTime(t) : 'idle');
      drawRig(c2, t, pn, state.hero);
    }

    if (isNew) overlay(c2, t, m);
    if (isNew) weatherOverlay(c2, t);

    // الطبقة القريبة: عتمة ناعمة تحت + ورق شجر في الكورنر = عمق
    if (camOn) c2.restore();
    if (mode === 'new' && fgLayer) c2.drawImage(fgLayer, 0, 0, W, H);

    var cap = captionAt(t);
    if (cap.text) {
      var fade = cap.a;
      var lines = wrap(cap.text, W * 0.84);
      c2.save(); c2.globalAlpha = fade;
      var lh = 56, top = H * 0.775 - (lines.length - 1) * lh;
      // شريط غامق شفاف ورا النص: مقروء فوق أي خلفية، وجوّه المنطقة الآمنة
      c2.font = '600 44px Cairo, sans-serif';
      var maxW2 = 0;
      for (var mw2 = 0; mw2 < lines.length; mw2++) maxW2 = Math.max(maxW2, arSpan(c2, lines[mw2], '600 44px Cairo, sans-serif'));
      var padX2 = 36, padY2 = 26;
      var bw2 = Math.min(W - 40, maxW2 + padX2 * 2), bh2 = (lines.length - 1) * lh + 48 + padY2 * 2;
      c2.fillStyle = 'rgba(0,0,0,0.55)';
      c2.beginPath();
      if (c2.roundRect) c2.roundRect((W - bw2) / 2, top - 24 - padY2, bw2, bh2, 28);
      else c2.rect((W - bw2) / 2, top - 24 - padY2, bw2, bh2);
      c2.fill();
      c2.textAlign = 'center'; c2.direction = 'rtl'; c2.textBaseline = 'middle';
      c2.fillStyle = '#FFF7E8';
      for (var j = 0; j < lines.length; j++) arCenter(c2, lines[j], top + j * lh, '600 44px Cairo, sans-serif');
      c2.restore();
    }
    c2.save();
    c2.font = '700 26px Cairo, sans-serif'; c2.textAlign = 'right';
    if (ink) {
      c2.fillStyle = 'rgba(28,20,14,0.48)';
      var tw = c2.measureText('حكّاوي · © جمال أيمن').width;
      c2.beginPath();
      if (c2.roundRect) { c2.roundRect(W - 22 - tw - 18, 196, tw + 36, 44, 12); c2.fill(); }
      else { c2.fillRect(W - 22 - tw - 18, 196, tw + 36, 44); }
      c2.fillStyle = 'rgba(255,253,246,0.96)';
    } else {
      c2.fillStyle = 'rgba(42,32,54,0.72)';
    }
    arText(c2, 'حكّاوي · © جمال أيمن', W - 24, 218, '700 26px Cairo, sans-serif');
    c2.restore();

    // فتحة الفيلم: بيبدأ من كريمي، وقفلة بكارت نهاية باسم حكّاوي وحقوقه
    if (state.cine) {
      var fp = filmP(t);
      var oA = 1 - sm(fp / 0.045);
      if (oA > 0.002) {
        c2.save(); c2.globalAlpha = oA; c2.fillStyle = '#FFF7E8'; c2.fillRect(0, 0, W, H); c2.restore();
      }
      var eA = sm((fp - 0.885) / 0.045);
      if (eA > 0.002) {
        c2.save();
        c2.globalAlpha = eA; c2.fillStyle = '#FFF7E8'; c2.fillRect(0, 0, W, H);
        c2.globalAlpha = sm((fp - 0.905) / 0.04);
        c2.textAlign = 'center'; c2.direction = 'rtl'; c2.textBaseline = 'middle';
        c2.fillStyle = '#2A2036'; c2.font = '800 92px Cairo, sans-serif';
        arCenter(c2, 'حكّاوي', H * 0.40, '800 92px Cairo, sans-serif');
        c2.fillStyle = '#E0A93C'; c2.font = '800 54px Cairo, sans-serif';
        c2.fillText('\u2605', W / 2, H * 0.478);
        var kid = String(state.name || '').replace(/\s+/g, ' ').trim();
        c2.fillStyle = '#6B5B45'; c2.font = '600 36px Cairo, sans-serif';
        if (kid) {
          arCenter(c2, 'فيلم من صنع', H * 0.548, '600 34px Cairo, sans-serif');
          c2.fillStyle = '#B8822A';
          arFit(c2, kid, H * 0.607, '800 54px Cairo, sans-serif', W * 0.74);
          c2.fillStyle = 'rgba(42,32,54,0.62)'; c2.font = '600 26px Cairo, sans-serif';
          arCenter(c2, '© جمال أيمن', H * 0.668, '600 26px Cairo, sans-serif');
        } else {
          arCenter(c2, 'فيلم من صنعك', H * 0.552, '600 36px Cairo, sans-serif');
          c2.fillStyle = 'rgba(42,32,54,0.62)'; c2.font = '600 28px Cairo, sans-serif';
          arCenter(c2, '© جمال أيمن', H * 0.625, '600 28px Cairo, sans-serif');
        }
        c2.restore();
      }
    }
    c2.restore();
  }

  var rimHero = null, fgLayer = null;
  function companionInfo() {
    for (var i = 0; i < COMPANIONS.length; i++) if (COMPANIONS[i].key === state.companion) return COMPANIONS[i];
    return null;
  }
  // بيرسم الرفيق في الجهة الفاضية من الكادر، وبحجمه المناسب
  function drawCompanion(c2, t) {
    var info = companionInfo();
    if (!info || !info.key) return;
    var im = compImgs[info.key];
    if (!im || !(im.naturalWidth || im.width)) return;
    var hp = heroPosAt(t);
    var hh = H * state.size * info.scale, hw = im.width * hh / im.height;
    var side = hp > 0.5 ? -1 : 1;
    var cx = hp * W + side * (W * 0.22);
    var al = 1;
    if (state.cine) {
      var p = filmP(t);
      var kk = sm((p - 0.30) / 0.12);
      if (kk <= 0) return;
      al = kk;
      cx += side * (1 - kk) * W * 0.12;
    }
    cx = Math.max(hw * 0.52, Math.min(W - hw * 0.52, cx));
    var by = H * 0.815 - hh + Math.sin(t * 6.2832 * 0.6 + 1.1) * 1.6;
    var bx = cx - hw / 2;
    c2.save(); c2.globalAlpha = 0.18 * al; c2.fillStyle = '#5E4630';
    c2.beginPath(); c2.ellipse(cx, H * 0.815 - 2, hw * 0.34, hh * 0.020, 0, 0, 6.2832); c2.fill();
    c2.restore();
    c2.save(); c2.globalAlpha = al;
    c2.drawImage(im, bx, by, hw, hh);
    c2.restore();
  }

  function buildLayers() {
    if (!hero.complete || !hero.naturalWidth) return;
    var c = document.createElement('canvas'); c.width = hero.width; c.height = hero.height;
    var x = c.getContext('2d');
    x.drawImage(hero, 0, 0);
    x.globalCompositeOperation = 'source-in';
    x.fillStyle = '#FFD9A0'; x.fillRect(0, 0, c.width, c.height);
    rimHero = c;
    var f = document.createElement('canvas'); f.width = W; f.height = H;
    var fx = f.getContext('2d');
    var g2 = fx.createLinearGradient(0, H * 0.90, 0, H);
    g2.addColorStop(0, 'rgba(96,66,46,0)'); g2.addColorStop(1, 'rgba(96,66,46,0.16)');
    fx.fillStyle = g2; fx.fillRect(0, H * 0.90, W, H * 0.10);
    fgLayer = f.filter ? f : f;
  }
  function draw(t) { renderTo(ctx, W, H, t, 'new'); }
  var STILL_T = null;
  function drawStill() {
    var f = (typeof STILL_T === 'number' && !isNaN(STILL_T)) ? STILL_T : (state.cine ? 0.78 : 0.12);
    draw((state.dur || 9) * f);
  }

  // ---------- واجهة ----------

  // عوالم «حكايات عالمية»: البطل الافتراضي بطل كاست نضيف، والولد 3D (أصله تالف) مخفي هنا بس
  function inkSceneNow() {
    var id = state.scene;
    if (PROC[id]) return false;
    var pl = (window.PD_WORLDS && window.PD_WORLDS.items) || [];
    for (var pi = 0; pi < pl.length; pi++) { if (pl[pi].key === id) return true; }
    return !!(isInkWorld(id) || plates[id] || ASSETS[id]);
  }
  // تحميل عالم «حكايات عالمية» عند الطلب بدل ما الصفحة تشيل ٤٧٢ كيلو من الأول
  var __pdLoading = {};
  function ensureWorld(key, done) {
    done = done || function () {};
    if (!key || String(key).indexOf('pd_') !== 0) return done();
    if ((window.WORLD_ASSETS || {})[key]) return done();
    var it = null, list = (window.PD_WORLDS && window.PD_WORLDS.items) || [];
    for (var i = 0; i < list.length; i++) { if (list[i].key === key) { it = list[i]; break; } }
    if (!it || !it.file) return done();
    if (__pdLoading[key]) { __pdLoading[key].push(done); return; }
    __pdLoading[key] = [done];
    var sc = document.createElement('script');
    sc.src = it.file;
    sc.onload = sc.onerror = function () {
      var q = __pdLoading[key] || []; __pdLoading[key] = null;
      function fire() { for (var j = 0; j < q.length; j++) { try { q[j](); } catch (e) {} } }
      var src = (window.WORLD_ASSETS || {})[key];
      if (src && !plates[key]) {
        plates[key] = new Image();
        plates[key].onload = fire; plates[key].onerror = fire;
        plates[key].src = src;
      } else { fire(); }
    };
    document.head.appendChild(sc);
  }
  var PD_POS = { pd_sinbad: 0.74, pd_nights: 0.74, pd_cinderella: 0.74, pd_coach: 0.72 };
  function syncInkHero() {
    var inkNow = inkSceneNow();
    var pp = PD_POS[state.scene];
    if (pp) {
      state.pos = pp;
      var pe = document.getElementById('pos');
      if (pe) pe.value = Math.round(pp * 100);
    }
    var hb = document.querySelectorAll('.hero');
    for (var i = 0; i < hb.length; i++) {
      if (hb[i].getAttribute('data-hero') === 'boy') hb[i].style.display = inkNow ? 'none' : '';
    }
    if (inkNow && state.hero === 'boy' && heroImgs['c_boy_galabeya']) {
      state.hero = 'c_boy_galabeya';
      hero = heroImgs['c_boy_galabeya']; heroStyled = null; heroStyledFor = null;
      setHeroUI(state.hero); drawStill();
    }
  }
  function bindScene() {
    var btns = document.querySelectorAll('.scene');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        for (var k = 0; k < btns.length; k++) btns[k].classList.remove('on');
        this.classList.add('on');
        state.scene = this.getAttribute('data-scene');
        var wgrp = document.querySelectorAll('.world');
        for (var wk = 0; wk < wgrp.length; wk++) wgrp[wk].classList.remove('on');
        syncInkHero();
        drawStill();
      });
    }
  }
  function bindSize() {
    var btns = document.querySelectorAll('.sizes button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        for (var k = 0; k < btns.length; k++) btns[k].classList.remove('on');
        this.classList.add('on');
        var sv = parseFloat(this.getAttribute('data-size')); if (isNaN(sv)) return; state.size = sv;
        drawStill();
      });
    }
  }
  var ab = document.querySelectorAll('.animals button');
  for (var ai = 0; ai < ab.length; ai++) {
    ab[ai].addEventListener('click', function () {
      for (var k = 0; k < ab.length; k++) ab[k].classList.remove('on');
      this.classList.add('on');
      animalState.animal = this.getAttribute('data-animal');
      drawStill();
    });
  }
  // ---------- مكتبة الشخصيات + حزمة الشخصيات المعروفة ----------
  (function injectPacks() {
    var anyHero = document.querySelector('.hero');
    var anchorCard = anyHero ? anyHero.closest('.card') : null;
    var host = anchorCard ? anchorCard.parentNode : document.body;
    function makeCard(title, hint) {
      var c = document.createElement('div'); c.className = 'card';
      var h = document.createElement('h2');
      h.innerHTML = '<span class="num">\u2726</span> ' + title;
      c.appendChild(h);
      if (hint) { var p = document.createElement('p'); p.className = 'hint'; p.textContent = hint; c.appendChild(p); }
      return c;
    }
    function makeRow(items) {
      var r = document.createElement('div'); r.className = 'scenes two';
      items.forEach(function (it) {
        var b = document.createElement('button');
        b.className = 'hero'; b.setAttribute('data-hero', it.key);
        var im = document.createElement('img'); im.alt = '';
        var sp = document.createElement('span'); sp.textContent = it.name;
        b.appendChild(im); b.appendChild(sp); r.appendChild(b);
      });
      return r;
    }
    var inserted = 0;
    if (CAST) {
      var c1 = makeCard('مكتبة الشخصيات', 'حيوانات وطيور وناس — دوس على المجموعة عشان تفتحها.');
      CAST.groups.forEach(function (g) {
        if (!g.items || !g.items.length) return;
        var d = document.createElement('details'); d.className = 'lib';
        var sm = document.createElement('summary');
        sm.textContent = g.label + ' (' + g.items.length + ')';
        d.appendChild(sm); d.appendChild(makeRow(g.items)); c1.appendChild(d);
      });
      if (anchorCard && anchorCard.parentNode) { anchorCard.parentNode.insertBefore(c1, anchorCard.nextSibling); inserted++; }
      else host.appendChild(c1);
    }
    if (FAMOUS) {
      var c2 = makeCard(FAMOUS.label, 'حزمة اختيارية — ممكن تتشال لوحدها من غير ما يأثر على باقي الشخصيات.');
      c2.appendChild(makeRow(FAMOUS.items));
      var after = (CAST && inserted) ? anchorCard.nextSibling.nextSibling : (anchorCard ? anchorCard.nextSibling : null);
      if (anchorCard && anchorCard.parentNode) { anchorCard.parentNode.insertBefore(c2, after); }
      else host.appendChild(c2);
    }
    if (FREE) {
      var c3 = makeCard(FREE.label, '\u0634\u062e\u0635\u064a\u0627\u062a \u0627\u062a\u0639\u0645\u0644\u062a \u0645\u062e\u0635\u0648\u0635 \u0644\u062d\u0643\u0651\u0627\u0648\u064a \u2014 \u062f\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0644\u064a \u0639\u0627\u064a\u0632\u0647.');
      c3.appendChild(makeRow(FREE.items));
      var pa = document.createElement('p'); pa.className = 'hint';
      pa.textContent = FREE.attribution || '';
      c3.appendChild(pa);
      var ps = document.createElement('p'); ps.className = 'hint';
      ps.textContent = '\u0627\u0644\u0645\u0635\u0627\u062f\u0631: \u0645\u0644\u0643 \u0639\u0627\u0645 (\u0645\u0635\u0631 \u0627\u0644\u0642\u062f\u064a\u0645\u0629\u060c \u0623\u0644\u0641 \u0644\u064a\u0644\u0629 \u0648\u0644\u064a\u0644\u0629\u060c \u062c\u062d\u0627\u060c \u0639\u0646\u062a\u0631\u0629\u060c \u0623\u0644\u064a\u0633 \u0661\u0668\u0666\u0665\u060c \u0633\u0646\u062f\u0631\u064a\u0644\u0627 \u0661\u0666\u0669\u0667\u060c \u0625\u064a\u0633\u0648\u0628) + CC-BY 4.0 (\u062f\u064a\u0641\u064a\u062f \u0631\u064a\u0641\u0648\u0627) + CC-BY 3.0 (Blender Foundation) + CC-BY 4.0 (\u0631\u064a\u0646\u064a\u0647 \u0641\u0631\u0646\u0634).';
      c3.appendChild(ps);
      var after3 = c2 ? c2.nextSibling : (anchorCard ? anchorCard.nextSibling : null);
      if (anchorCard && anchorCard.parentNode) { anchorCard.parentNode.insertBefore(c3, after3); }
      else host.appendChild(c3);
    }
  })();

  // ---------- كارت عوالم الحكايات العالمية (رسم ملك عام) ----------
  (function pdWorlds() {
    var P = window.PD_WORLDS;
    if (!P || P.enabled === false || !P.items || !P.items.length) return;
    var host = document.getElementById('editor');
    if (!host) return;
    var card = document.createElement('div'); card.className = 'card';
    var h = document.createElement('h2');
    h.innerHTML = '<span class="num">\u2726</span> ' + (P.label || 'حكايات عالمية');
    card.appendChild(h);
    var hint = document.createElement('p'); hint.className = 'hint';
    hint.textContent = 'عوالم من رسومات قديمة ملك عام \u2014 البطل بتاعك يقف جواها.';
    card.appendChild(hint);
    var row = document.createElement('div');
    row.style.cssText = 'display:grid;grid-template-columns:1fr;gap:10px';
    P.items.forEach(function (it) {
      var wrap = document.createElement('div');
      var b = document.createElement('button');
      b.className = 'world'; b.setAttribute('data-world', it.key);
      b.style.cssText = 'width:100%;height:96px;border-radius:16px;border:2px solid #E8D9BE;position:relative;overflow:hidden';
      var img = (window.WORLD_ASSETS || {})[it.key] || it.thumb;
      if (img) { b.style.backgroundImage = 'url(' + img + ')'; b.style.backgroundSize = 'cover'; b.style.backgroundPosition = 'center 35%'; }
      var sp = document.createElement('span');
      sp.textContent = it.name;
      sp.style.cssText = 'position:absolute;inset-inline-start:10px;bottom:8px;background:rgba(255,247,232,.92);color:#2A2036;font-weight:800;font-size:15px;padding:2px 10px;border-radius:10px';
      b.appendChild(sp);
      wrap.appendChild(b);
      var cp = document.createElement('div');
      cp.textContent = it.story + ' \u00b7 ' + it.artist + ' \u00b7 ' + it.year + ' \u00b7 ملك عام';
      cp.style.cssText = 'font-size:11px;font-weight:600;color:#8A7A62;margin:4px 4px 0;text-align:right;direction:rtl';
      wrap.appendChild(cp);
      var lk = document.createElement('a');
      lk.href = it.src; lk.target = '_blank'; lk.rel = 'noopener';
      lk.textContent = 'المصدر والرخصة على ويكيميديا كومنز';
      lk.style.cssText = 'display:block;font-size:11px;font-weight:700;color:#7A5B2E;margin:2px 4px 0;text-align:right;direction:rtl;text-decoration:underline';
      wrap.appendChild(lk);
      row.appendChild(wrap);
    });
    card.appendChild(row);
    var first = host.querySelector('.card');
    if (first && first.parentNode) first.parentNode.insertBefore(card, first.nextSibling);
    else host.appendChild(card);
  })();

  // ---------- كارت الرفيق ----------
  (function companionCard() {
    var anyHero = document.querySelector('.hero');
    var anchorCard = anyHero ? anyHero.closest('.card') : null;
    if (!anchorCard || !anchorCard.parentNode) return;
    var card = document.createElement('div'); card.className = 'card';
    var h = document.createElement('h2');
    h.innerHTML = '<span class="num">\u2726</span> ومين معاه؟';
    card.appendChild(h);
    var p = document.createElement('p'); p.className = 'hint';
    p.textContent = 'مش لازم. لو حبيت، حط حد يقف جنب البطل في الحكاية.';
    card.appendChild(p);
    var row = document.createElement('div'); row.className = 'scenes two';
    COMPANIONS.forEach(function (c, i) {
      if (c.key && !HEROES[c.key]) return;
      var b = document.createElement('button');
      b.className = 'hero' + (i === 0 ? ' on' : '');
      b.setAttribute('data-comp', c.key);
      if (c.key) { var im = document.createElement('img'); im.alt = ''; im.src = HEROES[c.key]; b.appendChild(im); }
      else { var ph = document.createElement('span'); ph.textContent = '\u2014'; ph.style.fontSize = '34px'; ph.style.opacity = '.5'; b.appendChild(ph); }
      var sp = document.createElement('span'); sp.textContent = c.name; b.appendChild(sp);
      row.appendChild(b);
    });
    card.appendChild(row);
    anchorCard.parentNode.insertBefore(card, anchorCard.nextSibling);
    var bs = row.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) {
      bs[i].addEventListener('click', function () {
        for (var k = 0; k < bs.length; k++) bs[k].classList.remove('on');
        this.classList.add('on');
        state.companion = this.getAttribute('data-comp') || '';
        drawStill();
      });
    }
  })();

  var hb = document.querySelectorAll('.hero');
  for (var hi = 0; hi < hb.length; hi++) {
    if (hb[hi].getAttribute('data-comp') !== null) continue;
    hb[hi].addEventListener('click', function () {
      for (var k = 0; k < hb.length; k++) hb[k].classList.remove('on');
      this.classList.add('on');
      state.hero = this.getAttribute('data-hero');
      if (typeof syncPoseRow === 'function') syncPoseRow();
      var im = heroImgs[state.hero];
      if (!im) return;
      hero = im; heroStyled = null; heroStyledFor = null;
      if (hero.complete && hero.naturalWidth) { buildLayers(); drawStill(); }
    });
  }
  var hth = document.querySelectorAll('.hero img');
  for (var hti = 0; hti < hth.length; hti++) {
    var hk = hth[hti].parentNode.getAttribute('data-hero');
    if (hk === null) continue;
    var hsrc = hk === 'boy' ? HEROES.kidcard : HEROES[hk];
    if (hsrc) hth[hti].src = hsrc;
  }
  var wldb = document.querySelectorAll('.world');
  for (var wi2 = 0; wi2 < wldb.length; wi2++) {
    wldb[wi2].addEventListener('click', function () {
      var grp = document.querySelectorAll('.world');
      for (var k = 0; k < grp.length; k++) grp[k].classList.remove('on');
      var scn = document.querySelectorAll('.scene');
      for (var k2 = 0; k2 < scn.length; k2++) scn[k2].classList.remove('on');
      this.classList.add('on');
      state.scene = this.getAttribute('data-world');
      syncInkHero();
      ensureWorld(state.scene, function () { syncInkHero(); drawStill(); });
    });
  }
  // بوزات البطل المرسوم
  function syncPoseRow() {
    var row = document.getElementById('poseRow'); if (!row) return;
    row.style.display = (state.hero && state.hero.indexOf('rig') === 0) ? 'flex' : 'none';
    var bs = row.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', bs[i].getAttribute('data-pose') === state.pose);
  }
  (function () {
    var row = document.getElementById('poseRow');
    if (!row) return;
    var bs = row.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) {
      bs[i].addEventListener('click', function () {
        state.pose = this.getAttribute('data-pose');
        syncPoseRow(); drawStill();
      });
    }
  })();
  // مصغّر البطل المرسوم على الكارت
  setTimeout(function () {
    try {
      var keys = ['rig', 'rig_anime', 'rig_girl', 'rig_cap'];
      var savePos = state.pos, saveHero = state.hero;
      state.pos = 0.5;
      for (var q = 0; q < keys.length; q++) {
        var btn = document.querySelector('.hero[data-hero=' + keys[q] + '] img');
        if (!btn) continue;
        var off = document.createElement('canvas'); off.width = W; off.height = H;
        state.hero = keys[q];
        drawRig(off.getContext('2d'), 0, 'idle', keys[q]);
        var th = document.createElement('canvas'); th.width = 240; th.height = 300;
        th.getContext('2d').drawImage(off, W * 0.30, H * 0.30, W * 0.40, H * 0.54, 0, 0, 240, 300);
        btn.src = th.toDataURL('image/png');
      }
      state.pos = savePos; state.hero = saveHero;
    } catch (e) { if (window.console) console.warn('rigthumb', e); }
  }, 60);

  var mt = document.getElementById('multiworld');
  if (mt) {
    mt.addEventListener('click', function () {
      if (this.disabled) return;
      state.multi = !state.multi;
      this.classList.toggle('on', state.multi);
      drawStill();
    });
  }
  function syncMulti() {
    var b = document.getElementById('multiworld'); if (!b) return;
    var ok = !!PROC[state.scene];
    if (!ok && state.multi) { state.multi = false; b.classList.remove('on'); }
    b.disabled = !ok;
    b.style.opacity = ok ? '1' : '0.45';
    b.textContent = ok ? '🎬 خلّي الفيلم يغيّر المكان' : '🎬 تغيير المكان شغال في العوالم المرسومة بس';
  }
  document.addEventListener('click', function (e) {
    var el = e.target;
    while (el && el !== document.body) {
      if (el.classList && (el.classList.contains('world') || el.classList.contains('scene'))) { setTimeout(syncMulti, 0); return; }
      el = el.parentNode;
    }
  });
  setTimeout(syncMulti, 0);
  var wndb = document.querySelectorAll('.wind button');
  for (var wi3 = 0; wi3 < wndb.length; wi3++) {
    wndb[wi3].addEventListener('click', function () {
      var grp = document.querySelectorAll('.wind button');
      for (var k = 0; k < grp.length; k++) grp[k].classList.remove('on');
      this.classList.add('on');
      var pw = parseFloat(this.getAttribute('data-power'));
      var dr = this.getAttribute('data-dir');
      if (!isNaN(pw)) windState.power = pw;
      if (dr) windState.dir = (dr === 'left') ? -1 : 1;
      drawStill();
    });
  }
  var wdb = document.querySelectorAll('.windir button');
  for (var wdi = 0; wdi < wdb.length; wdi++) {
    wdb[wdi].addEventListener('click', function () {
      for (var k = 0; k < wdb.length; k++) wdb[k].classList.remove('on');
      this.classList.add('on');
      windState.dir = (this.getAttribute('data-dir') === 'left') ? -1 : 1;
      drawStill();
    });
  }
  var wb = document.querySelectorAll('.weather button');
  for (var wbi = 0; wbi < wb.length; wbi++) {
    wb[wbi].addEventListener('click', function () {
      for (var k = 0; k < wb.length; k++) wb[k].classList.remove('on');
      this.classList.add('on');
      weatherState.weather = this.getAttribute('data-weather');
      drawStill();
    });
  }
  var thumbs=document.querySelectorAll('.scene img');
  for (var ti=0; ti<thumbs.length; ti++){ var kk=thumbs[ti].parentNode.getAttribute('data-scene'); if(ASSETS[kk]) thumbs[ti].src=ASSETS[kk]; }

  var sb = document.querySelectorAll('.styles button');
  for (var sbi = 0; sbi < sb.length; sbi++) {
    sb[sbi].addEventListener('click', function () {
      for (var k = 0; k < sb.length; k++) sb[k].classList.remove('on');
      this.classList.add('on');
      state.style = this.getAttribute('data-style');
      drawStill();
    });
  }
  var db = document.querySelectorAll('.durs button');
  for (var dbi = 0; dbi < db.length; dbi++) {
    db[dbi].addEventListener('click', function () {
      for (var k = 0; k < db.length; k++) db[k].classList.remove('on');
      this.classList.add('on');
      state.dur = parseInt(this.getAttribute('data-dur'), 10);
    });
  }
  bindScene(); bindSize();

  var posEl = document.getElementById('pos');
  (function () {
    var b = document.getElementById('cineOn');
    if (/cine=0/.test(location.search)) state.cine = false;
    if (!b) return;
    b.classList.toggle('on', !!state.cine);
    b.addEventListener('click', function () { state.cine = !state.cine; b.classList.toggle('on', state.cine); drawStill(); });
  })();

  posEl.addEventListener('input', function () { state.pos = parseInt(this.value, 10) / 100; drawStill(); });

  (function storyCards() {
    var host = document.getElementById('storyRow');
    if (!host) return;
    STORIES.forEach(function (st) {
      var b = document.createElement('button');
      b.type = 'button';
      b.style.cssText = 'padding:12px 10px;border:2px solid #E8D9BE;background:#FFFDF7;border-radius:16px;font-family:inherit;font-weight:800;font-size:15px;color:#2A2036;cursor:pointer;line-height:1.5';
      b.textContent = st.name;
      b.addEventListener('click', function () { applyStory(st); });
      host.appendChild(b);
    });
  })();

  // زرار «حكاية عشوائية»: بيختار حكاية من المكتبة ويظبط كل حاجة لوحده
  (function () {
    var rb = document.getElementById('storyRandom');
    if (!rb) return;
    rb.addEventListener('click', function () {
      var st = STORIES[Math.floor(Math.random() * STORIES.length)];
      applyStory(st);
      rb.textContent = '🎲 حكاية تانية — «' + st.name + '»';
    });
  })();

  var lineEl = document.getElementById('line');
  var line2El = document.getElementById('line2');
  if (line2El) line2El.addEventListener('input', function () { state.line2 = this.value; killVoiceIfEdited(); drawStill(); });
  state.line = lineEl.value;
  lineEl.addEventListener('input', function () { state.line = this.value; killVoiceIfEdited(); drawStill(); });

  // اسم الطفل: بيظهر في كارت آخر الفيلم وعلى بطاقة الحكاية
  var nameEl = document.getElementById('kidName');
  if (nameEl) {
    nameEl.addEventListener('input', function () { state.name = this.value.slice(0, 18); drawStill(); });
    nameEl.addEventListener('change', function () { state.name = this.value.slice(0, 18); drawStill(); });
  }

  var chips = document.querySelectorAll('.chip');
  for (var c = 0; c < chips.length; c++) {
    chips[c].addEventListener('click', function () { lineEl.value = this.textContent; state.line = this.textContent; drawStill(); });
  }
  document.getElementById('micOn').addEventListener('change', function () { state.mic = this.checked; });
  (function () {
    var v = document.getElementById('voiceOn');
    if (!v) return;
    v.addEventListener('change', function () { state.voiceOn = this.checked; applyVoiceDur(); });
  })();

  // ---------- التسجيل ----------
  // mp4 الأول دايماً: الفيلم لازم يتبعت واتساب/فيسبوك ويتشغل على مشغل الموبايل العادي
  function mimeCandidates(hasAudio) {
    if (!window.MediaRecorder) return [];
    var vids = ['avc1.42E01E', 'avc1.4D401E', 'avc1'];
    var list = [], i;
    if (hasAudio) {
      // مع صوت: لازم نوع بيشيل مسار صوت. لو أخدنا نوع فيديو بس، المسجل بيقف في نص الفيلم
      // AAC الأول (أوسع توافق على الموبايل وواتساب)، وبعده opus جوه mp4
      for (i = 0; i < vids.length; i++) list.push('video/mp4;codecs=' + vids[i] + ',mp4a.40.2');
      list.push('video/mp4;codecs=avc1,opus');
      list.push('video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm');
    } else {
      for (i = 0; i < vids.length; i++) list.push('video/mp4;codecs=' + vids[i]);
      list.push('video/mp4');
      list.push('video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm');
    }
    return list.filter(function (t) { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } });
  }

  function say(s) { statusEl.textContent = s || ''; }

  function makeFilm() {
    if (!ready) { say('استنى ثانية، الصور لسه بتحمّل…'); return; }
    if (window.__recording) return;
    window.__recording = true;
    var btn = document.getElementById('makeBtn');
    btn.disabled = true;
    editor.style.pointerEvents = 'none';

    var stream = cv.captureStream(FPS);
    var micStream = null, bed = null;
    // الـAudioContext بيتفتح هنا جوّه الـclick نفسه: لو اتفتح بعد await بيقعد suspended والصوت مبيتسجلش
    var wantVoice = !!(state.voiceOn && state.voiceClip);
    var ac0 = null;
    if (wantVoice) {
      try {
        var AC0 = window.AudioContext || window.webkitAudioContext;
        if (AC0) { ac0 = new AC0(); if (ac0.state === 'suspended') ac0.resume().catch(function () {}); }
      } catch (e0) { ac0 = null; }
    }

    function start() {
      var hasAudio = stream.getAudioTracks().length > 0;
      var cands = mimeCandidates(hasAudio);
      var rec = null;
      for (var ci = 0; ci < cands.length && !rec; ci++) {
        try { rec = new MediaRecorder(stream, { mimeType: cands[ci], videoBitsPerSecond: 1800000 }); }
        catch (e) { rec = null; }
      }
      if (!rec && hasAudio) {
        // مفيش نوع بيشيل صوت في المتصفح ده: نشيل الصوت ونطلع فيلم صامت بدل ملف مكسور
        stream.getAudioTracks().forEach(function (t) { try { stream.removeTrack(t); } catch (e) {} });
        cands = mimeCandidates(false);
        for (var cj = 0; cj < cands.length && !rec; cj++) {
          try { rec = new MediaRecorder(stream, { mimeType: cands[cj], videoBitsPerSecond: 1800000 }); }
          catch (e3) { rec = null; }
        }
        if (rec) say('المتصفح ده مش بيسجل صوت — الفيلم هيتسجل من غير صوت.');
      }
      if (!rec) { try { rec = new MediaRecorder(stream); } catch (e2) { fail(); return; } }
      var chunks = [];
      rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
      rec.onstop = function () {
        var type = (chunks[0] && chunks[0].type) || 'video/webm';
        var blob = new Blob(chunks, { type: type });
        var url = URL.createObjectURL(blob);
        vid.src = url;
        dl.href = url;
        dl.setAttribute('download', 'hikayti.' + (/mp4/.test(type) ? 'mp4' : 'webm'));
        result.style.display = 'block';
        editor.style.display = 'none';
        say(blob.size < 40000 ? 'الفيلم طلع قصير جدًا — جرّب تاني، ولو كرر جرّبه من غير صوت الراوي.' : 'فيلمك جاهز — دوس على الفيديو تشوفه، وبعدها نزله.');
        document.title = 'DONE:' + blob.size;
        window.__lastSize = blob.size;
        window.__recording = false;
        if (micStream) micStream.getTracks().forEach(function (tr) { tr.stop(); });
        if (bed && bed.ac) { try { bed.ac.close(); } catch (e2) {} }
      };
      rec.start();
      if (bed && bed.buf && bed.ac) {
        try {
          var bs = bed.ac.createBufferSource();
          bs.buffer = bed.buf; bs.connect(bed.master);
          bs.start(bed.ac.currentTime + VOICE_DELAY);
        } catch (e) {}
      }
      var t0 = performance.now();
      var raf;
      function tick() {
        var t = (performance.now() - t0) / 1000;
        if (t >= state.dur) { cancelAnimationFrame(raf); draw(1.2); setTimeout(function () { rec.stop(); }, 260); return; }
        draw(t); raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    }

    function countdown() {
      var n = 3, t0 = performance.now();
      say('استعد… هتبدأ في ٣ ثواني، واتكلم لما يبدأ');
      (function cd() {
        var k = (performance.now() - t0) / 1000;
        var left = Math.ceil(n - k);
        draw(0.05);
        if (left > 0) {
          ctx.save();
          ctx.fillStyle = 'rgba(24,18,32,0.35)'; ctx.fillRect(0, 0, W, H);
          ctx.font = '800 200px Cairo, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#FFF7E8'; ctx.fillText(String(left), W / 2, H / 2);
          ctx.restore();
          requestAnimationFrame(cd);
        } else { say(''); start(); }
      })();
    }

    function fail() {
      say('المتصفح ده مش قادر يسجل الفيديو. جرب من كروم.');
      window.__recording = false; btn.disabled = false; editor.style.pointerEvents = '';
    }

    // الصوت: صوت الراوي (لو الحكاية معاها) + الميكروفون، مخلوطين في مسار واحد
    function prepareAudio() {
      var wantVoice = !!(state.voiceOn && state.voiceClip);
      if (!wantVoice) {
        if (micStream) micStream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
        countdown();
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) {
        if (micStream) micStream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
        countdown();
        return;
      }
      var ac = ac0 || new AC();
      try { if (ac.state === 'suspended') ac.resume(); } catch (e) {}
      var dest = ac.createMediaStreamDestination();
      var master = ac.createGain(); master.gain.value = 0.95;
      master.connect(dest); master.connect(ac.destination);
      if (micStream && micStream.getAudioTracks().length) {
        var msrc = ac.createMediaStreamSource(micStream);
        var mg = ac.createGain(); mg.gain.value = 0.9; msrc.connect(mg); mg.connect(master);
      }
      say('بجهّز صوت الحكاية…');
      fetch(state.voiceClip).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
        return new Promise(function (res, rej) { ac.decodeAudioData(b, res, rej); });
      }).then(function (buf) {
        bed = { ac: ac, master: master, dest: dest, buf: buf };
        var tr = dest.stream.getAudioTracks()[0];
        if (tr) stream.addTrack(tr);
        countdown();
      }).catch(function () {
        bed = { ac: ac, master: master, dest: dest, buf: null };
        var tr2 = dest.stream.getAudioTracks()[0];
        if (tr2) stream.addTrack(tr2);
        countdown();
      });
    }

    if (state.mic && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (ms) {
        micStream = ms;
        prepareAudio();
      }).catch(function () {
        say('مفيش إذن ميكروفون — هنسجل الفيلم بصوت الراوي بس.');
        prepareAudio();
      });
    } else {
      prepareAudio();
    }
  }


  // ---------- بطاقة الحكاية: صورة صغيرة تتبعت واتساب ----------
  function wrapLines(g, text, maxW, maxLines) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var lines = [], cur = '', truncated = false;
    for (var i = 0; i < words.length; i++) {
      var t = cur ? cur + ' ' + words[i] : words[i];
      if (g.measureText(t).width <= maxW || !cur) { cur = t; }
      else {
        if (lines.length === maxLines - 1) { truncated = true; break; }
        lines.push(cur); cur = words[i];
      }
    }
    if (cur) lines.push(cur);
    if (truncated && lines.length) lines[lines.length - 1] = lines[lines.length - 1].replace(/\s+$/, '') + '…';
    return lines;
  }

  function makeCard() {
    var CW = 1080, CH = 1920, topPad = 34, botStrip = 104;
    var c = document.createElement('canvas'); c.width = CW; c.height = CH;
    var g = c.getContext('2d');
    g.fillStyle = '#FBF3E2'; g.fillRect(0, 0, CW, CH);

    var fh = CH - topPad - botStrip;
    var fw = Math.round(W * fh / H);
    var fx = Math.round((CW - fw) / 2), fy = topPad;
    drawStill();
    g.save(); g.translate(fx, fy);
    g.drawImage(cv, 0, 0, W, H, 0, 0, fw, fh);
    g.restore();
    g.strokeStyle = 'rgba(58,46,70,0.35)'; g.lineWidth = 3;
    g.strokeRect(fx + 1.5, fy + 1.5, fw - 3, fh - 3);

    g.textAlign = 'center'; g.textBaseline = 'middle';
    var kid2 = String(state.name || '').replace(/\s+/g, ' ').trim();
    var cap = kid2 ? ('حكاية ' + kid2 + ' ★   © جمال أيمن ٢٠٢٦') : 'حكّاوي ★   © جمال أيمن ٢٠٢٦';
    var fsz = 40;
    g.font = '800 ' + fsz + 'px Cairo, sans-serif';
    while (g.measureText(cap).width > CW - 120 && fsz > 22) { fsz -= 2; g.font = '800 ' + fsz + 'px Cairo, sans-serif'; }
    g.fillStyle = '#3A2E46';
    g.fillText(cap, CW / 2, fy + fh + botStrip / 2);
    return c;
  }

  function downloadCard() {
    var c = makeCard();
    var a = document.createElement('a');
    a.download = 'hikayti-card.jpg';
    a.href = c.toDataURL('image/jpeg', 0.82);
    document.body.appendChild(a); a.click(); a.remove();
    say('بطاقة الحكاية نزلت — ابعتها لحد بتحبه');
  }
  window.__makeCard = makeCard;
  (function () {
    var b1 = document.getElementById('cardBtn'), b2 = document.getElementById('cardBtn2');
    if (b1) b1.addEventListener('click', downloadCard);
    if (b2) b2.addEventListener('click', downloadCard);
  })();

  document.getElementById('makeBtn').addEventListener('click', makeFilm);
  document.getElementById('again').addEventListener('click', function () {
    result.style.display = 'none'; editor.style.display = ''; editor.style.pointerEvents = '';
    document.getElementById('makeBtn').disabled = false; say(''); drawStill();
  });


  // معاينة سريعة: ?style=night&dur=6
  var qs = location.search;
  var mt2 = /[?&]t=([0-9.]+)/.exec(qs);
  if (mt2) STILL_T = parseFloat(mt2[1]);
  var ms = /style=(warm|line|night|rain|ramadan|bw)/.exec(qs);
  if (ms) {
    state.style = ms[1];
    var sbx = document.querySelectorAll('.styles button');
    for (var qi = 0; qi < sbx.length; qi++) {
      sbx[qi].classList.toggle('on', sbx[qi].getAttribute('data-style') === state.style);
    }
  }
  var msc = /scene=(garden|yard|desert|ruins)/.exec(qs); if (msc && plates[msc[1]]) { state.scene = msc[1]; var sbn=document.querySelectorAll('.scene'); for (var qz=0;qz<sbn.length;qz++) sbn[qz].classList.toggle('on', sbn[qz].getAttribute('data-scene')===state.scene); }
  var man = /animal=(bird|butterfly)/.exec(qs); if (man) { animalState.animal = man[1]; var abn=document.querySelectorAll('.animals button'); for (var qy=0;qy<abn.length;qy++) abn[qy].classList.toggle('on', abn[qy].getAttribute('data-animal')===animalState.animal); }
  var md = /dur=(6|9|12)/.exec(qs);
  if (md) {
    state.dur = parseInt(md[1], 10);
    var dbx = document.querySelectorAll('.durs button');
    for (var qj = 0; qj < dbx.length; qj++) {
      dbx[qj].classList.toggle('on', dbx[qj].getAttribute('data-dur') === md[1]);
    }
  }

  // معاينة جنب بعض: القديم × الجديد
  (function () {
    var cvO = document.getElementById('cvOld'), cvN = document.getElementById('cvNew');
    if (!cvO || !cvN) return;
    var cO = cvO.getContext('2d'), cN = cvN.getContext('2d'), t0 = performance.now();
    function loop() {
      requestAnimationFrame(loop);
      if (window.__recording || !ready) return;
      var t = ((performance.now() - t0) / 1000) % 8;
      renderTo(cO, cvO.width, cvO.height, t, 'old');
      renderTo(cN, cvN.width, cvN.height, t, 'new');
    }
    loop();
  })();

  drawStill();

  // اختبار آلي: ?autotest=1
  if (/autotest/.test(location.search)) {
    document.getElementById('micOn').checked = false; state.mic = false;
    var wait = setInterval(function () {
      if (!ready) return;
      clearInterval(wait);
      makeFilm();
    }, 200);
  }
})();
