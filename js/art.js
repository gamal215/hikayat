/* حكايتي — الرسم: شخصيات أنمي كرتونية وعوالم، كله كود */
(function () {
  const OUT = '#2B2438';
  const TAU = Math.PI * 2;

  const CAST = {
    najm: {
      id: 'najm', name: 'نجم', line: 'بيحب الكتب والمغامرات',
      skin: '#F7CFA8', skinMid: '#EDB98C', skinDark: '#D89A6E',
      hair: '#2A2436', hair2: '#453A5C', hairHi: '#6C5F92',
      shirt: '#4C7DF0', shirtDark: '#3560C8', shirtLight: '#7FA5FF',
      pants: '#2E3A5C', pantsDark: '#222B46', shoes: '#FBF7EE', sole: '#CFC7B8',
      style: 'spiky', accent: '#FFC94D', eye: '#3A2E52'
    },
    nouri: {
      id: 'nouri', name: 'نوري', line: 'بتحب ترسم وتلوّن',
      skin: '#FBDAB8', skinMid: '#F0C296', skinDark: '#DDA476',
      hair: '#6E3B26', hair2: '#8C4E31', hairHi: '#B4703F',
      shirt: '#FFF3DE', shirtDark: '#E7D3AF', shirtLight: '#FFFDF6',
      pants: '#7C5CB0', pantsDark: '#62458F', shoes: '#F0698A', sole: '#D1557A',
      style: 'twin', accent: '#2F9E8F', eye: '#4A2E22'
    },
    salma: {
      id: 'salma', name: 'سلمى', line: 'بتكتب كل حاجة في الكشكول',
      skin: '#F2C79F', skinMid: '#E3B084', skinDark: '#CE9067',
      hair: '#221C24', hair2: '#3A2E3C', hairHi: '#5B4A5E',
      shirt: '#35C2B0', shirtDark: '#249A8C', shirtLight: '#79E0D2',
      pants: '#3E4A6B', pantsDark: '#2E3750', shoes: '#FFC94D', sole: '#DCA82F',
      style: 'bun', accent: '#FF7A59', eye: '#2E2434'
    }
  };

  const LOOKS = {
    day: {
      id: 'day', name: 'نهار دافي',
      sky: ['#7CC9F0', '#CFEBFA', '#FFF3DC'], sun: '#FFD36E', glow: 'rgba(255,224,150,0.55)',
      hill: '#A8D98A', hill2: '#86C47A', ground: '#B9DC6C', groundDark: '#8FBE4E',
      tree: '#4FA05A', treeDark: '#357C46', trunk: '#8B5E3C', trunkDark: '#6E472C',
      wall: '#FBEBD0', wallShade: '#E8CFA8', window: '#BFE9FA',
      shadow: 'rgba(60,50,70,0.16)', star: false, ray: 'rgba(255,245,200,0.28)',
      haze: 'rgba(255,236,190,0.14)'
    },
    sunset: {
      id: 'sunset', name: 'غروب',
      sky: ['#FF9E63', '#FFC48C', '#FFE9CC'], sun: '#FF7A4D', glow: 'rgba(255,150,90,0.5)',
      hill: '#D2A86A', hill2: '#B08655', ground: '#C3C87C', groundDark: '#9BA85F',
      tree: '#6E8F52', treeDark: '#4E6B3D', trunk: '#7A5236', trunkDark: '#5E3E28',
      wall: '#F4D6B4', wallShade: '#D9B189', window: '#FFD9AE',
      shadow: 'rgba(90,50,50,0.22)', star: false, ray: 'rgba(255,190,120,0.34)',
      haze: 'rgba(255,160,100,0.20)'
    },
    night: {
      id: 'night', name: 'ليل مقمر',
      sky: ['#141F3E', '#2B3A64', '#4C5E8E'], sun: '#F7F2D9', glow: 'rgba(240,236,205,0.35)',
      hill: '#2B4450', hill2: '#223641', ground: '#456152', groundDark: '#364E42',
      tree: '#2C4C3B', treeDark: '#1F3729', trunk: '#453222', trunkDark: '#33251A',
      wall: '#4C5680', wallShade: '#3B4468', window: '#FFD98F',
      shadow: 'rgba(8,10,22,0.38)', star: true, ray: 'rgba(150,175,255,0.16)',
      haze: 'rgba(70,95,165,0.22)'
    }
  };

  const WORLDS = {
    garden: { id: 'garden', name: 'حديقة المدرسة' },
    class: { id: 'class', name: 'الفصل' },
    home: { id: 'home', name: 'البيت' }
  };

  function rr(ctx, x, y, w, h, r) {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }
  function chain(ox, oy, a1, a2, l1, l2) {
    const p1 = { x: ox + Math.sin(a1) * l1, y: oy + Math.cos(a1) * l1 };
    const p2 = { x: p1.x + Math.sin(a1 + a2) * l2, y: p1.y + Math.cos(a1 + a2) * l2 };
    return [p1, p2];
  }
  function stroke2(ctx, x1, y1, x2, y2, w, color) {
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }

  /* ================= الشخصية ================= */
  function drawKid(ctx, c, p) {
    const s = p.s == null ? 1 : p.s;
    const lean = (p.lean || 0) * Math.PI / 180;
    const hipY = -156, shY = -296, headY = -368;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(s, s);
    ctx.translate(0, -(p.bob || 0));

    const shR = 88 - (p.bob || 0) * 0.3;
    const shG = ctx.createRadialGradient(0, 6, 6, 0, 6, shR);
    shG.addColorStop(0, 'rgba(40,30,55,0.30)');
    shG.addColorStop(0.55, 'rgba(40,30,55,0.14)');
    shG.addColorStop(1, 'rgba(40,30,55,0)');
    ctx.fillStyle = shG;
    ctx.beginPath(); ctx.ellipse(0, 6, shR, 22, 0, 0, TAU); ctx.fill();

    const geo = (side, a) => {
      const sx = side * 35, sy = shY + 8;
      const [el, wr] = chain(sx, sy, a.a1, a.a2, 48, 44);
      return { sx, sy, el, wr, a };
    };
    const gL = geo(-1, p.armL || { a1: -0.1, a2: 0.15 });
    const gR = geo(1, p.armR || { a1: 0.1, a2: 0.15 });

    const upper = (g) => {
      ctx.lineCap = 'round';
      const sh = { x: g.sx + Math.sin(g.a.a1) * 30, y: g.sy + Math.cos(g.a.a1) * 30 };
      stroke2(ctx, g.sx, g.sy, g.el.x, g.el.y, 34, OUT);
      stroke2(ctx, g.el.x, g.el.y, g.wr.x, g.wr.y, 29, OUT);
      ctx.fillStyle = OUT;
      ctx.beginPath(); ctx.arc(g.el.x, g.el.y, 17, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(g.wr.x, g.wr.y, 15, 0, TAU); ctx.fill();
      stroke2(ctx, sh.x, sh.y, g.el.x, g.el.y, 24, c.skin);
      ctx.fillStyle = c.skin;
      ctx.beginPath(); ctx.arc(g.el.x, g.el.y, 12, 0, TAU); ctx.fill();
      stroke2(ctx, g.el.x, g.el.y, g.wr.x, g.wr.y, 23, c.skin);
      ctx.beginPath(); ctx.arc(g.wr.x, g.wr.y, 11.5, 0, TAU); ctx.fill();
      stroke2(ctx, g.sx, g.sy, sh.x, sh.y, 30, c.shirt);
      ctx.fillStyle = c.shirt;
      ctx.beginPath(); ctx.arc(g.sx, g.sy, 16, 0, TAU); ctx.fill();
      ctx.save();
      ctx.translate(sh.x, sh.y);
      ctx.rotate(g.a.a1);
      ctx.fillStyle = c.shirtDark;
      rr(ctx, -15, -5, 30, 10, 5); ctx.fill();
      ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.35;
      stroke2(ctx, g.sx + 7, g.sy, sh.x + 6, sh.y, 10, c.shirtDark);
      ctx.restore();
      // خط الكتف (دلتويد) عشان الدراع تبان طالعة من الكتف
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = c.shirtDark;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(g.sx, g.sy, 15, -0.35 * Math.PI, 0.25 * Math.PI);
      ctx.stroke();
      ctx.restore();
      hand(ctx, g.wr.x, g.wr.y, g.a.a1 + g.a.a2, 13.5, c);
    };
    const fore = () => {};

    const legDraw = (side, leg) => {
      const hx = side * 18;
      const [kn, an] = chain(hx, hipY, leg.a1, leg.a2, 72, 68);
      ctx.lineCap = 'round';
      stroke2(ctx, hx, hipY, kn.x, kn.y, 37, OUT);
      stroke2(ctx, kn.x, kn.y, an.x, an.y, 31, OUT);
      ctx.fillStyle = OUT;
      ctx.beginPath(); ctx.arc(kn.x, kn.y, 15.5, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(an.x, an.y, 15, 0, TAU); ctx.fill();
      const k2 = 0.56;
      const sh0 = { x: hx + (kn.x - hx) * k2, y: hipY + (kn.y - hipY) * k2 };
      stroke2(ctx, sh0.x, sh0.y, kn.x, kn.y, 26, c.skin);
      ctx.fillStyle = c.skin;
      ctx.beginPath(); ctx.arc(kn.x, kn.y, 13, 0, TAU); ctx.fill();
      stroke2(ctx, kn.x, kn.y, an.x, an.y, 26, c.skin);
      ctx.beginPath(); ctx.arc(an.x, an.y, 13, 0, TAU); ctx.fill();
      stroke2(ctx, hx, hipY, sh0.x, sh0.y, 33, c.pants);
      ctx.fillStyle = c.pants;
      ctx.beginPath(); ctx.arc(hx, hipY, 16.5, 0, TAU); ctx.fill();
      ctx.save(); ctx.globalAlpha = 0.5;
      stroke2(ctx, hx + 8, hipY, sh0.x + 7, sh0.y, 10, c.pantsDark);
      ctx.restore();
      ctx.save();
      ctx.translate(an.x, an.y + 6);
      ctx.rotate((leg.a1 + leg.a2) * 0.45);
      ctx.fillStyle = c.shoes;
      rr(ctx, -19, -11, 42, 21, 10); ctx.fill();
      ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = c.sole;
      rr(ctx, -19, 4, 42, 7, 4); ctx.fill();
      ctx.restore();
    };

    upper(gL); upper(gR);
    legDraw(-1, p.legL || { a1: 0.03, a2: 0.04 });
    legDraw(1, p.legR || { a1: -0.03, a2: 0.04 });

    // شورت واحد متصل بين الرجلين
    ctx.fillStyle = c.pants;
    rr(ctx, -22, hipY - 16, 44, 42, 13); ctx.fill();
    ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = c.pantsDark;
    rr(ctx, 4, hipY - 16, 18, 42, 11); ctx.fill(); ctx.restore();

    // الرقبة
    ctx.fillStyle = c.skinMid;
    rr(ctx, -12, -336, 24, 58, 11); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = c.skinDark;
    ctx.beginPath(); ctx.ellipse(0, -318, 13, 10, 0, 0, TAU); ctx.fill(); ctx.restore();

    ctx.save();
    ctx.translate(0, hipY);
    ctx.rotate(lean);
    const sq = p.squash || 0;
    ctx.scale(1 + sq * 0.05, 1 - sq * 0.05);
    const torso = () => {
      ctx.beginPath();
      ctx.moveTo(-25, -16);
      ctx.quadraticCurveTo(-31, -58, -32, -104);
      ctx.quadraticCurveTo(-33, -128, -28, -138);
      ctx.quadraticCurveTo(0, -148, 28, -138);
      ctx.quadraticCurveTo(33, -128, 32, -104);
      ctx.quadraticCurveTo(31, -58, 25, -16);
      ctx.quadraticCurveTo(0, -6, -25, -16);
      ctx.closePath();
    };
    torso();
    ctx.fillStyle = c.shirt; ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = c.shirtDark; ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(10, -150); ctx.lineTo(50, -150); ctx.lineTo(50, 20); ctx.lineTo(18, 20);
    ctx.quadraticCurveTo(24, -60, 10, -150); ctx.fill();
    ctx.globalAlpha = 0.28; ctx.fillStyle = c.shirtLight;
    ctx.beginPath(); ctx.ellipse(-19, -96, 8, 28, -0.15, 0, TAU); ctx.fill();
    ctx.restore();
    torso();
    ctx.save();
    ctx.beginPath();
    ctx.rect(-80, -112, 160, 140);
    ctx.clip();
    ctx.strokeStyle = OUT; ctx.lineWidth = 3.2;
    torso(); ctx.stroke();
    ctx.restore();
    // ياقة
    ctx.fillStyle = c.shirtDark;
    ctx.beginPath();
    ctx.moveTo(-15, -136); ctx.quadraticCurveTo(0, -120, 15, -136);
    ctx.quadraticCurveTo(0, -130, -15, -136); ctx.fill();
    // خياطة تحت
    ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-22, -6); ctx.quadraticCurveTo(0, 4, 22, -6); ctx.stroke();
    // كسرات القماش
    ctx.strokeStyle = 'rgba(0,0,0,0.06)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-22, -112); ctx.quadraticCurveTo(-15, -92, -20, -68); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, -106); ctx.quadraticCurveTo(25, -88, 20, -64); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,244,214,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-33, -112); ctx.quadraticCurveTo(-37, -70, -28, -22); ctx.stroke();
    // جيب صغير
    ctx.strokeStyle = c.shirtDark; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-14, -78); ctx.lineTo(-14, -58); ctx.lineTo(6, -58); ctx.lineTo(6, -78);
    ctx.stroke();
    ctx.restore();

    fore(gL); fore(gR);

    const headTilt = (p.headTilt || 0) * Math.PI / 180;
    const turn = p.headTurn || 0;
    ctx.save();
    ctx.translate(0, shY - 4);
    ctx.rotate(lean * 0.45);
    ctx.translate(0, headY - shY + 4);
    ctx.rotate(headTilt);

    const hx = turn * 7;

    ctx.fillStyle = c.hair2;
    ctx.beginPath(); ctx.ellipse(hx, -4, 56, 58, 0, 0, TAU); ctx.fill();

    ctx.fillStyle = c.skin;
    ctx.beginPath(); ctx.ellipse(hx - 48, 10, 7, 10.5, -0.1, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(hx + 48, 10, 7, 10.5, 0.1, 0, TAU); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 2.6; ctx.stroke();

    ctx.fillStyle = c.skin;
    ctx.beginPath(); ctx.ellipse(hx, 2, 50, 53, 0, 0, TAU); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.ellipse(hx, 2, 50, 53, 0, 0, TAU); ctx.clip();
    ctx.globalAlpha = 0.40; ctx.fillStyle = c.skinMid;
    ctx.beginPath();
    ctx.moveTo(hx + 20, -60); ctx.lineTo(hx + 70, -60); ctx.lineTo(hx + 70, 70); ctx.lineTo(hx + 28, 70);
    ctx.quadraticCurveTo(hx + 16, 0, hx + 20, -60); ctx.fill();
    ctx.globalAlpha = 0.45; ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(hx - 38, 8, 7, 26, 0.15, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = OUT; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.ellipse(hx, 2, 50, 53, 0, 0, TAU); ctx.stroke();

    drawHair(ctx, c, hx);

    const face = p.face || 'neutral';
    let eyeMod = 1, browLift = 0, happy = 0, wow = 0;
    if (face === 'wow') { eyeMod = 1.16; browLift = 1; wow = 1; }
    else if (face === 'happy') { eyeMod = 0.8; happy = 1; }
    else if (face === 'think') { eyeMod = 0.9; browLift = 0.35; }
    const eo = (p.eyeOpen == null ? 1 : p.eyeOpen) * eyeMod;
    const bl = p.blink || 0;
    const ex = (p.eyeX || 0) * 6, ey = (p.eyeY || 0) * 5;
    const eye = (sx) => {
      ctx.save();
      ctx.translate(hx + sx, 12 + ey);
      if (happy) {
        ctx.strokeStyle = '#1F1826'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-14, 5); ctx.quadraticCurveTo(0, -13, 14, 5);
        ctx.stroke();
        ctx.restore();
        return;
      }
      const open = Math.max(0.06, eo * (1 - bl));
      ctx.beginPath();
      ctx.moveTo(-16, 3);
      ctx.quadraticCurveTo(-13, -21 * open, 0, -21 * open);
      ctx.quadraticCurveTo(13, -21 * open, 16, 3);
      ctx.quadraticCurveTo(9, 17 * open, 0, 17 * open);
      ctx.quadraticCurveTo(-9, 17 * open, -16, 3);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.save(); ctx.clip();
      const ig = ctx.createLinearGradient(0, -18, 0, 16);
      ig.addColorStop(0, '#1B1424');
      ig.addColorStop(0.55, c.eye);
      ig.addColorStop(1, '#8A76B4');
      ctx.fillStyle = ig;
      ctx.beginPath(); ctx.ellipse(ex * 0.7, 1, 12, 15.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(20,14,28,0.7)';
      ctx.beginPath(); ctx.ellipse(ex * 0.7, 0, 6, 8.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(ex * 0.7 - 4.2, -6, 4.4, 5.2, -0.3, 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.arc(ex * 0.7 + 4.6, 8, 2.2, 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.45; ctx.fillStyle = '#D6EAFF';
      ctx.beginPath(); ctx.ellipse(ex * 0.7, 11, 5.5, 3.6, 0, 0, TAU); ctx.fill();
      ctx.restore();
      if (bl < 0.55) {
        ctx.strokeStyle = '#1F1826'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-17, 1);
        ctx.quadraticCurveTo(-12, -22 * open, 1, -21 * open);
        ctx.quadraticCurveTo(13, -20 * open, 17, 0);
        ctx.stroke();
        ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(-17, 1); ctx.lineTo(-22, -4); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(40,30,50,0.5)'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-8, 15 * open); ctx.quadraticCurveTo(0, 18 * open, 8, 15 * open);
      ctx.stroke();
      ctx.restore();
    };
    eye(-24); eye(24);

    const br = (p.brow || 0) + browLift * 0.8;
    ctx.strokeStyle = c.hair; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 35, -34 + ey - br * 6);
    ctx.quadraticCurveTo(hx - 26, -43 + ey - br * 9, hx - 13, -37 + ey - br * 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 13, -37 + ey - br * 6);
    ctx.quadraticCurveTo(hx + 26, -43 + ey - br * 9, hx + 35, -34 + ey - br * 6);
    ctx.stroke();

    ctx.strokeStyle = c.skinDark; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 1, 24); ctx.quadraticCurveTo(hx + 4, 28, hx - 1, 29);
    ctx.stroke();

    ctx.fillStyle = 'rgba(246,140,140,0.28)';
    ctx.beginPath(); ctx.ellipse(hx - 33, 28, 11, 6.5, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(hx + 33, 28, 11, 6.5, 0, 0, TAU); ctx.fill();

    const m = p.mouth || 0;
    ctx.save();
    ctx.translate(hx, 41);
    if (happy && m < 0.5) {
      ctx.fillStyle = '#8E3B4A';
      ctx.strokeStyle = '#5E2430'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-13, -4); ctx.quadraticCurveTo(0, 14, 13, -4);
      ctx.quadraticCurveTo(0, 2, -13, -4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FF8FA0';
      ctx.beginPath(); ctx.ellipse(0, 5, 6, 3, 0, 0, TAU); ctx.fill();
    } else if (wow && m < 0.4) {
      ctx.fillStyle = '#8E3B4A';
      ctx.strokeStyle = '#5E2430'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(0, 2, 6, 7.5, 0, 0, TAU); ctx.fill(); ctx.stroke();
    } else if (face === 'think' && m < 0.4) {
      ctx.strokeStyle = '#8A3B49'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-7, 1); ctx.lineTo(7, -1); ctx.stroke();
    } else if (m < 0.08) {
      ctx.strokeStyle = '#8A3B49'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-11, -2); ctx.quadraticCurveTo(0, 8, 11, -2); ctx.stroke();
    } else {
      const h = 5 + m * 12;
      ctx.fillStyle = '#8E3B4A';
      ctx.beginPath(); ctx.ellipse(0, 2, 9.5, h * 0.5, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#5E2430'; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = '#FF8FA0';
      ctx.beginPath(); ctx.ellipse(0, 2 + h * 0.24, 6, h * 0.2, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.6;
    ctx.strokeStyle = '#FFF4D6';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(hx, 2, 50, 53, 0, Math.PI * 0.66, Math.PI * 1.12);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    ctx.restore();
  }

  /* ---------- الشعر ---------- */
  function lock(ctx, x, y, tx, ty, w) {
    ctx.beginPath();
    ctx.moveTo(x - w, y + 6);
    ctx.quadraticCurveTo(x - w * 0.4, y - 16, x + w * 0.2, y - 6);
    ctx.quadraticCurveTo(x + w * 0.8, y + 2, tx, ty);
    ctx.closePath();
    ctx.fill();
  }

  function drawHair(ctx, c, hx) {
    ctx.save();
    ctx.translate(hx, 0);

    const cy = -8;
    const pts = [];
    for (let i = 0; i <= 9; i++) {
      const a = Math.PI * (1.03 - i * 0.115);
      const r = i % 2 === 0 ? 52 : 69;
      pts.push([Math.cos(a) * r, cy - Math.sin(a) * r * 1.02]);
    }
    ctx.fillStyle = c.hair;
    ctx.beginPath();
    ctx.moveTo(-56, 8);
    ctx.lineTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(57, 4);
    ctx.quadraticCurveTo(52, -30, 22, -38);
    ctx.quadraticCurveTo(-4, -44, -24, -30);
    ctx.quadraticCurveTo(-46, -16, -56, 8);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-24, -30);
    ctx.quadraticCurveTo(-6, -46, 22, -38);
    ctx.quadraticCurveTo(6, -30, 2, -18);
    ctx.quadraticCurveTo(-4, -30, -24, -30);
    ctx.closePath();
    ctx.fill();

    if (c.style === 'twin') {
      ctx.fillStyle = c.hair;
      ctx.beginPath(); ctx.ellipse(-60, -10, 15, 26, 0.35, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(60, -10, 15, 26, -0.35, 0, TAU); ctx.fill();
      ctx.fillStyle = c.accent;
      ctx.beginPath(); ctx.ellipse(-48, -28, 8, 6, 0.4, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(48, -28, 8, 6, -0.4, 0, TAU); ctx.fill();
    } else if (c.style === 'bun') {
      ctx.beginPath(); ctx.arc(0, -62, 17, 0, TAU); ctx.fill();
      ctx.fillStyle = c.accent;
      ctx.beginPath(); ctx.arc(0, -62, 7, 0, TAU); ctx.fill();
    }

    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = c.hair2; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-34, -58); ctx.quadraticCurveTo(-26, -44, -18, -38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, -64); ctx.quadraticCurveTo(-2, -50, 4, -44); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26, -56); ctx.quadraticCurveTo(34, -44, 40, -34); ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.4;
    ctx.strokeStyle = c.hairHi; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-28, -44);
    ctx.quadraticCurveTo(-2, -56, 26, -42);
    ctx.stroke();
    ctx.restore();

    ctx.globalAlpha = 0.13;
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(-48, -18);
    ctx.quadraticCurveTo(0, -50, 50, -14);
    ctx.quadraticCurveTo(0, -32, -48, -18);
    ctx.fill();
    ctx.restore();
  }

  function hand(ctx, x, y, ang, r, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.fillStyle = c.skin;
    ctx.strokeStyle = OUT;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.92, r * 0.78, 0, 0, TAU); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const fx = -r * 0.54 + i * r * 0.36;
      rr(ctx, fx - 2.6, r * 0.46, 5.2, r * 0.66, 2.6); ctx.fill(); ctx.stroke();
    }
    rr(ctx, -r * 1.2, -r * 0.2, r * 0.5, r * 0.72, 2.6); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  /* ================= العوالم ================= */
  function drawWorld(ctx, world, look, t, W, H) {
    const L = LOOKS[look] || LOOKS.day;
    const x0 = -420, x1 = W + 420, y0 = -420, y1 = H + 420;
    const g = ctx.createLinearGradient(0, y0, 0, H * 0.8);
    g.addColorStop(0, L.sky[0]); g.addColorStop(0.55, L.sky[1]); g.addColorStop(1, L.sky[2]);
    ctx.fillStyle = g;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);

    if (L.star) stars(ctx, t, W, H);
    const sx = W * 0.78, sy = H * 0.15;
    const gg = ctx.createRadialGradient(sx, sy, 12, sx, sy, 220);
    gg.addColorStop(0, L.glow); gg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(sx, sy, 220, 0, TAU); ctx.fill();
    ctx.fillStyle = L.sun;
    ctx.beginPath(); ctx.arc(sx, sy, 58, 0, TAU); ctx.fill();
    if (look === 'night') {
      ctx.fillStyle = L.sky[0];
      ctx.beginPath(); ctx.arc(sx + 24, sy - 15, 50, 0, TAU); ctx.fill();
    }
    if (world === 'garden') garden(ctx, L, t, W, H);
    else if (world === 'class') classroom(ctx, L, t, W, H);
    else home(ctx, L, t, W, H);

    // أشعة ضوء
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = L.ray;
    ctx.beginPath();
    ctx.moveTo(sx - 60, sy); ctx.lineTo(sx + 300, H);
    ctx.lineTo(sx + 120, H); ctx.lineTo(sx - 190, sy);
    ctx.closePath(); ctx.fill();
    ctx.restore();

    ctx.fillStyle = L.haze;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }

  function stars(ctx, t, W, H) {
    for (let i = 0; i < 54; i++) {
      const px = (i * 137.5) % W;
      const py = (i * 91.7) % (H * 0.55);
      ctx.globalAlpha = (0.35 + 0.65 * Math.abs(Math.sin(t * 1.3 + i))) * 0.9;
      ctx.fillStyle = '#FFF6D8';
      ctx.beginPath(); ctx.arc(px, py, i % 6 === 0 ? 2.4 : 1.5, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function cloud(ctx, x, y, s, alpha, color, shade) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = shade || color;
    ctx.beginPath();
    ctx.arc(-38, 10, 26, 0, TAU); ctx.arc(-4, -2, 34, 0, TAU);
    ctx.arc(34, 8, 26, 0, TAU); ctx.arc(2, 20, 24, 0, TAU);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(-40, 4, 24, 0, TAU); ctx.arc(-6, -8, 32, 0, TAU);
    ctx.arc(32, 2, 24, 0, TAU); ctx.arc(0, 12, 22, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function garden(ctx, L, t, W, H) {
    const hz = H * 0.56;
    const cc = L.star ? 'rgba(190,205,245,0.30)' : 'rgba(255,255,255,0.95)';
    const cs = L.star ? 'rgba(150,170,220,0.28)' : 'rgba(206,228,244,0.9)';
    for (let i = 0; i < 3; i++) {
      const cx = ((t * (9 + i * 5) + i * 330) % (W + 460)) - 230;
      cloud(ctx, cx, 120 + i * 86, 1 - i * 0.16, L.star ? 0.5 : 0.9, cc, cs);
    }
    // تلال بعيدة
    ctx.fillStyle = L.hill2;
    ctx.beginPath();
    ctx.moveTo(-420, hz + 40);
    ctx.quadraticCurveTo(W * 0.18, hz - 110, W * 0.52, hz + 6);
    ctx.quadraticCurveTo(W * 0.82, hz + 90, W + 420, hz - 40);
    ctx.lineTo(W + 420, hz + 220); ctx.lineTo(-420, hz + 220); ctx.closePath(); ctx.fill();
    ctx.fillStyle = L.hill;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.moveTo(-420, hz + 80);
    ctx.quadraticCurveTo(W * 0.3, hz - 30, W + 420, hz + 70);
    ctx.lineTo(W + 420, hz + 240); ctx.lineTo(-420, hz + 240); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = L.hill2;
    rr(ctx, W * 0.06, hz - 118, W * 0.34, 110, 6); ctx.fill();
    rr(ctx, W * 0.62, hz - 96, W * 0.30, 92, 6); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 6; i++) { rr(ctx, W * 0.09 + i * 40, hz - 96, 18, 26, 3); ctx.fill(); }
    for (let i = 0; i < 5; i++) { rr(ctx, W * 0.65 + i * 40, hz - 76, 16, 22, 3); ctx.fill(); }
    ctx.restore();

    const wy = hz - 46, wH = 196;
    ctx.fillStyle = L.wall;
    ctx.fillRect(-80, wy, W + 160, wH);
    ctx.fillStyle = L.wallShade;
    ctx.fillRect(-80, wy + wH - 34, W + 160, 34);
    // سقف
    ctx.fillStyle = L.treeDark;
    ctx.fillRect(-80, wy - 22, W + 160, 24);
    // شبابيك
    for (let i = 0; i < 4; i++) {
      const wx = 34 + i * 172;
      ctx.fillStyle = L.window;
      rr(ctx, wx, wy + 38, 88, 78, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(70,58,80,0.4)'; ctx.lineWidth = 4.5; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx + 44, wy + 38); ctx.lineTo(wx + 44, wy + 116); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx, wy + 77); ctx.lineTo(wx + 88, wy + 77); ctx.stroke();
      // انعكاس
      ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(wx + 6, wy + 116); ctx.lineTo(wx + 34, wy + 38);
      ctx.lineTo(wx + 50, wy + 38); ctx.lineTo(wx + 22, wy + 116);
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    // باب
    ctx.fillStyle = L.trunk;
    rr(ctx, W * 0.5 - 48, wy + wH - 108, 96, 108, 8); ctx.fill();
    ctx.fillStyle = L.trunkDark;
    rr(ctx, W * 0.5 - 38, wy + wH - 98, 76, 98, 6); ctx.fill();
    ctx.fillStyle = L.sun;
    ctx.beginPath(); ctx.arc(W * 0.5 + 26, wy + wH - 50, 4.5, 0, TAU); ctx.fill();

    // أرضية
    const gy = hz + wH - 30;
    const g2 = ctx.createLinearGradient(0, gy, 0, H + 340);
    g2.addColorStop(0, L.ground); g2.addColorStop(1, L.groundDark);
    ctx.fillStyle = g2;
    ctx.fillRect(-420, gy, W + 840, H + 700);
    const bs = ctx.createLinearGradient(0, gy - 8, 0, gy + 70);
    bs.addColorStop(0, 'rgba(50,60,35,0.28)');
    bs.addColorStop(1, 'rgba(50,60,35,0)');
    ctx.fillStyle = bs;
    ctx.fillRect(-420, gy - 8, W + 840, 80);
    const lg = ctx.createRadialGradient(W * 0.6, gy + 150, 20, W * 0.6, gy + 150, W * 1.0);
    lg.addColorStop(0, 'rgba(255,244,180,0.50)');
    lg.addColorStop(0.6, 'rgba(255,240,170,0.16)');
    lg.addColorStop(1, 'rgba(255,240,170,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(-420, gy, W + 840, H + 400);
    // ممر ترابي بحجارة
    ctx.fillStyle = L.star ? 'rgba(200,205,225,0.10)' : 'rgba(226,203,160,0.55)';
    ctx.beginPath();
    ctx.moveTo(W * 0.36, gy);
    ctx.quadraticCurveTo(W * 0.30, H * 0.90, W * 0.12, H + 40);
    ctx.lineTo(W * 0.86, H + 40);
    ctx.quadraticCurveTo(W * 0.66, H * 0.90, W * 0.58, gy);
    ctx.closePath(); ctx.fill();
    for (let i = 0; i < 9; i++) {
      const k = i / 8;
      const sx2 = W * (0.47 - k * 0.14) + Math.sin(i * 2.1) * 26;
      const sy2 = gy + 30 + k * (H * 0.36);
      const r = 16 + k * 14;
      ctx.fillStyle = L.star ? '#6E7796' : '#EFE6D2';
      ctx.beginPath(); ctx.ellipse(sx2, sy2, r, r * 0.62, Math.sin(i) * 0.3, 0, TAU); ctx.fill();
      ctx.save(); ctx.globalAlpha = 0.5;
      ctx.fillStyle = L.star ? '#8A93AE' : '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(sx2 - r * 0.2, sy2 - r * 0.22, r * 0.6, r * 0.3, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // سور خلفي
    ctx.fillStyle = L.wallShade;
    for (let i = 0; i < 26; i++) {
      const fx = -30 + i * 34;
      rr(ctx, fx, gy - 46, 20, 50, 6); ctx.fill();
    }
    ctx.fillRect(-40, gy - 58, W + 80, 12);

    // شجر
    tree(ctx, L, 84, gy + 24, 1.18, t, 0);
    tree(ctx, L, W - 66, gy + 8, 1.05, t, 1.7);
    tree(ctx, L, W * 0.30, gy + 2, 0.72, t, 3.1);

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#2E4A22';
    ctx.beginPath(); ctx.ellipse(84, gy + 30, 120, 26, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(W - 66, gy + 16, 105, 22, 0, 0, TAU); ctx.fill();
    ctx.restore();
    // شجيرات
    for (let i = 0; i < 8; i++) {
      const bx = 6 + i * 98;
      const sway = Math.sin(t * 1.1 + i) * 1.6;
      ctx.fillStyle = L.treeDark;
      ctx.beginPath(); ctx.ellipse(bx + sway, gy + 30, 52, 30, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = L.tree;
      ctx.beginPath(); ctx.ellipse(bx + sway - 4, gy + 22, 44, 24, 0, 0, TAU); ctx.fill();
    }

    // زهور وعشب
    const petals = ['#FF8FA3', '#FFD36E', '#FF9F68', '#C79BFF', '#FFFFFF'];
    for (let i = 0; i < 22; i++) {
      const fx = ((i * 97) % (W - 30)) + 15;
      const fy = gy + 66 + ((i * 53) % 230);
      const sway = Math.sin(t * 1.6 + i) * 3;
      ctx.strokeStyle = L.groundDark; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(fx, fy + 18); ctx.lineTo(fx + sway, fy); ctx.stroke();
      ctx.fillStyle = petals[i % petals.length];
      for (let k = 0; k < 5; k++) {
        const a = k * TAU / 5 + i;
        ctx.beginPath();
        ctx.arc(fx + sway + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = '#FFE9A8';
      ctx.beginPath(); ctx.arc(fx + sway, fy, 3.2, 0, TAU); ctx.fill();
    }
    // أوراق طايرة
    for (let i = 0; i < 8; i++) {
      const lx = ((t * (14 + i * 3) + i * 180) % (W + 240)) - 120;
      const ly = 120 + ((i * 97) % (H * 0.45)) + Math.sin(t * 1.4 + i) * 22;
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.translate(lx, ly);
      ctx.rotate(t * 1.6 + i);
      ctx.fillStyle = i % 2 ? L.tree : L.treeDark;
      ctx.beginPath(); ctx.ellipse(0, 0, 9, 4.5, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    // عصافير
    if (!L.star) {
      for (let i = 0; i < 3; i++) {
        const bx = ((t * 24 + i * 220) % (W + 320)) - 160;
        const by = 176 + i * 42 + Math.sin(t * 2 + i) * 8;
        ctx.strokeStyle = 'rgba(60,60,80,0.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        const flap = Math.sin(t * 9 + i) * 5;
        ctx.beginPath();
        ctx.moveTo(bx - 11, by + flap); ctx.quadraticCurveTo(bx, by - 5, bx + 11, by + flap);
        ctx.stroke();
      }
    }
  }

  function tree(ctx, L, x, y, s, t, ph) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    const sway = Math.sin(t * 0.9 + ph) * 3;
    ctx.fillStyle = 'rgba(40,60,30,0.18)';
    ctx.beginPath(); ctx.ellipse(6, 6, 120, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = L.trunkDark;
    rr(ctx, -15, -130, 30, 142, 9); ctx.fill();
    ctx.fillStyle = L.trunk;
    rr(ctx, -15, -130, 17, 142, 9); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,25,0.25)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-4, -40); ctx.lineTo(-2, -96); ctx.stroke();
    const clumps = [
      [-40, -150, 54], [36, -158, 50], [0, -196, 60], [-16, -140, 44], [26, -132, 40]
    ];
    clumps.forEach((c) => {
      ctx.fillStyle = L.treeDark;
      ctx.beginPath(); ctx.arc(c[0] + sway, c[1] + 6, c[2], 0, TAU); ctx.fill();
    });
    clumps.forEach((c) => {
      ctx.fillStyle = L.tree;
      ctx.beginPath(); ctx.arc(c[0] + sway - 4, c[1], c[2] - 4, 0, TAU); ctx.fill();
    });
    clumps.forEach((c) => {
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(c[0] + sway - c[2] * 0.32, c[1] - c[2] * 0.34, c[2] * 0.42, 0, TAU); ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  function classroom(ctx, L, t, W, H) {
    const wall = ctx.createLinearGradient(0, -100, 0, H * 0.7);
    wall.addColorStop(0, L.wall); wall.addColorStop(1, L.wallShade);
    ctx.fillStyle = wall;
    ctx.fillRect(-420, -420, W + 840, H + 840);

    const fy = H * 0.68;
    const fg = ctx.createLinearGradient(0, fy, 0, H + 300);
    fg.addColorStop(0, L.star ? '#5B4A3E' : '#D8AC77');
    fg.addColorStop(1, L.star ? '#3E322A' : '#B98450');
    ctx.fillStyle = fg;
    ctx.fillRect(-420, fy, W + 840, H + 420);
    ctx.strokeStyle = 'rgba(90,64,44,0.22)'; ctx.lineWidth = 4;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.moveTo(-420, fy + 44 + i * 58); ctx.lineTo(W + 420, fy + 44 + i * 58); ctx.stroke();
    }

    // السبورة
    const bx = W * 0.13, by = 92, bw = W * 0.74, bh = 240;
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    rr(ctx, bx - 10, by - 6, bw + 20, bh + 24, 12); ctx.fill();
    ctx.fillStyle = '#8B5E3C';
    rr(ctx, bx - 12, by - 14, bw + 24, bh + 26, 12); ctx.fill();
    const bg = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    bg.addColorStop(0, L.star ? '#1F4438' : '#2F6B4F');
    bg.addColorStop(1, L.star ? '#17332A' : '#245741');
    ctx.fillStyle = bg;
    rr(ctx, bx, by, bw, bh, 8); ctx.fill();
    ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(bx + bw * 0.3, by + 70, bw * 0.28, 60, -0.2, 0, TAU); ctx.fill();
    ctx.restore();
    // كتابة طباشير
    ctx.strokeStyle = 'rgba(255,255,255,0.66)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const ly = by + 62 + i * 52;
      ctx.beginPath();
      ctx.moveTo(bx + 44, ly);
      ctx.bezierCurveTo(bx + 130, ly - 10, bx + 220, ly + 10, bx + bw - 70 - i * 26, ly);
      ctx.stroke();
    }
    // طبق الطباشير
    ctx.fillStyle = '#A8703C';
    rr(ctx, bx + bw - 96, by + bh + 4, 80, 14, 6); ctx.fill();

    // شباك
    const wx = W * 0.79, wy = 372, ww = W * 0.18, wh = 196;
    ctx.fillStyle = L.window;
    rr(ctx, wx, wy, ww, wh, 8); ctx.fill();
    ctx.strokeStyle = L.wallShade; ctx.lineWidth = 11; ctx.stroke();
    ctx.strokeStyle = L.wallShade; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    // ستارة
    ctx.fillStyle = L.accent || '#F2C14E';
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.moveTo(wx - 14, wy - 24);
    ctx.quadraticCurveTo(wx + 24, wy + 80, wx - 2, wy + wh + 14);
    ctx.lineTo(wx - 40, wy + wh + 14);
    ctx.quadraticCurveTo(wx - 20, wy + 80, wx - 38, wy - 24);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    // بوستر
    ctx.fillStyle = '#FFF6DE';
    rr(ctx, W * 0.03, 388, 116, 96, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(90,70,60,0.35)'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.fillStyle = '#FF8FA3';
    ctx.beginPath(); ctx.arc(W * 0.03 + 58, 424, 18, 0, TAU); ctx.fill();
    ctx.fillStyle = '#4C7DF0';
    rr(ctx, W * 0.03 + 26, 448, 64, 10, 4); ctx.fill();

    // مكتب المعلم
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.885, 210, 30, 0, 0, TAU); ctx.fill();
    desk(ctx, L, -46, H * 0.80, 1.15);
    desk(ctx, L, W - 208, H * 0.945, 1.45);
  }

  function desk(ctx, L, x, y, s) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#B57A42';
    rr(ctx, 0, 0, 196, 20, 6); ctx.fill();
    ctx.fillStyle = '#D89A5C';
    rr(ctx, 0, 0, 196, 12, 6); ctx.fill();
    ctx.fillStyle = '#8E5C31';
    rr(ctx, 12, 20, 16, 96, 4); ctx.fill();
    rr(ctx, 168, 20, 16, 96, 4); ctx.fill();
    ctx.fillStyle = '#4C7DF0';
    rr(ctx, 34, -18, 62, 18, 4); ctx.fill();
    ctx.fillStyle = '#FFF6DE';
    rr(ctx, 38, -15, 54, 12, 3); ctx.fill();
    ctx.fillStyle = '#FFC94D';
    rr(ctx, 104, -13, 48, 13, 4); ctx.fill();
    ctx.restore();
  }

  function home(ctx, L, t, W, H) {
    const wall = ctx.createLinearGradient(0, -80, 0, H * 0.7);
    wall.addColorStop(0, L.wall); wall.addColorStop(1, L.wallShade);
    ctx.fillStyle = wall;
    ctx.fillRect(-420, -420, W + 840, H + 840);
    ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 34; i++) {
      const px = (i * 83) % W, py = (i * 61) % (H * 0.62);
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, TAU); ctx.fill();
    }
    ctx.restore();

    const fy = H * 0.66;
    const fg = ctx.createLinearGradient(0, fy, 0, H + 240);
    fg.addColorStop(0, L.star ? '#6B5540' : '#DFAF79');
    fg.addColorStop(1, L.star ? '#453528' : '#B9834F');
    ctx.fillStyle = fg;
    ctx.fillRect(-420, fy, W + 840, H + 400);
    ctx.strokeStyle = 'rgba(90,60,40,0.20)'; ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath(); ctx.moveTo(-420, fy + 36 + i * 62); ctx.lineTo(W + 420, fy + 36 + i * 62); ctx.stroke();
    }

    // شباك
    const wx = W * 0.06, wy = 120, ww = 208, wh = 224;
    ctx.fillStyle = L.window;
    rr(ctx, wx, wy, ww, wh, 8); ctx.fill();
    ctx.strokeStyle = '#FFF6E4'; ctx.lineWidth = 13; ctx.stroke();
    ctx.strokeStyle = '#FFF6E4'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    ctx.fillStyle = L.accent || '#F2C14E';
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(wx - 16, wy - 28); ctx.quadraticCurveTo(wx + 22, wy + 80, wx - 2, wy + wh + 18);
    ctx.lineTo(wx - 48, wy + wh + 18); ctx.quadraticCurveTo(wx - 24, wy + 80, wx - 44, wy - 28);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(wx + ww + 16, wy - 28); ctx.quadraticCurveTo(wx + ww - 22, wy + 80, wx + ww + 2, wy + wh + 18);
    ctx.lineTo(wx + ww + 48, wy + wh + 18); ctx.quadraticCurveTo(wx + ww + 24, wy + 80, wx + ww + 44, wy - 28);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    // رف كتب
    ctx.fillStyle = '#A8703C';
    rr(ctx, W * 0.55, 316, 290, 14, 5); ctx.fill();
    const bookC = ['#EF6F8B', '#4C7DF0', '#FFC94D', '#35C2B0', '#C79BFF'];
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = bookC[i % bookC.length];
      rr(ctx, W * 0.55 + 12 + i * 30, 316 - 66 + (i % 3) * 5, 21, 66 - (i % 3) * 5, 3); ctx.fill();
    }
    // برواز
    ctx.fillStyle = '#FFF6E4';
    rr(ctx, W * 0.36, 148, 96, 116, 6); ctx.fill();
    ctx.fillStyle = L.star ? '#41528A' : '#9AD3E8';
    rr(ctx, W * 0.36 + 8, 156, 80, 100, 4); ctx.fill();
    ctx.fillStyle = '#FFD36E';
    ctx.beginPath(); ctx.arc(W * 0.36 + 48, 196, 14, 0, TAU); ctx.fill();

    // كنبة
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath(); ctx.ellipse(W * 0.66, H * 0.735, 190, 26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = L.star ? '#5E74AE' : '#7FB4D8';
    rr(ctx, W * 0.42, H * 0.60, W * 0.54, 120, 24); ctx.fill();
    ctx.fillStyle = L.star ? '#4C5F94' : '#6BA3CB';
    rr(ctx, W * 0.42, H * 0.60, W * 0.54, 44, 20); ctx.fill();
    rr(ctx, W * 0.40, H * 0.645, 42, 110, 18); ctx.fill();
    rr(ctx, W * 0.945, H * 0.645, 42, 110, 18); ctx.fill();
    ctx.fillStyle = L.star ? '#6E85BF' : '#96C6E2';
    rr(ctx, W * 0.445, H * 0.675, W * 0.49, 40, 14); ctx.fill();
    ctx.fillStyle = '#FFC94D';
    rr(ctx, W * 0.475, H * 0.615, 56, 48, 12); ctx.fill();
    ctx.fillStyle = '#EF6F8B';
    rr(ctx, W * 0.72, H * 0.618, 52, 44, 12); ctx.fill();

    // سجادة
    ctx.fillStyle = L.star ? '#3D4E7A' : '#E8A25A';
    ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.93, 292, 66, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.30)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.93, 244, 52, 0, 0, TAU); ctx.stroke();

    // أباجورة
    ctx.fillStyle = '#B57A42';
    rr(ctx, W * 0.14, H * 0.70, 70, 12, 5); ctx.fill();
    ctx.fillStyle = '#8E5C31';
    rr(ctx, W * 0.14 + 30, H * 0.60, 10, H * 0.10, 4); ctx.fill();
    ctx.fillStyle = L.star ? '#FFE9A8' : '#FFD36E';
    ctx.beginPath();
    ctx.moveTo(W * 0.14 + 8, H * 0.60); ctx.lineTo(W * 0.14 + 62, H * 0.60);
    ctx.lineTo(W * 0.14 + 50, H * 0.53); ctx.lineTo(W * 0.14 + 20, H * 0.53);
    ctx.closePath(); ctx.fill();

    plant(ctx, L, W - 56, H * 0.70, 1.15, t);
  }

  function plant(ctx, L, x, y, s, t) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    const sway = Math.sin(t * 1.1) * 3;
    ctx.fillStyle = L.treeDark;
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i - 2) * 0.30);
      ctx.beginPath();
      ctx.ellipse(sway, -66, 16, 50, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = L.tree;
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i - 1) * 0.34);
      ctx.beginPath();
      ctx.ellipse(sway - 3, -60, 9, 38, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#C98B4E';
    rr(ctx, -30, -22, 60, 58, 10); ctx.fill();
    ctx.fillStyle = '#B57A42';
    rr(ctx, -30, -22, 60, 12, 6); ctx.fill();
    ctx.restore();
  }

  function drawBird(ctx, x, y, s, t, flap) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    const b = Math.sin(t * 16) * flap;
    ctx.fillStyle = '#A97B4F';
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 18, -0.1, 0, TAU); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.beginPath(); ctx.arc(20, -12, 13, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F2A03D';
    ctx.beginPath(); ctx.moveTo(31, -12); ctx.lineTo(41, -8); ctx.lineTo(31, -5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#241E28';
    ctx.beginPath(); ctx.arc(23, -15, 2.6, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8A6039';
    ctx.beginPath(); ctx.ellipse(-2, -2, 16, 9, 0.25 + b * 0.3, 0, TAU); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#8A6039';
    ctx.beginPath(); ctx.moveTo(-24, -2); ctx.lineTo(-38, -8); ctx.lineTo(-36, 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#F2A03D'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-4, 16); ctx.lineTo(-4, 24); ctx.moveTo(6, 16); ctx.lineTo(6, 24); ctx.stroke();
    ctx.restore();
  }

  function drawFront(ctx, world, look, t, W, H) {
    const L = LOOKS[look] || LOOKS.day;
    ctx.save();
    for (let i = 0; i < 14; i++) {
      const px = (i * 137 + t * (6 + i % 4)) % W;
      const py = 160 + ((i * 89) % (H * 0.6)) + Math.sin(t * 0.8 + i) * 14;
      ctx.globalAlpha = 0.25 + 0.25 * Math.sin(t * 1.6 + i);
      ctx.fillStyle = '#FFF6D8';
      ctx.beginPath(); ctx.arc(px, py, 2.6 + (i % 3), 0, TAU); ctx.fill();
    }
    ctx.restore();
    const vg = ctx.createLinearGradient(0, H * 0.86, 0, H + 40);
    vg.addColorStop(0, 'rgba(20,16,30,0)');
    vg.addColorStop(1, 'rgba(20,16,30,0.34)');
    ctx.fillStyle = vg;
    ctx.fillRect(-400, H * 0.86, W + 800, H * 0.3);
    if (world !== 'garden') {
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = '#000000';
      ctx.fillRect(-400, H * 0.97, W + 800, 200);
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.globalAlpha = 0.20;
    const bokeh = (cx, cy, r, col) => {
      const g = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
      g.addColorStop(0, col);
      g.addColorStop(1, 'rgba(255,246,208,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
    };
    bokeh(W * 0.10, H * 0.90, 96, 'rgba(255,248,215,0.9)');
    bokeh(W * 0.88, H * 0.95, 74, 'rgba(255,240,190,0.8)');
    bokeh(W * 0.62, H * 0.99, 60, 'rgba(255,250,230,0.7)');
    ctx.restore();
    for (let i = 0; i < 26; i++) {
      const x = -20 + i * (W + 40) / 26 + Math.sin(t * 1.2 + i) * 3;
      const h = 62 + (i % 5) * 20;
      ctx.strokeStyle = i % 3 ? L.groundDark : L.treeDark;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, H + 34);
      ctx.quadraticCurveTo(x + 8, H + 34 - h * 0.6, x + 16 + Math.sin(t + i) * 5, H + 34 - h);
      ctx.stroke();
    }
  }

  function sparkle(ctx, x, y, r, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = '#FFF3B0';
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + r * 0.18, y - r * 0.18, x + r, y);
    ctx.quadraticCurveTo(x + r * 0.18, y + r * 0.18, x, y + r);
    ctx.quadraticCurveTo(x - r * 0.18, y + r * 0.18, x - r, y);
    ctx.quadraticCurveTo(x - r * 0.18, y - r * 0.18, x, y - r);
    ctx.fill();
    ctx.restore();
  }

  function bubble(ctx, x, y, s, text, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = OUT; ctx.lineWidth = 4;
    rr(ctx, -34, -40, 68, 62, 18); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-6, 20); ctx.lineTo(-18, 44); ctx.lineTo(10, 21);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = OUT;
    ctx.font = '700 42px Cairo, system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, -6);
    ctx.restore();
  }

  window.HKArt = { CAST, LOOKS, WORLDS, drawKid, drawWorld, drawFront, drawBird, sparkle, bubble, rr };
})();
