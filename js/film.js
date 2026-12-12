/* حكايتي — الحكاية: السيناريو، الحركة، الكاميرا، الكلمات على الشاشة */
(function () {
  const TAU = Math.PI * 2;
  const A = window.HKArt;

  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function seg(t, a, b) { if (b <= a) return t >= b ? 1 : 0; const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  function kf(t, keys) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (t <= keys[i][0]) {
        const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
        const k = seg(t, t0, t1);
        return v0 + (v1 - v0) * k;
      }
    }
    return keys[keys.length - 1][1];
  }

  const STORIES = {
    garden: {
      title: 'حديقة المدرسة',
      find: 'عصفورة صغيرة وقعت من عشها',
      lines: [
        (n) => `${n} كان ماشي في حديقة المدرسة في يوم جميل.`,
        (n) => `لقى تحت الشجرة عصفورة صغيرة بتلمع ريشها.`,
        (n) => `رفعها بإيده ورجّعها لعشها فوق الشجرة.`,
        (n) => `وابتسم وقال: الحكاية الحلوة بتبدأ بخطوة صغيرة!`
      ],
      words: [
        { word: 'بتلمع', meaning: 'نورها بيبان من بعيد', at: 5.6 },
        { word: 'رجّعها', meaning: 'ودّاها مكانها تاني', at: 9.4 },
        { word: 'خطوة', meaning: 'أول حاجة بنعملها', at: 12.9 }
      ]
    },
    class: {
      title: 'الفصل',
      find: 'قلم صاحبه نساه على المكتب',
      lines: [
        (n) => `${n} كان قاعد في الفصل بيذاكر مع أصحابه.`,
        (n) => `لقى على المكتب قلم جميل منسي ومحدش شايفه.`,
        (n) => `رفعه بإيده وسأل: مين صاحب القلم ده؟ ورجّعه لصاحبه.`,
        (n) => `وابتسم وقال: الحكاية الحلوة بتبدأ بخطوة صغيرة!`
      ],
      words: [
        { word: 'منسي', meaning: 'حد سابه ونَسِيَه', at: 5.6 },
        { word: 'سأل', meaning: 'قال بصوت عالي عشان يعرف', at: 9.4 },
        { word: 'خطوة', meaning: 'أول حاجة بنعملها', at: 12.9 }
      ]
    },
    home: {
      title: 'البيت',
      find: 'قطة صغيرة خايفة تحت الترابيزة',
      lines: [
        (n) => `${n} كان قاعد في البيت في يوم هادي.`,
        (n) => `سمع صوت صغير جوه البيت، صوت قطة بتلمع عينها.`,
        (n) => `قرّب منها بهدوء وحضنها لحد ما بقت مطمنة.`,
        (n) => `وابتسم وقال: الحكاية الحلوة بتبدأ بخطوة صغيرة!`
      ],
      words: [
        { word: 'هادي', meaning: 'مفيش صوت ولا دوشة', at: 4.2 },
        { word: 'بهـدوء', meaning: 'من غير عَجَل ولا خوف', at: 9.4 },
        { word: 'خطوة', meaning: 'أول حاجة بنعملها', at: 12.9 }
      ]
    }
  };

  function buildFilm(sel) {
    const hero = A.CAST[sel.hero] || A.CAST.najm;
    const world = sel.world || 'garden';
    const look = sel.look || 'day';
    const st = STORIES[world] || STORIES.garden;
    const D = 15;
    const lines = [
      { t: 1.05, dur: 3.45 },
      { t: 4.7, dur: 3.05 },
      { t: 7.9, dur: 3.35 },
      { t: 11.35, dur: 3.0 }
    ].map((l, i) => ({ ...l, text: st.lines[i](hero.name) }));

    return {
      hero, world, look, duration: D, lines,
      words: st.words,
      title: `حكاية ${hero.name}`,
      place: st.title,
      sel: { ...sel }
    };
  }

  function talkAt(f, t) {
    for (const l of f.lines) {
      if (t >= l.t - 0.05 && t <= l.t + l.dur) return true;
    }
    return false;
  }

  function poseAt(f, t, W, H) {
    const baseY = H * 0.855;
    const baseX = W * 0.5;
    const s = H / 1280 * 1.34;

    // enter from the left with two hops
    const enterK = kf(t, [[0, -300], [0.55, -150], [1.0, 0]]);
    const hop = t < 1.05 ? Math.abs(Math.sin(t * Math.PI * 2.1)) * 46 * (1 - seg(t, 0.85, 1.05)) : 0;
    const endHop = Math.abs(Math.sin(clamp((t - 11.5) / 0.55, 0, 1) * Math.PI)) * 34;

    // idle sway
    const sway = Math.sin(t * 1.5) * 0.035;
    const breathe = Math.sin(t * 1.9) * 0.012;

    const p = {
      x: baseX + enterK, y: baseY, s,
      bob: hop + endHop + Math.sin(t * 1.9) * 3,
      lean: 0, headTilt: 0, headTurn: 0,
      armL: { a1: -0.07 + sway, a2: 0.16 }, armR: { a1: 0.07 + sway, a2: 0.16 },
      legL: { a1: 0.06, a2: 0.05 }, legR: { a1: -0.06, a2: 0.05 },
      mouth: 0, blink: 0, eyeX: 0, eyeY: 0, eyeOpen: 1, brow: 0, squash: breathe
    };

    // legs tuck during hops
    if (hop > 4) { p.legL = { a1: 0.45, a2: 0.7 }; p.legR = { a1: -0.45, a2: 0.7 }; }

    // right arm choreography
    const r1 = kf(t, [[0.9, 0.07], [1.5, 0.55], [2.3, 0.30], [3.1, 0.62], [4.0, 0.22], [4.5, 0.12]]);
    const point = seg(t, 4.8, 5.3) * (1 - seg(t, 7.2, 7.7));
    const hold = seg(t, 8.1, 8.7) * (1 - seg(t, 10.7, 11.2));
    const cheer = seg(t, 11.5, 12.1) * (1 - seg(t, 13.6, 14.2));
    const wave = seg(t, 13.9, 14.3);

    let a1R = r1;
    let a2R = 0.16 + Math.sin(t * 3.1) * 0.12;
    a1R = lerp(a1R, 1.62 + Math.sin(t * 2.4) * 0.10, point);
    a2R = lerp(a2R, 0.05, point);
    a1R = lerp(a1R, 0.85, hold);
    a2R = lerp(a2R, 0.95, hold);
    a1R = lerp(a1R, 2.75 + Math.sin(t * 8) * 0.18, cheer);
    a2R = lerp(a2R, 0.12, cheer);
    a1R = lerp(a1R, 2.45 + Math.sin(t * 12) * 0.35, wave);
    a2R = lerp(a2R, 0.25, wave);
    p.armR = { a1: a1R, a2: a2R };

    let a1L = -0.07 - sway;
    let a2L = 0.16 + Math.sin(t * 2.6 + 1) * 0.10;
    a1L = lerp(a1L, -0.95, hold * 0.9);
    a2L = lerp(a2L, 0.85, hold * 0.9);
    a1L = lerp(a1L, -2.75 + Math.sin(t * 8 + 1) * 0.18, cheer);
    a2L = lerp(a2L, 0.12, cheer);
    a1L = lerp(a1L, -1.9, wave * 0.6);
    p.armL = { a1: a1L, a2: a2L };

    // body language
    p.lean = lerp(0, 7, point) + lerp(0, 4, hold) - lerp(0, 4, cheer);
    p.headTurn = lerp(0, 0.75, point) - lerp(0, 0.2, hold) + Math.sin(t * 1.3) * 0.08;
    p.headTilt = lerp(0, -6, point) + lerp(0, 4, hold) + lerp(0, -3, cheer);
    p.eyeX = lerp(0, 0.7, point);
    p.eyeY = lerp(0, -0.2, point) + lerp(0, 0.4, hold * 0.6);
    p.eyeOpen = 1 + 0.18 * point + 0.12 * cheer;
    p.brow = 0.9 * point + 0.5 * cheer;

    // mouth
    if (talkAt(f, t)) p.mouth = 0.35 + 0.55 * Math.abs(Math.sin(t * 12.5));
    else p.mouth = 0.06;

    // blinking
    const blinks = [1.35, 3.55, 6.15, 8.35, 10.9, 13.4];
    let bl = 0;
    for (const b of blinks) {
      const d = Math.abs(t - b);
      if (d < 0.075) bl = Math.max(bl, 1 - d / 0.075);
    }
    p.blink = bl;
    return p;
  }

  const SHOTS = [
    { t0: 0, t1: 2.4, z0: 0.80, z1: 0.92, cx0: 0.46, cx1: 0.50, cy0: 0.57, cy1: 0.55 },
    { t0: 2.4, t1: 4.7, z0: 0.92, z1: 1.00, cx0: 0.50, cx1: 0.52, cy0: 0.55, cy1: 0.53 },
    { t0: 4.7, t1: 7.9, z0: 1.00, z1: 1.16, cx0: 0.52, cx1: 0.56, cy0: 0.53, cy1: 0.51 },
    { t0: 7.9, t1: 11.4, z0: 1.16, z1: 1.24, cx0: 0.56, cx1: 0.51, cy0: 0.51, cy1: 0.50 },
    { t0: 11.4, t1: 15, z0: 1.24, z1: 0.94, cx0: 0.51, cx1: 0.50, cy0: 0.50, cy1: 0.56 }
  ];

  function cameraAt(t) {
    for (let i = 0; i < SHOTS.length; i++) {
      const s = SHOTS[i];
      if (t <= s.t1 || i === SHOTS.length - 1) {
        const k = seg(t, s.t0, s.t1);
        return {
          z: lerp(s.z0, s.z1, k),
          cx: lerp(s.cx0, s.cx1, k),
          cy: lerp(s.cy0, s.cy1, k)
        };
      }
    }
  }

  function wrap(ctx, text, maxW, font) {
    ctx.font = font;
    const words = text.split(/\s+/).filter(Boolean);
    const rows = [];
    let cur = [];
    let curW = 0;
    for (const w of words) {
      const ww = ctx.measureText(w).width;
      const sp = ctx.measureText(' ').width;
      if (curW + ww + (cur.length ? sp : 0) > maxW && cur.length) {
        rows.push(cur); cur = [w]; curW = ww;
      } else { cur.push(w); curW += ww + (cur.length > 1 ? sp : 0); }
    }
    if (cur.length) rows.push(cur);
    return rows;
  }

  function drawSubtitle(ctx, f, t, W, H) {
    let line = null;
    for (const l of f.lines) if (t >= l.t - 0.15 && t <= l.t + l.dur + 0.25) line = l;
    if (!line) return;
    const appear = seg(t, line.t - 0.15, line.t + 0.25);
    const fadeOut = 1 - seg(t, line.t + line.dur + 0.05, line.t + line.dur + 0.28);
    const alpha = Math.min(appear, fadeOut);
    if (alpha <= 0.01) return;

    const font = '700 34px Cairo, system-ui, sans-serif';
    ctx.save();
    ctx.font = font;
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    const words = line.text.split(/\s+/).filter(Boolean);
    const pad = 30;
    const boxW = W - 52;
    const boxX = 26;
    const avail = boxW - pad * 2;
    const lh = 52;

    // wrap by measuring whole rows (same call the browser uses to draw them)
    const rows = [];
    let cur = [];
    for (let i = 0; i < words.length; i++) {
      const trial = cur.concat(words[i]).join(' ');
      if (cur.length && ctx.measureText(trial).width > avail) { rows.push(cur); cur = [words[i]]; }
      else cur.push(words[i]);
    }
    if (cur.length) rows.push(cur);

    const boxH = rows.length * lh + 40;
    const boxY = H - boxH - 34;
    const right = boxX + boxW - pad;

    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(28,24,42,0.66)';
    A.rr(ctx, boxX, boxY, boxW, boxH, 26); ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,120,0.38)'; ctx.lineWidth = 3; ctx.stroke();

    // which word is being spoken
    const prog = clamp((t - line.t) / line.dur, 0, 0.999);
    const idx = Math.floor(prog * words.length);

    let seen = 0;
    rows.forEach((row, ri) => {
      const y = boxY + 20 + ri * lh + lh / 2;
      const rowText = row.join(' ');
      const rowW = ctx.measureText(rowText).width;
      const sc = rowW > avail ? avail / rowW : 1;
      ctx.save();
      ctx.translate(right, y);
      ctx.scale(sc, 1);
      // highlight the active word first
      let acc = 0;
      for (let k = 0; k < row.length; k++) {
        const wWide = ctx.measureText(row.slice(0, k + 1).join(' ')).width;
        if (seen + k === idx) {
          ctx.fillStyle = 'rgba(255,201,77,0.95)';
          A.rr(ctx, -wWide - 8, -26, wWide - acc + 16, 48, 13); ctx.fill();
        }
        acc = wWide;
      }
      ctx.fillStyle = '#FFFDF6';
      ctx.fillText(rowText, 0, 0);
      // repaint the active word in dark ink on top of the gold pill
      if (idx >= seen && idx < seen + row.length) {
        const k = idx - seen;
        const wWide = ctx.measureText(row.slice(0, k + 1).join(' ')).width;
        const prev = k === 0 ? 0 : ctx.measureText(row.slice(0, k).join(' ')).width;
        ctx.save();
        ctx.beginPath();
        ctx.rect(-wWide - 8, -30, wWide - prev + 16, 60);
        ctx.clip();
        ctx.fillStyle = '#2A2036';
        ctx.fillText(rowText, 0, 0);
        ctx.restore();
      }
      ctx.restore();
      seen += row.length;
    });
    ctx.restore();
  }

  function drawWordChip(ctx, f, t, W, H) {
    const chip = f.words.find((w) => t >= w.at && t <= w.at + 2.6);
    if (!chip) return;
    const k = seg(t, chip.at, chip.at + 0.3) * (1 - seg(t, chip.at + 2.3, chip.at + 2.6));
    if (k <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = k;
    ctx.direction = 'rtl';
    const cw = Math.min(W - 90, 470);
    const cx = W - 45 - cw / 2;
    const cy = H * 0.235;
    ctx.translate(cx, cy);
    ctx.translate(0, (1 - k) * -18);
    ctx.fillStyle = 'rgba(255,248,235,0.97)';
    A.rr(ctx, -cw / 2, -62, cw, 124, 26); ctx.fill();
    ctx.strokeStyle = '#FFC94D'; ctx.lineWidth = 5; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#8A5A12';
    ctx.font = '600 24px Cairo, system-ui, sans-serif';
    ctx.fillText('كلمة من الحكاية', 0, -34);
    ctx.fillStyle = '#2A2036';
    ctx.font = '800 44px Cairo, system-ui, sans-serif';
    ctx.fillText(chip.word, 0, 6);
    ctx.fillStyle = '#5C5468';
    ctx.font = '600 22px Cairo, system-ui, sans-serif';
    ctx.fillText(chip.meaning, 0, 44);
    ctx.restore();
  }

  function drawTitle(ctx, f, t, W, H) {
    const k = seg(t, 0.15, 0.6) * (1 - seg(t, 1.9, 2.4));
    if (k <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = k;
    ctx.direction = 'rtl';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const y = H * 0.17 - (1 - k) * 14;
    ctx.fillStyle = 'rgba(255,255,255,0.86)';
    A.rr(ctx, W / 2 - 220, y - 56, 440, 112, 30); ctx.fill();
    ctx.fillStyle = '#2A2036';
    ctx.font = '800 46px Cairo, system-ui, sans-serif';
    ctx.fillText(f.title, W / 2, y - 14);
    ctx.fillStyle = '#8A5A12';
    ctx.font = '600 26px Cairo, system-ui, sans-serif';
    ctx.fillText(f.place, W / 2, y + 28);
    ctx.restore();
  }

  function drawEnd(ctx, f, t, W, H) {
    const k = seg(t, 14.0, 14.5);
    if (k <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = k * 0.95;
    ctx.fillStyle = 'rgba(28,24,42,0.78)';
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = k;
    ctx.direction = 'rtl';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFF3D6';
    ctx.font = '800 54px Cairo, system-ui, sans-serif';
    ctx.fillText('حكايتي', W / 2, H * 0.44);
    ctx.fillStyle = '#FFC94D';
    ctx.font = '600 30px Cairo, system-ui, sans-serif';
    ctx.fillText(f.title + ' — ' + f.place, W / 2, H * 0.50);
    ctx.fillStyle = 'rgba(255,243,214,0.75)';
    ctx.font = '600 24px Cairo, system-ui, sans-serif';
    ctx.fillText('© جمال أيمن', W / 2, H * 0.60);
    ctx.restore();
  }

  function drawFx(ctx, f, t, W, H, pose) {
    // sparkle where the character points
    const sp = seg(t, 4.9, 5.4) * (1 - seg(t, 7.4, 7.9));
    if (sp > 0.01) {
      const cx = pose.x + 150, cy = pose.y - 150;
      for (let i = 0; i < 3; i++) {
        const a = t * 3 + i * 2.1;
        const r = 26 + Math.sin(a) * 10;
        A.sparkle(ctx, cx + Math.cos(a) * 40, cy + Math.sin(a * 1.3) * 30, r, sp * (0.55 + 0.45 * Math.sin(a * 2)));
      }
    }
    // "!" bubble
    const b = seg(t, 5.0, 5.3) * (1 - seg(t, 6.6, 6.9));
    if (b > 0.01) {
      A.bubble(ctx, pose.x + 120, pose.y - 400, 0.9 + 0.06 * Math.sin(t * 6), '!', b);
    }
    // heart-ish sparkles on the hold
    const hh = seg(t, 8.4, 8.9) * (1 - seg(t, 10.6, 11.1));
    if (hh > 0.01) {
      for (let i = 0; i < 4; i++) {
        const a = t * 1.7 + i * 1.6;
        A.sparkle(ctx, pose.x + 96 + Math.cos(a) * 46, pose.y - 380 + Math.sin(a * 1.4) * 34, 16 + Math.sin(a) * 5, hh * 0.8);
      }
    }
    // confetti on the cheer
    const ch = seg(t, 11.6, 11.9) * (1 - seg(t, 14.0, 14.4));
    if (ch > 0.01) {
      const cols = ['#FFC94D', '#EF6F8B', '#4C7DF0', '#35C2B0', '#C79BFF'];
      for (let i = 0; i < 22; i++) {
        const st = 11.6 + (i % 7) * 0.12;
        const life = clamp((t - st) / 2.6, 0, 1);
        if (life <= 0 || life >= 1) continue;
        const px = (i * 97) % W;
        const py = -40 + life * (H * 0.9) + Math.sin(t * 2 + i) * 16;
        ctx.save();
        ctx.globalAlpha = (1 - life) * ch;
        ctx.translate(px + Math.sin(t * 1.4 + i) * 26, py);
        ctx.rotate(t * 2 + i);
        ctx.fillStyle = cols[i % cols.length];
        ctx.fillRect(-7, -4, 14, 8);
        ctx.restore();
      }
    }
  }

  function render(ctx, f, t, W, H) {
    const cam = cameraAt(t);
    ctx.save();
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.z, cam.z);
    ctx.translate(-cam.cx * W, -cam.cy * H);
    A.drawWorld(ctx, f.world, f.look, t, W, H);
    const pose = poseAt(f, t, W, H);
    A.drawKid(ctx, f.hero, pose);
    drawFx(ctx, f, t, W, H, pose);
    ctx.restore();

    // vignette
    const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(20,16,30,0.28)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);

    drawTitle(ctx, f, t, W, H);
    drawWordChip(ctx, f, t, W, H);
    drawSubtitle(ctx, f, t, W, H);
    drawEnd(ctx, f, t, W, H);
    ctx.restore();
  }

  window.HKFilm = { buildFilm, render, poseAt, STORIES };
})();
