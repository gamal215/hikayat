/* حكايتي — premium edition data and order flow (English, grown-ups) */
window.HKP = (function () {
  var SEC_PER_CREDIT = 5;

  var LENGTHS = [
    { id: 'short',    sec: 30, name: 'Short film',    blurb: 'One small moment.',            shots: 5 },
    { id: 'standard', sec: 45, name: 'Standard film', blurb: 'A whole little story.',        shots: 8 },
    { id: 'feature',  sec: 60, name: 'Long film',     blurb: 'A proper short film.',         shots: 10 }
  ];

  var PACKS = [
    { id: 'taster', name: 'Taster',     usd: 14,  credits: 10,  note: 'One film to try',        best: false },
    { id: 'story',  name: 'Story Pack', usd: 39,  credits: 30,  note: 'A few favourites',       best: false },
    { id: 'family', name: 'Family Pack', usd: 99, credits: 90,  note: 'Most families pick this', best: true },
    { id: 'studio', name: 'Studio',     usd: 249, credits: 240, note: 'Schools and creators',   best: false }
  ];

  var HEROES = [
    { id: 'najm',  name: 'A curious boy',  look: 'dark spiky hair, blue t-shirt, navy shorts, white sneakers' },
    { id: 'nouri', name: 'A careful girl', look: 'dark hair in two braids, mustard cardigan, green skirt' },
    { id: 'salma', name: 'A dreamy girl',  look: 'curly hair, red dungarees, white t-shirt' },
    { id: 'twin',  name: 'Two friends',    look: 'one small boy and one small girl, matching yellow raincoats' }
  ];

  var WORLDS = [
    { id: 'garden', name: 'A school garden',  look: 'light brick school building, a low hedge, one big tree, a dirt path with flat stones, flowers in the grass' },
    { id: 'home',   name: 'A warm bedroom',   look: 'a small bed with a patchwork quilt, a wooden shelf of books, a round rug, a window with soft curtains' },
    { id: 'shore',  name: 'A quiet shore',    look: 'a wide beach at low tide, wet sand with shells, one rowing boat pulled up, tall grass at the edge' }
  ];

  var MOODS = [
    { id: 'day',    name: 'Sunny morning',  look: 'bright warm morning sun, soft shadows, clear air' },
    { id: 'gold',   name: 'Golden evening', look: 'low golden sun from the side, long soft shadows, warm haze' },
    { id: 'night',  name: 'Moonlit night',  look: 'cool moonlight, deep blue shadows, one warm window light' }
  ];

  var FEELINGS = ['wonder', 'patience', 'courage', 'kindness', 'curiosity', 'belonging'];

  function creditsFor(sec) { return Math.round(sec / SEC_PER_CREDIT); }

  function lengthById(id) {
    for (var i = 0; i < LENGTHS.length; i++) if (LENGTHS[i].id === id) return LENGTHS[i];
    return LENGTHS[1];
  }
  function packById(id) {
    for (var i = 0; i < PACKS.length; i++) if (PACKS[i].id === id) return PACKS[i];
    return PACKS[0];
  }
  function money(n) { return '$' + n.toFixed(n % 1 ? 2 : 0); }

  /* how many standard (45s) films a pack covers, and what that works out per film */
  function filmsIn(pack) { return Math.floor(pack.credits / creditsFor(45)); }
  function perFilm(pack) {
    var films = filmsIn(pack);
    if (!films) return money(pack.usd / pack.credits) + ' per credit';
    return money(pack.usd / films) + ' per standard film';
  }


  /* ================= العروض: محرك واحد، إجابة واحدة =================
     كل عرض هنا بيتحسب في المكان ده بس. أي صفحة بتعرض سعر لازم تاخده من quote().
     القواعد بالحرف:
     - عرض الباقة (bundle): خصم 15% لو الطفل/العميل بياخد باقتين أو أكتر.
     - أول شراء (first): خصم 10% لو عدد الطلبات المكتملة = صفر.
     - عرض محدود (window): خصم 20% بين تاريخين حقيقيين (UTC)، بيبدأ وينتهي لوحده.
     - عميل راجع (returning): +20% كريدت زيادة على نفس السعر (مش خصم فلوس).
     - رصيد إحالة (referral): بيتخصم من الإجمالي بعد الخصم، ومش بينزل تحت الصفر.
     - الخصومات بالنسبة المئوية مش بتتجمع فوق بعض: بيتطبق أعلى واحد بس.
     - الكريدت الزيادة ورصيد الإحالة بيتجمعوا مع أي خصم.
     - مفيش أي دفع حقيقي: كل ده حساب على الشاشة بس. */

  var OFFERS = {
    bundle:    { id: 'bundle',    type: 'percent', value: 0.15, minPacks: 2 },
    first:     { id: 'first',     type: 'percent', value: 0.10 },
    window:    { id: 'window',    type: 'percent', value: 0.20, from: '2026-12-10T00:00:00Z', to: '2026-12-31T23:59:59Z' },
    returning: { id: 'returning', type: 'bonus',   value: 0.20 },
    referral:  { id: 'referral',  type: 'credit',  usd: 5 }
  };

  var BUYER_KEY = 'hkp_buyer_v1';

  function buyer() {
    var d = { orders: 0, referralUsd: 0 };
    try {
      var raw = window.localStorage.getItem(BUYER_KEY);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o === 'object') { if (o.orders != null) d.orders = +o.orders || 0; if (o.referralUsd != null) d.referralUsd = +o.referralUsd || 0; } }
    } catch (e) {}
    return d;
  }
  function saveBuyer(patch) {
    var b = buyer(); for (var k in patch) if (patch.hasOwnProperty(k)) b[k] = patch[k];
    try { window.localStorage.setItem(BUYER_KEY, JSON.stringify(b)); } catch (e) {}
    return b;
  }

  function windowLive(now) {
    var t = (now ? new Date(now) : new Date()).getTime();
    return t >= Date.parse(OFFERS.window.from) && t <= Date.parse(OFFERS.window.to);
  }
  function windowEndsText() {
    var d = new Date(OFFERS.window.to);
    var months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    return d.getUTCDate() + ' ' + months[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }
  function pct(n) { return Math.round(n * 100) + '%'; }

  /* الحسبة الوحيدة. ids = مصفوفة معرفات باقات. بترجع كل التفاصيل اللي الصفحة بتعرضها. */
  function quote(ids, opts) {
    opts = opts || {};
    var b = opts.buyer || buyer();
    var now = opts.now || null;
    var seen = {}, packs = [];
    (ids || []).forEach(function (id) { var p = packById(id); if (p && !seen[p.id]) { seen[p.id] = 1; packs.push(p); } });

    var subtotal = 0, baseCredits = 0;
    packs.forEach(function (p) { subtotal += p.usd; baseCredits += p.credits; });

    var eligible = [];
    if (packs.length >= OFFERS.bundle.minPacks) eligible.push({ id: 'bundle', value: OFFERS.bundle.value, text: 'Bundle: ' + pct(OFFERS.bundle.value) + ' off when you take ' + OFFERS.bundle.minPacks + ' packs or more' });
    if (b.orders === 0) eligible.push({ id: 'first', value: OFFERS.first.value, text: 'First order: ' + pct(OFFERS.first.value) + ' off' });
    if (windowLive(now)) eligible.push({ id: 'window', value: OFFERS.window.value, text: 'Limited offer: ' + pct(OFFERS.window.value) + ' off until ' + windowEndsText() });

    /* عرض الكمية (bundle) بيتجمع مع أقوى عرض وقت/عميل واحد بس — تراكم ضربي واضح، مش جمع خصومات */
    var qty = null, timed = null;
    eligible.forEach(function (o) {
      if (o.id === 'bundle') { qty = o; return; }
      if (!timed || o.value > timed.value) timed = o;
    });
    var afterQty = qty ? subtotal * (1 - qty.value) : subtotal;
    var afterDiscount = timed ? afterQty * (1 - timed.value) : afterQty;
    afterDiscount = Math.round(afterDiscount * 100) / 100;
    var discount = Math.round((subtotal - afterDiscount) * 100) / 100;
    var discountLines = [];
    if (qty) discountLines.push({ id: qty.id, amount: Math.round(subtotal * qty.value * 100) / 100 });
    if (timed) discountLines.push({ id: timed.id, amount: Math.round(afterQty * timed.value * 100) / 100 });
    var best = timed;
    var referralUsed = Math.min(Math.round((b.referralUsd || 0) * 100) / 100, afterDiscount);
    var total = Math.round((afterDiscount - referralUsed) * 100) / 100;

    var bonusPct = b.orders >= 1 ? OFFERS.returning.value : 0;
    var credits = Math.round(baseCredits * (1 + bonusPct));

    var lines = [];
    packs.forEach(function (p) { lines.push({ label: p.name, value: money(p.usd) }); });
    eligible.forEach(function (o) {
      var dl = null;
      discountLines.forEach(function (d) { if (d.id === o.id) dl = d; });
      var why = '';
      if (!dl && o.id !== 'bundle' && timed && timed.id !== o.id) why = ' (not applied today: another offer is better)';
      lines.push({ label: o.text + why, value: dl ? '-' + money(dl.amount) : '—', used: !!dl });
    });
    if (referralUsed > 0) lines.push({ label: 'Referral credit', value: '-' + money(referralUsed) });
    if (bonusPct > 0) lines.push({ label: 'Returning buyer: +' + pct(bonusPct) + ' credits on the same price', value: '+' + Math.round(baseCredits * bonusPct) + ' credits' });

    return {
      packs: packs.map(function (p) { return p.id; }),
      count: packs.length, subtotal: subtotal, discount: discount, afterDiscount: afterDiscount,
      referralUsed: referralUsed, total: total, baseCredits: baseCredits, bonusCredits: credits - baseCredits,
      credits: credits, applied: discountLines.map(function(d){return d.id;}), eligible: eligible, lines: lines, discountLines: discountLines,
      windowLive: windowLive(now), windowEnds: windowEndsText(),
      buyer: { orders: b.orders, referralUsd: b.referralUsd },
      nothingCharged: true
    };
  }

  /* سعر باقة واحدة بعد العرض، عشان الكارت يعرض نفس الرقم اللي هيتحسب */
  function priceFor(packId, opts) {
    var q = quote([packId], opts);
    return { usd: q.total, credits: q.credits, applied: q.applied, quote: q };
  }

  /* ---------------- order page ---------------- */
  function heroById(id) {
    for (var i = 0; i < HEROES.length; i++) if (HEROES[i].id === id) return HEROES[i];
    return HEROES[0];
  }
  function worldById(id) {
    for (var i = 0; i < WORLDS.length; i++) if (WORLDS[i].id === id) return WORLDS[i];
    return WORLDS[0];
  }
  function moodById(id) {
    for (var i = 0; i < MOODS.length; i++) if (MOODS[i].id === id) return MOODS[i];
    return MOODS[0];
  }

  /* the shot plan follows the studio rules: one feeling per shot, fixed counts, no speech */
  function shotPlan(state) {
    var h = heroById(state.hero), w = worldById(state.world), m = moodById(state.mood);
    var n = lengthById(state.length).shots;
    var who = h.id === 'twin' ? 'the two friends' : 'the child';
    var base = [
      { t: 'The place, empty for a breath', d: w.look + '. ' + m.look + '. No people in frame yet.' },
      { t: who + ' arrives', d: who + ' walks in slowly and stops in the middle of the frame. Camera stays still.' },
      { t: 'Something small is noticed', d: 'Close on the ground: one small thing that does not belong there. ' + who + ' tilts their head down.' },
      { t: 'A careful choice', d: who + ' kneels down slowly and reaches out with both hands, soft and slow.' },
      { t: 'The kind act', d: 'A medium shot from behind: ' + who + ' does the small kind thing, shoulders relaxed, head bowed.' },
      { t: 'The lift', d: 'Low angle from the ground: the moment works, and the light in the frame opens up a little.' },
      { t: 'A quiet look back', d: 'Wide shot again, same framing as the first shot, so the film closes where it started.' },
      { t: 'Hold, then cut', d: 'Hold on ' + who + ' for two seconds. Cut before the smile. No words at any point.' }
    ];
    var out = [];
    for (var i = 0; i < n; i++) {
      var src = base[Math.min(base.length - 1, Math.round(i * (base.length - 1) / Math.max(1, n - 1)))];
      var title = src.t.charAt(0).toUpperCase() + src.t.slice(1);
      out.push({ n: i + 1, t: title, d: src.d, sec: Math.round(lengthById(state.length).sec / n) });
    }
    return out;
  }

  function filmSpec(state) {
    var h = heroById(state.hero), w = worldById(state.world), m = moodById(state.mood);
    var len = lengthById(state.length);
    return [
      ['Who', h.name + ' — ' + h.look],
      ['Where', w.name + ' — ' + w.look],
      ['Light', m.name + ' — ' + m.look],
      ['Length', len.sec + ' seconds, ' + len.shots + ' shots, vertical 9:16'],
      ['Words', 'None in the film. Narration and on-screen words are added after the shots are approved.'],
      ['Child data', state.name ? 'First name only: ' + state.name : 'No name used']
    ];
  }

  var STAGES = [
    'Checking the brief',
    'Writing the shot plan',
    'Drawing the key frames',
    'Filming the shots',
    'Recording the narration',
    'Adding the words on screen',
    'Assembling the film'
  ];

  return {
    SEC_PER_CREDIT: SEC_PER_CREDIT,
    LENGTHS: LENGTHS, PACKS: PACKS, HEROES: HEROES, WORLDS: WORLDS, MOODS: MOODS,
    FEELINGS: FEELINGS, STAGES: STAGES,
    creditsFor: creditsFor, lengthById: lengthById, packById: packById, money: money,
    filmsIn: filmsIn, perFilm: perFilm,
    OFFERS: OFFERS, buyer: buyer, saveBuyer: saveBuyer, quote: quote, priceFor: priceFor,
    windowLive: windowLive, windowEndsText: windowEndsText,
    heroById: heroById, worldById: worldById, moodById: moodById,
    shotPlan: shotPlan, filmSpec: filmSpec
  };
})();
