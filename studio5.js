var ASSETS=window.WORLD_ASSETS||{};
var HEROES=window.HERO_ASSETS||{};
/* حكايتي — الاستوديو: الطفل يختار مكان، يحط البطل، يكتب سطره، ويتكلم. الفيلم بيتسجل على جهازه. */
(function () {
  var W = 720, H = 1280, FPS = 24;
  var DUR = 9000;
  var cv = document.getElementById('cv'), ctx = cv.getContext('2d');
  var statusEl = document.getElementById('status');
  var editor = document.getElementById('editor'), result = document.getElementById('result');
  var vid = document.getElementById('vid'), dl = document.getElementById('dl');

  var state = { scene: 'garden', hero: 'boy', pos: 0.62, size: 0.52, line: '', mic: true, style: 'warm', dur: 9 };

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
  ['knight', 'mage'].forEach(function (k) {
    if (!HEROES[k]) return;
    var im = new Image(); heroImgs[k] = im;
    im.onload = function () {
      if (state.hero !== k) return;
      hero = im; heroStyled = null; heroStyledFor = null; buildLayers(); drawStill();
    };
    im.src = HEROES[k];
  });

  // ---------- رسم ----------
  var dust = [];
  for (var i = 0; i < 26; i++) {
    dust.push({ x: Math.random(), y: Math.random(), r: 1.2 + Math.random() * 2.4, a: 0.18 + Math.random() * 0.35, s: 0.06 + Math.random() * 0.12 });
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
    return c;
  }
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
      var lh = 50, top = H * 0.865;
      var g = ctx.createLinearGradient(0, top - 30, 0, H);
      var sc = (state.style === 'night') ? '24,16,26' : '255,247,232';
      g.addColorStop(0, 'rgba(' + sc + ',0)'); g.addColorStop(0.5, 'rgba(' + sc + ',0.45)'); g.addColorStop(1, 'rgba(' + sc + ',0.80)');
      ctx.fillStyle = g; ctx.fillRect(0, top - 90, W, H - top + 90);
      ctx.font = '600 40px Cairo, sans-serif';
      ctx.textAlign = 'center'; ctx.direction = 'rtl'; ctx.textBaseline = 'middle';
      var night = state.style === 'night';
      ctx.fillStyle = night ? '#FFF3DE' : '#2A2036';
      ctx.shadowColor = night ? 'rgba(24,16,26,0.85)' : 'rgba(255,247,232,0.95)'; ctx.shadowBlur = 16;
      for (var j = 0; j < lines.length; j++) ctx.fillText(lines[j], W / 2, top + j * lh);
      ctx.restore();
    }

    // التوقيع
    ctx.save();
    ctx.font = '600 20px Cairo, sans-serif'; ctx.textAlign = 'right'; ctx.direction = 'rtl';
    ctx.fillStyle = 'rgba(42,32,54,0.65)'; ctx.fillText('© جمال أيمن', W - 20, 40);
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
        c2.beginPath(); c2.moveTo(x, y); c2.lineTo(x - 9, y + 42); c2.stroke();
      }
      c2.restore();
    }
    if (w === 'snow') {
      c2.save(); c2.fillStyle = 'rgba(255,255,255,0.92)';
      for (var s2 = 0; s2 < 72; s2++) {
        var sx2 = (((s2 * 61) % 100) / 100) * W + Math.sin(t * 1.4 + s2) * 16;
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
      c2.save(); c2.globalAlpha = 0.92; c2.fillStyle = '#FFF3D0';
      c2.beginPath(); c2.arc(W * 0.30, H * 0.17, 62, 0, 6.2832); c2.fill();
      c2.globalCompositeOperation = 'destination-out';
      c2.beginPath(); c2.arc(W * 0.30 + 26, H * 0.17 - 12, 58, 0, 6.2832); c2.fill();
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
      c2.save(); c2.translate(bx, by); c2.fillStyle = '#3B2A22';
      c2.beginPath(); c2.ellipse(0, 0, 26, 15, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.moveTo(16, -6); c2.lineTo(40, -18 - flap * 16); c2.lineTo(40, 4 + flap * 10); c2.closePath(); c2.fill();
      c2.beginPath(); c2.arc(20, -12, 9, 0, 6.2832); c2.fill();
      c2.fillStyle = '#E8A33D'; c2.beginPath(); c2.moveTo(28, -14); c2.lineTo(40, -11); c2.lineTo(28, -8); c2.closePath(); c2.fill();
      c2.restore();
    } else if (animalState.animal === 'cat') {
      var cx2 = W * 0.845, cy2 = H * 0.80 + Math.sin(t * 1.8) * 2;
      c2.save(); c2.translate(cx2, cy2); c2.scale(1.5, 1.5); c2.fillStyle = '#6B5245';
      c2.beginPath(); c2.ellipse(0, -18, 30, 26, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(0, -52, 20, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.moveTo(-18, -62); c2.lineTo(-10, -86); c2.lineTo(-2, -66); c2.closePath(); c2.fill();
      c2.beginPath(); c2.moveTo(18, -62); c2.lineTo(10, -86); c2.lineTo(2, -66); c2.closePath(); c2.fill();
      c2.strokeStyle = '#6B5245'; c2.lineWidth = 6; c2.lineCap = 'round';
      c2.beginPath(); c2.moveTo(26, -14);
      c2.quadraticCurveTo(54, -18 + Math.sin(t * 3) * 10, 42, -46); c2.stroke();
      c2.fillStyle = '#F6D97A';
      c2.beginPath(); c2.arc(-7, -54, 3.2, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(7, -54, 3.2, 0, 6.2832); c2.fill();
      c2.restore();
    } else if (animalState.animal === 'rabbit') {
      var rx2 = W * 0.845 + Math.sin(t * 1.2) * 6, ry2 = H * 0.80;
      c2.save(); c2.translate(rx2, ry2); c2.scale(1.45, 1.45); c2.fillStyle = '#F3EADA';
      c2.beginPath(); c2.ellipse(0, -22, 24, 22, 0, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(0, -52, 16, 0, 6.2832); c2.fill();
      c2.save(); c2.translate(-9, -64); c2.rotate(-0.18 + Math.sin(t * 2) * 0.04);
      c2.beginPath(); c2.ellipse(0, -16, 7, 20, 0, 0, 6.2832); c2.fill(); c2.restore();
      c2.save(); c2.translate(9, -64); c2.rotate(0.18 - Math.sin(t * 2) * 0.04);
      c2.beginPath(); c2.ellipse(0, -16, 7, 20, 0, 0, 6.2832); c2.fill(); c2.restore();
      c2.beginPath(); c2.arc(20, -16, 7, 0, 6.2832); c2.fill();
      c2.fillStyle = '#3B2A22';
      c2.beginPath(); c2.arc(-6, -54, 2.6, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.arc(6, -54, 2.6, 0, 6.2832); c2.fill();
      c2.restore();
    } else if (animalState.animal === 'butterfly') {
      var px2 = W * 0.30 + Math.sin(t * 1.1) * 44, py2 = H * 0.46 + Math.cos(t * 1.7) * 28;
      var wing = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
      c2.save(); c2.translate(px2, py2);
      c2.fillStyle = 'rgba(232,150,60,0.92)';
      c2.beginPath(); c2.ellipse(-13 * wing, -6, 16 * wing, 22, -0.4, 0, 6.2832); c2.fill();
      c2.beginPath(); c2.ellipse(13 * wing, -6, 16 * wing, 22, 0.4, 0, 6.2832); c2.fill();
      c2.fillStyle = 'rgba(120,70,30,0.95)'; c2.fillRect(-2, -14, 4, 30);
      c2.restore();
    }
  }

  function renderTo(c2, cw, ch, t, mode) {
    var isNew = (mode === 'new');
    var k = cw / W;
    c2.save(); c2.scale(k, k);
    var p = styledFor(state.scene) || plates[state.scene] || plates.garden;
    c2.clearRect(0, 0, W, H);
    c2.fillStyle = '#FFF7E8'; c2.fillRect(0, 0, W, H);
    if ((p.naturalWidth === undefined && p.width) || (p.complete && p.naturalWidth)) c2.drawImage(p, 0, 0, W, H);

    // غبار: في الجديد بينبض مع النبضة
    var m = motion(t, state.dur, mode);
    for (var i = 0; i < dust.length; i++) {
      var d = dust[i];
      var yy = (d.y - d.s * t) % 1; if (yy < 0) yy += 1;
      var a = d.a * (mode === 'old' ? 1 : (0.75 + 0.5 * m.glow));
      c2.beginPath(); c2.arc(d.x * W, (0.08 + yy * 0.84) * H, d.r, 0, 6.2832);
      c2.fillStyle = 'rgba(255,247,224,' + a + ')'; c2.fill();
    }

    var hs = styledHero();
    if (hs && (hs.naturalWidth || hs.width)) {
      var hh = H * state.size, hw = hs.width * hh / hs.height;
      var bx = state.pos * W - hw / 2 + m.sway, by = H * 0.815 - hh + m.dy;
      // ظل واحد على الأرض
      c2.save(); c2.globalAlpha = 0.20; c2.fillStyle = '#5E4630';
      c2.beginPath(); c2.ellipse(bx + hw * 0.58, H * 0.815 - 2, hw * 0.36, hh * 0.020, 0, 0, 6.2832); c2.fill();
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

    if (isNew) overlay(c2, t, m);
    if (isNew) weatherOverlay(c2, t);

    // الطبقة القريبة: عتمة ناعمة تحت + ورق شجر في الكورنر = عمق
    if (mode === 'new' && fgLayer) c2.drawImage(fgLayer, 0, 0, W, H);

    var line = (state.line || '').trim();
    if (line) {
      var fade = Math.min(1, Math.max(0, (t - 0.6) / 0.8));
      var lines = wrap(line, W * 0.84);
      c2.save(); c2.globalAlpha = fade;
      var lh = 50, top = H * 0.865;
      var sc = (state.style === 'night') ? '24,16,26' : '255,247,232';
      var g = c2.createLinearGradient(0, top - 90, 0, H);
      g.addColorStop(0, 'rgba(' + sc + ',0)'); g.addColorStop(0.5, 'rgba(' + sc + ',0.45)'); g.addColorStop(1, 'rgba(' + sc + ',0.80)');
      c2.fillStyle = g; c2.fillRect(0, top - 90, W, H - top + 90);
      var night = state.style === 'night';
      c2.font = '600 40px Cairo, sans-serif';
      c2.textAlign = 'center'; c2.direction = 'rtl'; c2.textBaseline = 'middle';
      c2.fillStyle = night ? '#FFF3DE' : '#2A2036';
      c2.shadowColor = night ? 'rgba(24,16,26,0.85)' : 'rgba(255,247,232,0.95)'; c2.shadowBlur = 16;
      for (var j = 0; j < lines.length; j++) c2.fillText(lines[j], W / 2, top + j * lh);
      c2.restore();
    }
    c2.save();
    c2.font = '600 20px Cairo, sans-serif'; c2.textAlign = 'right'; c2.direction = 'rtl';
    c2.fillStyle = 'rgba(42,32,54,0.65)'; c2.fillText('© جمال أيمن', W - 20, 40);
    c2.restore();
    c2.restore();
  }

  var rimHero = null, fgLayer = null;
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
  function drawStill() { draw(1.1); }

  // ---------- واجهة ----------
  function bindScene() {
    var btns = document.querySelectorAll('.scene');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        for (var k = 0; k < btns.length; k++) btns[k].classList.remove('on');
        this.classList.add('on');
        state.scene = this.getAttribute('data-scene');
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
  var hb = document.querySelectorAll('.hero');
  for (var hi = 0; hi < hb.length; hi++) {
    hb[hi].addEventListener('click', function () {
      for (var k = 0; k < hb.length; k++) hb[k].classList.remove('on');
      this.classList.add('on');
      state.hero = this.getAttribute('data-hero');
      var im = heroImgs[state.hero];
      if (!im) return;
      hero = im; heroStyled = null; heroStyledFor = null;
      if (hero.complete && hero.naturalWidth) { buildLayers(); drawStill(); }
    });
  }
  var hth = document.querySelectorAll('.hero img');
  for (var hti = 0; hti < hth.length; hti++) {
    var hk = hth[hti].parentNode.getAttribute('data-hero');
    var hsrc = hk === 'boy' ? HEROES.kidcard : HEROES[hk];
    if (hsrc) hth[hti].src = hsrc;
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
  posEl.addEventListener('input', function () { state.pos = parseInt(this.value, 10) / 100; drawStill(); });

  var lineEl = document.getElementById('line');
  state.line = lineEl.value;
  lineEl.addEventListener('input', function () { state.line = this.value; drawStill(); });

  var chips = document.querySelectorAll('.chip');
  for (var c = 0; c < chips.length; c++) {
    chips[c].addEventListener('click', function () { lineEl.value = this.textContent; state.line = this.textContent; drawStill(); });
  }
  document.getElementById('micOn').addEventListener('change', function () { state.mic = this.checked; });

  // ---------- التسجيل ----------
  function pickMime() {
    var list = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    for (var i = 0; i < list.length; i++) {
      if (window.MediaRecorder && MediaRecorder.isTypeSupported(list[i])) return list[i];
    }
    return '';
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
    var micStream = null;

    function start() {
      var mime = pickMime();
      var opts = { videoBitsPerSecond: 1800000 };
      if (mime) opts.mimeType = mime;
      var rec;
      try { rec = new MediaRecorder(stream, opts); }
      catch (e) { try { rec = new MediaRecorder(stream); } catch (e2) { fail(); return; } }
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
        say('فيلمك جاهز — دوس على الفيديو تشوفه، وبعدها نزّله.');
        document.title = 'DONE:' + blob.size;
        window.__lastSize = blob.size;
        window.__recording = false;
        if (micStream) micStream.getTracks().forEach(function (tr) { tr.stop(); });
      };
      rec.start();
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
      say('المتصفح ده مش قادر يسجل الفيديو. جرّب من كروم.');
      window.__recording = false; btn.disabled = false; editor.style.pointerEvents = '';
    }

    if (state.mic && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (ms) {
        micStream = ms;
        ms.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
        countdown();
      }).catch(function () {
        say('مفيش إذن ميكروفون — هنسجل الفيلم من غير صوتك.');
        countdown();
      });
    } else {
      countdown();
    }
  }

  document.getElementById('makeBtn').addEventListener('click', makeFilm);
  document.getElementById('again').addEventListener('click', function () {
    result.style.display = 'none'; editor.style.display = ''; editor.style.pointerEvents = '';
    document.getElementById('makeBtn').disabled = false; say(''); drawStill();
  });


  // معاينة سريعة: ?style=night&dur=6
  var qs = location.search;
  var ms = /style=(warm|line|night|rain|ramadan|bw)/.exec(qs);
  if (ms) {
    state.style = ms[1];
    var sbx = document.querySelectorAll('.styles button');
    for (var qi = 0; qi < sbx.length; qi++) {
      sbx[qi].classList.toggle('on', sbx[qi].getAttribute('data-style') === state.style);
    }
  }
  var msc = /scene=(garden|yard|desert|ruins)/.exec(qs); if (msc && plates[msc[1]]) { state.scene = msc[1]; var sbn=document.querySelectorAll('.scene'); for (var qz=0;qz<sbn.length;qz++) sbn[qz].classList.toggle('on', sbn[qz].getAttribute('data-scene')===state.scene); }
  var man = /animal=(bird|butterfly|cat|rabbit)/.exec(qs); if (man) { animalState.animal = man[1]; var abn=document.querySelectorAll('.animals button'); for (var qy=0;qy<abn.length;qy++) abn[qy].classList.toggle('on', abn[qy].getAttribute('data-animal')===animalState.animal); }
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
