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
    heroById: heroById, worldById: worldById, moodById: moodById,
    shotPlan: shotPlan, filmSpec: filmSpec
  };
})();
