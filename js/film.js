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
        const p = keys[i - 1], q = keys[i];
        return p[1] + (q[1] - p[1]) * seg(t, p[0], q[0]);
      }
    }
    return keys[keys.length - 1][1];
  }

  const WORDS = {
    garden: [
      { word: 'بتلمع', meaning: 'نورها بيبان من بعيد' },
      { word: 'رجّعها', meaning: 'ودّاها مكانها تاني' },
      { word: 'خطوة', meaning: 'أول حاجة بنعملها' }
    ],
    class: [
      { word: 'منسي', meaning: 'حد سابه ونَسِيَه' },
      { word: 'سأل', meaning: 'قال بصوت عالي عشان يعرف' },
      { word: 'خطوة', meaning: 'أول حاجة بنعملها' }
    ],
    home: [
      { word: 'هادي', meaning: 'مفيش صوت ولا دوشة' },
      { word: 'بهـدوء', meaning: 'من غير عَجَل ولا خوف' },
      { word: 'خطوة', meaning: 'أول حاجة بنعملها' }
    ]
  };

  function buildFilm(sel, manifest, lang) {
    const I = window.HKI18N;
    const L2 = lang || 'ar';
    const hero = A.CAST[sel.hero] || A.CAST.najm;
    const world = sel.world || 'garden';
    const look = sel.look || 'day';
    const clips = manifest.clips;
    const pre = L2 === 'ar' ? '' : L2 + '-';
    const keys = [pre + hero.id + '-' + world + '-1', pre + world + '-2', pre + world + '-3', pre + world + '-4'];
    let t = 1.05;
    const lines = keys.map((k, i) => {
      const c = clips[k];
      const line = { t, dur: c.dur, text: c.text, key: k, words: c.words || [], file: c.file };
      t += c.dur + (i < 3 ? 0.34 : 0.45);
      return line;
    });
    const duration = t + 1.35;
    const st = (I.stories[world] || I.stories.garden)[L2];
    const nm = ((I.heroes[hero.id] || {})[L2] || {}).name || hero.name;
    const wordChips = st.words.map((w, i) => ({ ...w, at: lines[i + 1].t + 0.35 }));
    return {
      hero, world, look, duration, lines, wordChips, lang: L2,
      title: L2 === 'ar' ? 'حكاية ' + nm : nm,
      place: I.worlds[world][L2],
      feeling: st.feeling,
      sel: { ...sel }
    };
  }

  function talkAt(f, t) {
    for (const l of f.lines) if (t >= l.t - 0.04 && t <= l.t + l.dur) return true;
    return false;
  }

  function poseAt(f, t, W, H) {
    const L = f.lines, E = f.duration;
    const a0 = L[0].t, a1 = L[1].t, a2 = L[2].t, a3 = L[3].t;
    const baseY = H * 0.855, baseX = W * 0.5, s = H / 1280 * 1.34;

    const enterK = kf(t, [[0, -300], [0.55, -150], [1.0, 0]]);
    const hop = t < 1.05 ? Math.abs(Math.sin(t * Math.PI * 2.1)) * 46 * (1 - seg(t, 0.85, 1.05)) : 0;
    const endHop = Math.abs(Math.sin(clamp((t - (E - 1.5)) / 0.6, 0, 1) * Math.PI)) * 34;
    const sway = Math.sin(t * 1.5) * 0.035;
    const breathe = Math.sin(t * 1.9) * 0.012;

    const p = {
      x: baseX + enterK, y: baseY, s,
      bob: hop + endHop + Math.sin(t * 1.9) * 3,
      lean: 0, headTilt: 0, headTurn: 0,
      armL: { a1: -0.34 + sway, a2: 0.08 }, armR: { a1: 0.34 + sway, a2: 0.08 },
      legL: { a1: 0.05, a2: 0.05 }, legR: { a1: -0.05, a2: 0.05 },
      mouth: 0, blink: 0, eyeX: 0, eyeY: 0, eyeOpen: 1, brow: 0, squash: breathe
    };
    if (hop > 4) { p.legL = { a1: 0.45, a2: 0.7 }; p.legR = { a1: -0.45, a2: 0.7 }; }

    const r1 = kf(t, [[a0 - 0.2, 0.34], [a0 + 0.4, 0.58], [a0 + 1.2, 0.32], [a0 + 2.0, 0.62], [a1 - 0.3, 0.16]]);
    const point = seg(t, a1 - 0.1, a1 + 0.4) * (1 - seg(t, a2 - 0.5, a2 - 0.1));
    const hold = seg(t, a2 + 0.1, a2 + 0.7) * (1 - seg(t, a3 - 0.5, a3 - 0.1));
    const cheer = seg(t, a3 + 0.15, a3 + 0.75) * (1 - seg(t, E - 1.7, E - 1.1));
    const wave = seg(t, E - 1.5, E - 1.0);

    let a1R = r1, a2R = 0.18 + Math.sin(t * 3.1) * 0.12;
    a1R = lerp(a1R, 1.62 + Math.sin(t * 2.4) * 0.10, point); a2R = lerp(a2R, 0.05, point);
    a1R = lerp(a1R, 0.85, hold); a2R = lerp(a2R, 0.95, hold);
    a1R = lerp(a1R, 2.75 + Math.sin(t * 8) * 0.18, cheer); a2R = lerp(a2R, 0.12, cheer);
    a1R = lerp(a1R, 2.45 + Math.sin(t * 12) * 0.35, wave); a2R = lerp(a2R, 0.25, wave);
    p.armR = { a1: a1R, a2: a2R };

    let a1L = -0.34 - sway, a2L = 0.08 + Math.sin(t * 2.6 + 1) * 0.10;
    a1L = lerp(a1L, -0.95, hold * 0.9); a2L = lerp(a2L, 0.85, hold * 0.9);
    a1L = lerp(a1L, -2.75 + Math.sin(t * 8 + 1) * 0.18, cheer); a2L = lerp(a2L, 0.12, cheer);
    a1L = lerp(a1L, -1.9, wave * 0.6);
    p.armL = { a1: a1L, a2: a2L };

    p.lean = lerp(0, 7, point) + lerp(0, 4, hold) - lerp(0, 4, cheer);
    p.headTurn = lerp(0, 0.75, point) - lerp(0, 0.2, hold) + Math.sin(t * 1.3) * 0.08;
    p.headTilt = lerp(0, -6, point) + lerp(0, 4, hold) + lerp(0, -3, cheer);
    p.eyeX = lerp(0, 0.7, point);
    p.eyeY = lerp(0, -0.2, point) + lerp(0, 0.4, hold * 0.6);
    p.eyeOpen = 1 + 0.16 * point + 0.10 * cheer;
    p.brow = 0.9 * point + 0.5 * cheer;
    p.mouth = talkAt(f, t) ? 0.32 + 0.55 * Math.abs(Math.sin(t * 12.5)) : 0.06;
    // التعبير بيتغيّر مع الحكاية
    if (cheer > 0.5) p.face = 'happy';
    else if (hold > 0.4) p.face = 'think';
    else if (point > 0.4) p.face = 'wow';
    else p.face = 'neutral';

    const blinks = [1.35, a0 + 2.2, a1 + 1.4, a2 + 2.0, a3 + 1.3, E - 2.1];
    let bl = 0;
    for (const b of blinks) { const d = Math.abs(t - b); if (d < 0.075) bl = Math.max(bl, 1 - d / 0.075); }
    p.blink = bl;
    return p;
  }

  function shotsFor(f) {
    const L = f.lines, E = f.duration;
    return [
      { t0: 0, t1: L[0].t + 0.7, z0: 0.78, z1: 0.90, cx0: 0.44, cx1: 0.50, cy0: 0.58, cy1: 0.55, r0: 0.6, r1: -0.3 },
      { t0: L[0].t + 0.7, t1: L[1].t + 0.5, z0: 0.90, z1: 1.02, cx0: 0.50, cx1: 0.52, cy0: 0.55, cy1: 0.54, r0: -0.3, r1: 0.2 },
      { t0: L[1].t + 0.5, t1: L[2].t + 0.7, z0: 1.04, z1: 1.24, cx0: 0.54, cx1: 0.58, cy0: 0.53, cy1: 0.46, r0: 0.2, r1: -1.5 },
      { t0: L[2].t + 0.7, t1: L[3].t + 0.6, z0: 1.22, z1: 1.30, cx0: 0.62, cx1: 0.58, cy0: 0.50, cy1: 0.50, r0: 0.9, r1: 0.6 },
      { t0: L[3].t + 0.6, t1: E, z0: 1.30, z1: 0.94, cx0: 0.54, cx1: 0.50, cy0: 0.50, cy1: 0.57, r0: 0.4, r1: 0 }
    ];
  }

  function cameraAt(f, t) {
    const sh = f._shots || (f._shots = shotsFor(f));
    for (let i = 0; i < sh.length; i++) {
      const s = sh[i];
      if (t <= s.t1 || i === sh.length - 1) {
        const k = seg(t, s.t0, s.t1);
        const drift = Math.sin(t * 0.9) * 0.18 + Math.sin(t * 2.3) * 0.06;
        return {
          z: lerp(s.z0, s.z1, k),
          cx: lerp(s.cx0, s.cx1, k) + Math.sin(t * 0.7) * 0.0025,
          cy: lerp(s.cy0, s.cy1, k) + Math.cos(t * 0.6) * 0.002,
          rot: (lerp(s.r0 || 0, s.r1 || 0, k) + drift) * Math.PI / 180
        };
      }
    }
  }

  /* ---------- الكلمات على الشاشة ---------- */
  function activeWord(line, t) {
    const words = line.text.split(/\s+/).filter(Boolean);
    const rel = t - line.t;
    if (!line.words || !line.words.length || line.words.length !== words.length) {
      return Math.floor(clamp(rel / line.dur, 0, 0.999) * words.length);
    }
    let idx = -1;
    for (let i = 0; i < line.words.length; i++) {
      if (line.words[i].t <= rel + 0.06) idx = i;
    }
    return Math.max(0, idx);
  }

  function drawSubtitle(ctx, f, t, W, H) {
    let line = null;
    for (const l of f.lines) if (t >= l.t - 0.12 && t <= l.t + l.dur + 0.22) line = l;
    if (!line) return;
    const alpha = Math.min(seg(t, line.t - 0.12, line.t + 0.2), 1 - seg(t, line.t + line.dur + 0.02, line.t + line.dur + 0.24));
    if (alpha <= 0.01) return;

    const font = '700 34px Cairo, system-ui, sans-serif';
    ctx.save();
    const ltr = f.lang !== 'ar';
    ctx.font = font;
    const sp = ctx.measureText(' ').width;
    ctx.direction = ltr ? 'ltr' : 'rtl';
    ctx.textAlign = ltr ? 'left' : 'right';
    ctx.textBaseline = 'middle';

    const words = line.text.split(/\s+/).filter(Boolean);
    const pad = 30, boxW = W - 52, boxX = 26, avail = boxW - pad * 2, lh = 52;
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
    const idx = activeWord(line, t);

    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(26,22,40,0.70)';
    A.rr(ctx, boxX, boxY, boxW, boxH, 26); ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,120,0.40)'; ctx.lineWidth = 3; ctx.stroke();

    let seen = 0;
    rows.forEach((row, ri) => {
      const y = boxY + 20 + ri * lh + lh / 2;
      const rowText = row.join(' ');
      const rowW = ctx.measureText(rowText).width;
      const sc = rowW > avail ? avail / rowW : 1;
      ctx.save();
      ctx.translate(ltr ? boxX + pad : right, y);
      ctx.scale(sc, 1);
      if (ltr) {
        let x = 0;
        for (let k = 0; k < row.length; k++) {
          const ww = ctx.measureText(row[k]).width;
          if (seen + k === idx) {
            ctx.fillStyle = 'rgba(255,201,77,0.96)';
            A.rr(ctx, x - 8, -26, ww + 16, 48, 13); ctx.fill();
          }
          x += ww + sp;
        }
        ctx.fillStyle = '#FFFDF6';
        ctx.fillText(rowText, 0, 0);
        if (idx >= seen && idx < seen + row.length) {
          let x2 = 0;
          for (let k = 0; k < idx - seen; k++) x2 += ctx.measureText(row[k]).width + sp;
          const ww = ctx.measureText(row[idx - seen]).width;
          ctx.save();
          ctx.beginPath();
          ctx.rect(x2 - 8, -30, ww + 16, 60);
          ctx.clip();
          ctx.fillStyle = '#2A2036';
          ctx.fillText(rowText, 0, 0);
          ctx.restore();
        }
      } else {
        let acc = 0;
        for (let k = 0; k < row.length; k++) {
          const wWide = ctx.measureText(row.slice(0, k + 1).join(' ')).width;
          if (seen + k === idx) {
            ctx.fillStyle = 'rgba(255,201,77,0.96)';
            A.rr(ctx, -wWide - 8, -26, wWide - acc + 16, 48, 13); ctx.fill();
          }
          acc = wWide;
        }
        ctx.fillStyle = '#FFFDF6';
        ctx.fillText(rowText, 0, 0);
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
      }
      ctx.restore();
      seen += row.length;
    });
    ctx.restore();
  }

  function drawWordChip(ctx, f, t, W, H) {
    const chip = f.wordChips.find((w) => t >= w.at && t <= w.at + 2.7);
    if (!chip) return;
    const k = seg(t, chip.at, chip.at + 0.24) * (1 - seg(t, chip.at + 2.5, chip.at + 2.7));
    if (k <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = k;
    ctx.direction = f.lang === 'ar' ? 'rtl' : 'ltr';
    const cw = Math.min(W - 80, 480);
    ctx.translate(W - 40 - cw / 2, H * 0.225 + (1 - k) * -18);
    ctx.shadowColor = 'rgba(42,24,4,0.30)';
    ctx.shadowBlur = 22; ctx.shadowOffsetY = 9;
    ctx.fillStyle = '#FFFDF6';
    A.rr(ctx, -cw / 2, -64, cw, 128, 26); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.strokeStyle = '#C97A16'; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
    A.rr(ctx, -cw / 2 + 6, -58, cw - 12, 116, 22); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#6E430A';
    ctx.font = '700 23px Cairo, system-ui, sans-serif';
    ctx.fillText((window.HKI18N[f.lang || 'ar'] || window.HKI18N.ar).wordLabel, 0, -36);
    ctx.fillStyle = '#171225';
    ctx.font = '800 46px Cairo, system-ui, sans-serif';
    ctx.fillText(chip.word, 0, 6);
    ctx.fillStyle = '#3F3950';
    ctx.font = '700 23px Cairo, system-ui, sans-serif';
    ctx.fillText(chip.meaning, 0, 46);
    ctx.restore();
  }

  function drawTitle(ctx, f, t, W, H) {
    const k = seg(t, 0.15, 0.6) * (1 - seg(t, 1.85, 2.35));
    if (k <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = k;
    ctx.direction = 'rtl';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const y = H * 0.17 - (1 - k) * 14;
    ctx.fillStyle = 'rgba(255,255,255,0.90)';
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
    const k = seg(t, f.duration - 1.25, f.duration - 0.75);
    if (k <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = k * 0.95;
    ctx.fillStyle = 'rgba(26,22,40,0.80)';
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = k;
    ctx.direction = f.lang === 'ar' ? 'rtl' : 'ltr';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFF3D6';
    ctx.font = '800 54px Cairo, system-ui, sans-serif';
    ctx.fillText((window.HKI18N[f.lang || 'ar'] || window.HKI18N.ar).endTitle, W / 2, H * 0.44);
    ctx.fillStyle = '#FFC94D';
    ctx.font = '600 30px Cairo, system-ui, sans-serif';
    ctx.fillText(f.title + ' — ' + f.place, W / 2, H * 0.50);
    ctx.fillStyle = 'rgba(255,243,214,0.78)';
    ctx.font = '600 24px Cairo, system-ui, sans-serif';
    ctx.fillText((window.HKI18N[f.lang || 'ar'] || window.HKI18N.ar).copyright, W / 2, H * 0.60);
    ctx.restore();
  }

  function drawFx(ctx, f, t, W, H, pose) {
    const L = f.lines, E = f.duration;
    if (f.world === 'garden') {
      const show = seg(t, L[1].t - 0.15, L[1].t + 0.35);
      const fly = seg(t, L[3].t + 0.1, E - 0.9);
      if (show > 0.01 && fly < 1) {
        ctx.save();
        ctx.globalAlpha = show * (1 - fly);
        const bx = pose.x + 158 + fly * 40;
        const by = pose.y - 62 - fly * 520;
        A.drawBird(ctx, bx, by, 1.05 - fly * 0.45, t, fly > 0.02 ? 1 : 0.15);
        ctx.restore();
      }
    }
    const sp = seg(t, L[1].t - 0.1, L[1].t + 0.4) * (1 - seg(t, L[2].t - 0.5, L[2].t - 0.1));
    if (sp > 0.01) {
      const cx = pose.x + 150, cy = pose.y - 150;
      for (let i = 0; i < 3; i++) {
        const a = t * 3 + i * 2.1;
        A.sparkle(ctx, cx + Math.cos(a) * 40, cy + Math.sin(a * 1.3) * 30, 26 + Math.sin(a) * 10, sp * (0.55 + 0.45 * Math.sin(a * 2)));
      }
    }
    const b = seg(t, L[1].t, L[1].t + 0.3) * (1 - seg(t, L[1].t + 1.7, L[1].t + 2.0));
    if (b > 0.01) A.bubble(ctx, pose.x + 120, pose.y - 410, 0.9 + 0.06 * Math.sin(t * 6), '!', b);

    const hh = seg(t, L[2].t + 0.5, L[2].t + 1.0) * (1 - seg(t, L[3].t - 0.7, L[3].t - 0.2));
    if (hh > 0.01) {
      for (let i = 0; i < 4; i++) {
        const a = t * 1.7 + i * 1.6;
        A.sparkle(ctx, pose.x + 96 + Math.cos(a) * 46, pose.y - 390 + Math.sin(a * 1.4) * 34, 16 + Math.sin(a) * 5, hh * 0.8);
      }
    }
    const ch = seg(t, L[3].t + 0.2, L[3].t + 0.5) * (1 - seg(t, E - 1.4, E - 1.0));
    if (ch > 0.01) {
      const cols = ['#FFC94D', '#EF6F8B', '#4C7DF0', '#35C2B0', '#C79BFF'];
      for (let i = 0; i < 24; i++) {
        const st = L[3].t + 0.2 + (i % 7) * 0.12;
        const life = clamp((t - st) / 2.8, 0, 1);
        if (life <= 0 || life >= 1) continue;
        const px = (i * 97) % W;
        const py = -40 + life * (H * 0.92) + Math.sin(t * 2 + i) * 16;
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
    const cam = cameraAt(f, t);
    ctx.save();
    ctx.fillStyle = '#0B0A12';
    ctx.fillRect(0, 0, W, H);
    // خلفية ناعمة (عمق ميدان): بترسم بنص الدقة وتتكبّر
    const k = 0.5;
    const bw = Math.max(2, Math.round(W * k)), bh = Math.max(2, Math.round(H * k));
    if (!f._bg) { f._bg = document.createElement('canvas'); f._bg.width = bw; f._bg.height = bh; f._bgc = f._bg.getContext('2d'); }
    const b = f._bgc;
    b.setTransform(1, 0, 0, 1, 0, 0);
    b.clearRect(0, 0, bw, bh);
    b.save();
    b.scale(k, k);
    b.translate(W / 2, H / 2);
    b.rotate(cam.rot || 0);
    b.scale(cam.z, cam.z);
    b.translate(-cam.cx * W, -cam.cy * H);
    A.drawWorld(b, f.world, f.look, t, W, H);
    b.restore();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(f._bg, 0, 0, bw, bh, 0, 0, W, H);

    // تلوين دافي موحّد
    const grade = ctx.createRadialGradient(W * 0.72, H * 0.1, 40, W * 0.72, H * 0.1, H * 0.95);
    grade.addColorStop(0, 'rgba(255,214,140,0.34)');
    grade.addColorStop(1, 'rgba(64,44,96,0.20)');
    ctx.save();
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = grade;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(cam.rot || 0);
    ctx.scale(cam.z, cam.z);
    ctx.translate(-cam.cx * W, -cam.cy * H);
    const pose = poseAt(f, t, W, H);
    A.drawKid(ctx, f.hero, pose);
    drawFx(ctx, f, t, W, H, pose);
    A.drawFront(ctx, f.world, f.look, t, W, H);
    ctx.restore();

    const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.34, W / 2, H / 2, H * 0.76);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(18,14,28,0.30)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);

    drawTitle(ctx, f, t, W, H);
    drawWordChip(ctx, f, t, W, H);
    drawSubtitle(ctx, f, t, W, H);
    drawEnd(ctx, f, t, W, H);
    ctx.restore();
  }

  window.HKFilm = { buildFilm, render, poseAt, WORDS };
})();
