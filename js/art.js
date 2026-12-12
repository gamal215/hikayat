/* حكايتي — الرسم: الشخصيات والعوالم (كله كود، من غير أي أصول مشتراة) */
(function () {
  const OUT = '#2A2436';
  const TAU = Math.PI * 2;

  const CAST = {
    najm: {
      id: 'najm', name: 'نجم', line: 'بيحب الكتب والمغامرات',
      skin: '#F4CBA4', skinShade: '#E4B189', hair: '#2E2A3A', hairLight: '#4B4463',
      shirt: '#4C7DF0', shirtDark: '#3A62C6', pants: '#2F3B5C', shoes: '#F6F2E9', sole: '#D8D2C4',
      hairStyle: 'swoosh', accent: '#FFC94D'
    },
    nouri: {
      id: 'nouri', name: 'نوري', line: 'بتحب ترسم وتلوان',
      skin: '#F8D5B2', skinShade: '#E9BD97', hair: '#6B3F2A', hairLight: '#8C5638',
      shirt: '#F7EFDC', shirtDark: '#E4D8BC', pants: '#7C5CB0', shoes: '#EF6F8B', sole: '#D8C9CE',
      hairStyle: 'ponytail', accent: '#2F9E8F'
    },
    salma: {
      id: 'salma', name: 'سلمى', line: 'بتكتب كل حاجة في الكشكول',
      skin: '#F0C49D', skinShade: '#DEAF87', hair: '#241E22', hairLight: '#3E343A',
      shirt: '#35C2B0', shirtDark: '#279A8B', pants: '#3E4A6B', shoes: '#FFC94D', sole: '#D9AE4A',
      hairStyle: 'bun', accent: '#FF7A59'
    }
  };

  const LOOKS = {
    day: {
      id: 'day', name: 'نهار دافي',
      sky: ['#8FD3F4', '#DDF2FB'], sun: '#FFD36E', sunGlow: 'rgba(255,225,150,0.55)',
      hill: '#9AD38F', hill2: '#7FBF7A', ground: '#A6DA74', groundDark: '#86C158',
      tree: '#4FA05A', treeDark: '#3B7F47', trunk: '#8B5E3C',
      wall: '#F7E6C8', wallShade: '#E7D0AC', window: '#BFE9FA',
      shadow: 'rgba(60,50,70,0.16)', star: false, tint: 'rgba(255,240,200,0.10)'
    },
    sunset: {
      id: 'sunset', name: 'غروب',
      sky: ['#FFA96B', '#FFE3BE'], sun: '#FF8A5B', sunGlow: 'rgba(255,150,90,0.45)',
      hill: '#C9A96B', hill2: '#B08F58', ground: '#BFC97A', groundDark: '#9EA95F',
      tree: '#6E8F52', treeDark: '#54703F', trunk: '#7A5236',
      wall: '#F0D3B0', wallShade: '#D9B78F', window: '#FFD9AE',
      shadow: 'rgba(80,50,60,0.20)', star: false, tint: 'rgba(255,170,110,0.16)'
    },
    night: {
      id: 'night', name: 'ليل مقمر',
      sky: ['#1B2A4F', '#41527F'], sun: '#F6F1D8', sunGlow: 'rgba(240,235,200,0.30)',
      hill: '#2F4A57', hill2: '#263E4A', ground: '#4C6B58', groundDark: '#3C5747',
      tree: '#2F5240', treeDark: '#234032', trunk: '#4A3626',
      wall: '#46527A', wallShade: '#3A4568', window: '#FFD98F',
      shadow: 'rgba(10,12,25,0.35)', star: true, tint: 'rgba(70,90,160,0.18)'
    }
  };

  const WORLDS = {
    garden: { id: 'garden', name: 'حديقة المدرسة', where: 'في حديقة المدرسة' },
    class: { id: 'class', name: 'الفصل', where: 'في الفصل' },
    home: { id: 'home', name: 'البيت', where: 'في البيت' }
  };

  /* ---------- helpers ---------- */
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
  function limb(ctx, x1, y1, x2, y2, w, color, outline) {
    if (outline) {
      ctx.strokeStyle = OUT; ctx.lineWidth = w + 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  function chain(ox, oy, a1, a2, l1, l2) {
    const p1 = { x: ox + Math.sin(a1) * l1, y: oy + Math.cos(a1) * l1 };
    const p2 = { x: p1.x + Math.sin(a1 + a2) * l2, y: p1.y + Math.cos(a1 + a2) * l2 };
    return [p1, p2];
  }

  /* ---------- character ---------- */
  // pose: {x,y,s,bob,lean,headTilt,headTurn,armL:{a1,a2},armR:{a1,a2},legL:{a1,a2},legR:{a1,a2},
  //        mouth, blink, eyeX, eyeY, eyeOpen, brow, squash, flip}
  function drawKid(ctx, c, p) {
    const s = p.s == null ? 1 : p.s;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(s, s);
    ctx.translate(0, -(p.bob || 0));

    const lean = (p.lean || 0) * Math.PI / 180;
    const hipY = -156, shY = -296, headY = -374;

    // shadow on the ground
    ctx.save();
    ctx.fillStyle = 'rgba(50,40,60,0.13)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 92 - (p.bob || 0) * 0.35, 20, 0, 0, TAU);
    ctx.fill();
    ctx.restore();

    // --- back arm (left of viewer = character's right)
    const arms = [
      { side: -1, a: p.armL || { a1: 0.1, a2: 0.12 }, back: true },
      { side: 1, a: p.armR || { a1: -0.1, a2: 0.12 }, back: false }
    ];
    const armDraw = (arm) => {
      const sx = arm.side * 40;
      const [el, wr] = chain(sx, shY, arm.a.a1, arm.a.a2, 52, 46);
      ctx.lineCap = 'round';
      ctx.strokeStyle = OUT;
      ctx.lineWidth = 35; ctx.beginPath(); ctx.moveTo(sx, shY); ctx.lineTo(el.x, el.y); ctx.stroke();
      ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(el.x, el.y); ctx.lineTo(wr.x, wr.y); ctx.stroke();
      ctx.strokeStyle = c.shirt;
      ctx.lineWidth = 29; ctx.beginPath(); ctx.moveTo(sx, shY); ctx.lineTo(el.x, el.y); ctx.stroke();
      ctx.strokeStyle = c.skin;
      ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(el.x, el.y); ctx.lineTo(wr.x, wr.y); ctx.stroke();
      // hand
      ctx.fillStyle = c.skin;
      ctx.beginPath(); ctx.arc(wr.x, wr.y, 15, 0, TAU); ctx.fill();
      ctx.strokeStyle = OUT; ctx.lineWidth = 3.5; ctx.stroke();
    };

    armDraw(arms[0]);

    // --- legs
    const legDraw = (side, leg) => {
      const hx = side * 22;
      const [kn, an] = chain(hx, hipY, leg.a1, leg.a2, 70, 66);
      ctx.lineCap = 'round';
      ctx.strokeStyle = OUT;
      ctx.lineWidth = 41; ctx.beginPath(); ctx.moveTo(hx, hipY); ctx.lineTo(kn.x, kn.y); ctx.stroke();
      ctx.lineWidth = 35; ctx.beginPath(); ctx.moveTo(kn.x, kn.y); ctx.lineTo(an.x, an.y); ctx.stroke();
      ctx.strokeStyle = c.pants;
      ctx.lineWidth = 35; ctx.beginPath(); ctx.moveTo(hx, hipY); ctx.lineTo(kn.x, kn.y); ctx.stroke();
      ctx.strokeStyle = c.skin;
      ctx.lineWidth = 29; ctx.beginPath(); ctx.moveTo(kn.x, kn.y); ctx.lineTo(an.x, an.y); ctx.stroke();
      // shoe
      ctx.save();
      ctx.translate(an.x, an.y + 6);
      ctx.rotate((leg.a1 + leg.a2) * 0.5);
      ctx.fillStyle = c.shoes;
      rr(ctx, -19, -10, 42, 20, 9); ctx.fill();
      ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = c.sole;
      rr(ctx, -19, 4, 42, 7, 4); ctx.fill();
      ctx.restore();
    };
    legDraw(-1, p.legL || { a1: 0.03, a2: 0.04 });
    legDraw(1, p.legR || { a1: -0.03, a2: 0.04 });

    // --- torso
    ctx.save();
    ctx.translate(0, hipY);
    ctx.rotate(lean);
    const sq = p.squash || 0;
    ctx.scale(1 + sq * 0.06, 1 - sq * 0.06);
    ctx.beginPath();
    ctx.moveTo(-33, 2);
    ctx.quadraticCurveTo(-41, -50, -41, -104);
    ctx.quadraticCurveTo(-40, -136, -20, -142);
    ctx.lineTo(20, -142);
    ctx.quadraticCurveTo(40, -136, 41, -104);
    ctx.quadraticCurveTo(41, -50, 33, 2);
    ctx.quadraticCurveTo(0, 12, -33, 2);
    ctx.closePath();
    ctx.fillStyle = c.shirt;
    ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 4; ctx.stroke();
    // shirt shading + hem
    ctx.save();
    ctx.clip();
    ctx.fillStyle = c.shirtDark;
    ctx.globalAlpha = 0.35;
    ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-14, 0); ctx.lineTo(-24, -146); ctx.lineTo(-42, -146); ctx.fill();
    ctx.restore();
    // collar
    ctx.fillStyle = c.shirtDark;
    ctx.beginPath();
    ctx.moveTo(-16, -140); ctx.quadraticCurveTo(0, -128, 16, -140);
    ctx.quadraticCurveTo(0, -136, -16, -140);
    ctx.fill();
    ctx.restore();

    // --- front arm
    armDraw(arms[1]);

    // --- head
    ctx.save();
    ctx.translate(0, headY + 142 + hipY + 142 - 142); // no-op guard
    ctx.restore();

    const headTilt = (p.headTilt || 0) * Math.PI / 180;
    const headTurn = p.headTurn || 0; // -1..1
    ctx.save();
    ctx.translate(0, shY - 6);
    ctx.rotate(lean * 0.5);
    ctx.translate(0, headY - shY + 6);
    ctx.rotate(headTilt);

    // neck
    ctx.fillStyle = c.skinShade;
    rr(ctx, -14, -20, 28, 34, 10); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 3.5; ctx.stroke();

    const hx = headTurn * 8;
    // hair back mass
    ctx.fillStyle = c.hair;
    ctx.beginPath(); ctx.ellipse(hx, -4, 62, 64, 0, 0, TAU); ctx.fill();

    // face
    ctx.fillStyle = c.skin;
    ctx.beginPath(); ctx.ellipse(hx, 0, 55, 58, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 4; ctx.stroke();

    // ears
    ctx.fillStyle = c.skin;
    ctx.beginPath(); ctx.ellipse(hx - 53, 6, 7.5, 11, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(hx + 53, 6, 7.5, 11, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.stroke();

    // hair front / fringe
    drawHair(ctx, c, hx, headTurn);

    // eyes
    const eo = p.eyeOpen == null ? 1 : p.eyeOpen;
    const bl = p.blink || 0;
    const ex = (p.eyeX || 0) * 5, ey = (p.eyeY || 0) * 4;
    const eye = (sx) => {
      ctx.save();
      ctx.translate(hx + sx, 6 + ey);
      ctx.scale(1, Math.max(0.08, eo * (1 - bl)));
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(0, 0, 15, 19, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = OUT; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.fillStyle = '#2B2440';
      ctx.beginPath(); ctx.ellipse(ex * 0.6, 2, 12, 14.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(ex * 0.6 - 3.5, -3, 3.6, 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(ex * 0.6 + 3.5, 6, 2, 0, TAU); ctx.fill();
      ctx.restore();
      // upper lid line
      if (bl < 0.5) {
        ctx.strokeStyle = OUT; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hx + sx - 15, -11 + ey);
        ctx.quadraticCurveTo(hx + sx, -19 + ey, hx + sx + 15, -11 + ey);
        ctx.stroke();
      }
    };
    eye(-26); eye(26);

    // brows
    const br = (p.brow || 0);
    ctx.strokeStyle = c.hair; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 40, -33 + ey - br * 7);
    ctx.quadraticCurveTo(hx - 30, -41 + ey - br * 10, hx - 16, -35 + ey - br * 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 16, -35 + ey - br * 7);
    ctx.quadraticCurveTo(hx + 30, -41 + ey - br * 10, hx + 40, -33 + ey - br * 7);
    ctx.stroke();

    // nose
    ctx.strokeStyle = c.skinShade; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(hx + 1, 14); ctx.quadraticCurveTo(hx + 6, 22, hx - 1, 24);
    ctx.stroke();

    // cheeks
    ctx.fillStyle = 'rgba(244,130,130,0.35)';
    ctx.beginPath(); ctx.ellipse(hx - 38, 24, 12, 8, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(hx + 38, 24, 12, 8, 0, 0, TAU); ctx.fill();

    // mouth
    const m = p.mouth || 0;
    ctx.save();
    ctx.translate(hx, 38);
    ctx.fillStyle = '#8E3B4A';
    ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.lineCap = 'round';
    if (m < 0.08) {
      ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.moveTo(-16, -3); ctx.quadraticCurveTo(0, 13, 16, -3); ctx.stroke();
    } else {
      const h = 4 + m * 15;
      ctx.beginPath(); ctx.ellipse(0, 1, 11, h * 0.5, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(0, 1 + h * 0.24, 7.5, h * 0.16, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();

    ctx.restore(); // head
    ctx.restore(); // character
  }

  function drawHair(ctx, c, hx, turn) {
    ctx.save();
    ctx.translate(hx, 0);
    ctx.fillStyle = c.hair;
    if (c.hairStyle === 'swoosh') {
      ctx.beginPath();
      ctx.moveTo(-58, -6);
      ctx.quadraticCurveTo(-64, -62, -6, -66);
      ctx.quadraticCurveTo(56, -68, 60, -8);
      ctx.quadraticCurveTo(58, -38, 30, -40);
      ctx.quadraticCurveTo(4, -44, -14, -30);
      ctx.quadraticCurveTo(-34, -16, -58, -6);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = c.hairLight;
      ctx.beginPath();
      ctx.moveTo(-26, -52); ctx.quadraticCurveTo(4, -62, 30, -46);
      ctx.quadraticCurveTo(4, -54, -26, -46);
      ctx.closePath(); ctx.fill();
    } else if (c.hairStyle === 'ponytail') {
      ctx.beginPath();
      ctx.moveTo(-60, 0);
      ctx.quadraticCurveTo(-66, -64, 0, -68);
      ctx.quadraticCurveTo(66, -64, 60, 0);
      ctx.quadraticCurveTo(54, -34, 20, -40);
      ctx.quadraticCurveTo(-10, -46, -30, -28);
      ctx.quadraticCurveTo(-46, -14, -60, 0);
      ctx.closePath(); ctx.fill();
      // ponytail on the right
      ctx.beginPath();
      ctx.ellipse(64, -6, 18, 30, -0.35, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(66, -34, 14, 0, TAU); ctx.fill();
      ctx.fillStyle = c.accent;
      rr(ctx, 46, -30, 30, 10, 5); ctx.fill();
    } else {
      // bun
      ctx.beginPath();
      ctx.moveTo(-58, 2);
      ctx.quadraticCurveTo(-64, -62, 0, -66);
      ctx.quadraticCurveTo(64, -62, 58, 2);
      ctx.quadraticCurveTo(50, -30, 16, -36);
      ctx.quadraticCurveTo(-14, -42, -32, -22);
      ctx.quadraticCurveTo(-46, -10, -58, 2);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -68, 22, 0, TAU); ctx.fill();
      ctx.fillStyle = c.accent;
      ctx.beginPath(); ctx.arc(0, -68, 9, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- worlds ---------- */
  function drawWorld(ctx, world, look, t, W, H) {
    const L = LOOKS[look] || LOOKS.day;
    const x0 = -360, x1 = W + 360, y0 = -360, y1 = H + 360;
    const g = ctx.createLinearGradient(0, y0, 0, H * 0.78);
    g.addColorStop(0, L.sky[0]); g.addColorStop(1, L.sky[1]);
    ctx.fillStyle = g;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);

    if (L.star) stars(ctx, t, W, H);
    // sun / moon
    const sx = W * 0.78, sy = H * 0.16;
    ctx.save();
    const gg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 190);
    gg.addColorStop(0, L.sunGlow); gg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(sx, sy, 190, 0, TAU); ctx.fill();
    ctx.fillStyle = L.sun;
    ctx.beginPath(); ctx.arc(sx, sy, 62, 0, TAU); ctx.fill();
    if (look === 'night') {
      ctx.fillStyle = L.sky[0];
      ctx.beginPath(); ctx.arc(sx + 26, sy - 16, 54, 0, TAU); ctx.fill();
    }
    ctx.restore();

    if (world === 'garden') garden(ctx, L, t, W, H);
    else if (world === 'class') classroom(ctx, L, t, W, H);
    else home(ctx, L, t, W, H);

    // warm tint
    ctx.fillStyle = L.tint;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }

  function stars(ctx, t, W, H) {
    for (let i = 0; i < 46; i++) {
      const px = ((i * 137.5) % W);
      const py = ((i * 91.7) % (H * 0.6));
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.4 + i));
      ctx.globalAlpha = tw * 0.9;
      ctx.fillStyle = '#FFF6D8';
      ctx.beginPath(); ctx.arc(px, py, i % 5 === 0 ? 2.6 : 1.6, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function cloud(ctx, x, y, s, alpha, color) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = color; ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(-40, 6, 26, 0, TAU);
    ctx.arc(-6, -8, 34, 0, TAU);
    ctx.arc(34, 4, 26, 0, TAU);
    ctx.arc(4, 16, 26, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function garden(ctx, L, t, W, H) {
    const hz = H * 0.56;
    // clouds
    const cc = L.star ? 'rgba(200,215,255,0.35)' : 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 3; i++) {
      const cx = ((t * (10 + i * 6) + i * 320) % (W + 400)) - 200;
      cloud(ctx, cx, 130 + i * 90, 1 - i * 0.18, L.star ? 0.5 : 0.85, cc);
    }
    // hills
    ctx.fillStyle = L.hill2;
    ctx.beginPath();
    ctx.moveTo(-360, hz + 30);
    ctx.quadraticCurveTo(W * 0.2, hz - 90, W * 0.55, hz + 10);
    ctx.quadraticCurveTo(W * 0.85, hz + 90, W + 360, hz - 30);
    ctx.lineTo(W + 360, hz + 200); ctx.lineTo(-360, hz + 200); ctx.closePath(); ctx.fill();
    // school wall
    const wy = hz - 40;
    ctx.fillStyle = L.wall;
    ctx.fillRect(-60, wy, W + 120, 210);
    ctx.fillStyle = L.wallShade;
    ctx.fillRect(-60, wy + 168, W + 120, 42);
    // wall windows
    for (let i = 0; i < 4; i++) {
      const wx = 40 + i * 175;
      ctx.fillStyle = L.window;
      rr(ctx, wx, wy + 44, 92, 84, 10); ctx.fill();
      ctx.strokeStyle = 'rgba(60,50,70,0.35)'; ctx.lineWidth = 5; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx + 46, wy + 44); ctx.lineTo(wx + 46, wy + 128); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx, wy + 86); ctx.lineTo(wx + 92, wy + 86); ctx.stroke();
    }
    // door
    ctx.fillStyle = L.treeDark;
    rr(ctx, W * 0.5 - 52, wy + 96, 104, 114, 8); ctx.fill();
    // ground
    const gy = hz + 168;
    const g2 = ctx.createLinearGradient(0, gy, 0, H + 300);
    g2.addColorStop(0, L.ground); g2.addColorStop(1, L.groundDark);
    ctx.fillStyle = g2;
    ctx.fillRect(-360, gy, W + 720, H + 700);
    // path
    ctx.fillStyle = L.star ? 'rgba(210,220,240,0.16)' : 'rgba(255,250,235,0.42)';
    ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.93, W * 0.42, H * 0.10, 0, 0, TAU); ctx.fill();
    // trees
    tree(ctx, L, 96, gy + 10, 1.15, t, 0);
    tree(ctx, L, W - 74, gy - 4, 1.0, t, 1.6);
    // bushes + flowers
    for (let i = 0; i < 7; i++) {
      const bx = 20 + i * 108;
      const sway = Math.sin(t * 1.2 + i) * 2;
      ctx.fillStyle = i % 2 ? L.tree : L.treeDark;
      ctx.beginPath(); ctx.ellipse(bx + sway, gy + 26, 54, 30, 0, 0, TAU); ctx.fill();
    }
    const petals = ['#FF8FA3', '#FFD36E', '#FF9F68', '#C79BFF'];
    for (let i = 0; i < 16; i++) {
      const fx = ((i * 97) % (W - 40)) + 20;
      const fy = gy + 60 + ((i * 53) % 210);
      const sway = Math.sin(t * 1.6 + i) * 3;
      ctx.strokeStyle = L.treeDark; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(fx, fy + 16); ctx.lineTo(fx + sway, fy); ctx.stroke();
      ctx.fillStyle = petals[i % petals.length];
      for (let k = 0; k < 5; k++) {
        const a = k * TAU / 5;
        ctx.beginPath();
        ctx.arc(fx + sway + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = '#FFE9A8';
      ctx.beginPath(); ctx.arc(fx + sway, fy, 3.4, 0, TAU); ctx.fill();
    }
    // birds
    if (!L.star) {
      for (let i = 0; i < 3; i++) {
        const bx = ((t * 26 + i * 210) % (W + 300)) - 150;
        const by = 190 + i * 46 + Math.sin(t * 2 + i) * 8;
        ctx.strokeStyle = 'rgba(60,60,80,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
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
    ctx.fillStyle = L.trunk;
    rr(ctx, -14, -130, 28, 140, 8); ctx.fill();
    ctx.fillStyle = L.treeDark;
    ctx.beginPath(); ctx.arc(-34 + sway, -150, 58, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(34 + sway, -160, 52, 0, TAU); ctx.fill();
    ctx.fillStyle = L.tree;
    ctx.beginPath(); ctx.arc(sway, -190, 64, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-30 + sway, -146, 46, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(30 + sway, -150, 42, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function classroom(ctx, L, t, W, H) {
    // back wall
    ctx.fillStyle = L.wall;
    ctx.fillRect(-360, -360, W + 720, H + 720);
    // floor
    const fy = H * 0.66;
    const fg = ctx.createLinearGradient(0, fy, 0, H + 300);
    fg.addColorStop(0, L.wallShade); fg.addColorStop(1, L.star ? '#5A4A6E' : '#E0BE8E');
    ctx.fillStyle = fg;
    ctx.fillRect(-360, fy, W + 720, H + 400);
    ctx.strokeStyle = 'rgba(90,70,50,0.18)'; ctx.lineWidth = 4;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.moveTo(-360, fy + 40 + i * 52); ctx.lineTo(W + 360, fy + 40 + i * 52); ctx.stroke();
    }
    // board
    const bx = W * 0.15, by = 86, bw = W * 0.70, bh = 236;
    ctx.fillStyle = '#8B5E3C';
    rr(ctx, bx - 12, by - 12, bw + 24, bh + 24, 12); ctx.fill();
    const bg = ctx.createLinearGradient(bx, by, bx, by + bh);
    bg.addColorStop(0, L.star ? '#1E4034' : '#2F6B4F');
    bg.addColorStop(1, L.star ? '#173029' : '#255840');
    ctx.fillStyle = bg;
    rr(ctx, bx, by, bw, bh, 8); ctx.fill();
    // chalk writing
    ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const ly = by + 66 + i * 56;
      ctx.beginPath();
      ctx.moveTo(bx + 40, ly);
      ctx.bezierCurveTo(bx + 130, ly - 12, bx + 220, ly + 12, bx + bw - 60 - i * 20, ly);
      ctx.stroke();
    }
    // window on the right
    const wx = W * 0.80, wy = 330, ww = W * 0.19, wh = 210;
    ctx.fillStyle = L.window;
    rr(ctx, wx, wy, ww, wh, 10); ctx.fill();
    ctx.strokeStyle = L.wallShade; ctx.lineWidth = 12; ctx.stroke();
    ctx.strokeStyle = L.wallShade; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    // curtain
    ctx.fillStyle = L.accent || '#F2C14E';
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(wx - 16, wy - 20);
    ctx.quadraticCurveTo(wx + 30, wy + 90, wx - 4, wy + wh + 10);
    ctx.lineTo(wx - 44, wy + wh + 10);
    ctx.quadraticCurveTo(wx - 18, wy + 90, wx - 40, wy - 20);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    // poster
    ctx.fillStyle = '#FFF3D6';
    rr(ctx, W * 0.04, 380, 118, 100, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(80,60,50,0.35)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#FF8FA3';
    ctx.beginPath(); ctx.arc(W * 0.04 + 59, 418, 20, 0, TAU); ctx.fill();
    // desks at the sides (foreground)
    desk(ctx, L, -40, H * 0.80, 1.15);
    desk(ctx, L, W - 210, H * 0.94, 1.4);
    // rug shadow under character
    ctx.fillStyle = L.shadow;
    ctx.beginPath(); ctx.ellipse(W / 2, H * 0.875, 190, 34, 0, 0, TAU); ctx.fill();
  }

  function desk(ctx, L, x, y, s) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#C98B4E';
    rr(ctx, 0, 0, 190, 22, 6); ctx.fill();
    ctx.fillStyle = '#A8703C';
    rr(ctx, 12, 22, 16, 96, 4); ctx.fill();
    rr(ctx, 162, 22, 16, 96, 4); ctx.fill();
    // book on desk
    ctx.fillStyle = '#4C7DF0';
    rr(ctx, 40, -16, 60, 18, 4); ctx.fill();
    ctx.fillStyle = '#FFC94D';
    rr(ctx, 100, -12, 46, 14, 4); ctx.fill();
    ctx.restore();
  }

  function home(ctx, L, t, W, H) {
    ctx.fillStyle = L.wall;
    ctx.fillRect(-360, -360, W + 720, H + 720);
    // wallpaper dots
    ctx.fillStyle = L.wallShade;
    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 40; i++) {
      const px = (i * 83) % W, py = (i * 61) % (H * 0.66);
      ctx.beginPath(); ctx.arc(px, py, 4, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // floor
    const fy = H * 0.70;
    const fg = ctx.createLinearGradient(0, fy, 0, H + 200);
    fg.addColorStop(0, L.star ? '#6B5540' : '#D9A971');
    fg.addColorStop(1, L.star ? '#4A3A2C' : '#BE8A55');
    ctx.fillStyle = fg;
    ctx.fillRect(-360, fy, W + 720, H + 400);
    ctx.strokeStyle = 'rgba(90,60,40,0.22)'; ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath(); ctx.moveTo(-360, fy + 34 + i * 60); ctx.lineTo(W + 360, fy + 34 + i * 60); ctx.stroke();
    }
    // window
    const wx = W * 0.06, wy = 118, ww = 214, wh = 232;
    ctx.fillStyle = L.window;
    rr(ctx, wx, wy, ww, wh, 10); ctx.fill();
    ctx.strokeStyle = '#F6E9D2'; ctx.lineWidth = 14; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    // curtains
    ctx.fillStyle = L.accent || '#F2C14E';
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.moveTo(wx - 18, wy - 26); ctx.quadraticCurveTo(wx + 26, wy + 90, wx - 2, wy + wh + 16);
    ctx.lineTo(wx - 52, wy + wh + 16); ctx.quadraticCurveTo(wx - 26, wy + 90, wx - 46, wy - 26);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    // shelf with books
    ctx.fillStyle = '#A8703C';
    rr(ctx, W * 0.54, 300, 300, 16, 6); ctx.fill();
    const bookC = ['#EF6F8B', '#4C7DF0', '#FFC94D', '#35C2B0', '#C79BFF'];
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = bookC[i % bookC.length];
      rr(ctx, W * 0.54 + 10 + i * 31, 300 - 70 + (i % 3) * 6, 22, 70 - (i % 3) * 6, 3); ctx.fill();
    }
    // sofa
    ctx.fillStyle = L.star ? '#7E93CC' : '#7FB4D8';
    rr(ctx, W * 0.44, H * 0.615, W * 0.52, 118, 26); ctx.fill();
    rr(ctx, W * 0.42, H * 0.655, 44, 110, 18); ctx.fill();
    rr(ctx, W * 0.95, H * 0.655, 44, 110, 18); ctx.fill();
    ctx.fillStyle = L.star ? '#6579B4' : '#6BA3CB';
    rr(ctx, W * 0.465, H * 0.675, W * 0.47, 42, 15); ctx.fill();
    ctx.fillStyle = '#FFC94D';
    rr(ctx, W * 0.50, H * 0.625, 58, 50, 13); ctx.fill();
    rr(ctx, W * 0.72, H * 0.628, 54, 46, 13); ctx.fill();
    // rug
    ctx.fillStyle = L.star ? '#3D4E7A' : '#E8A25A';
    ctx.beginPath(); ctx.ellipse(W / 2, H * 0.92, 300, 70, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(W / 2, H * 0.92, 250, 54, 0, 0, TAU); ctx.stroke();
    // plant
    plant(ctx, L, W - 70, H * 0.68, 1.2, t);
  }

  function plant(ctx, L, x, y, s, t) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    const sway = Math.sin(t * 1.1) * 3;
    ctx.fillStyle = L.treeDark;
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i - 2) * 0.32);
      ctx.beginPath();
      ctx.ellipse(sway, -70, 18, 54, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#C98B4E';
    rr(ctx, -34, -24, 68, 62, 10); ctx.fill();
    ctx.restore();
  }

  /* ---------- effects ---------- */
  function sparkle(ctx, x, y, r, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = '#FFF3B0';
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI / 2;
      const px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(px, py);
      ctx.quadraticCurveTo(x, y, px, py);
    }
    ctx.closePath(); ctx.fill();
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

  window.HKArt = { CAST, LOOKS, WORLDS, drawKid, drawWorld, sparkle, bubble, rr };
})();
