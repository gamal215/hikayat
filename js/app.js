/* حكايتي — الشاشة والتحكم */
(function () {
  const A = window.HKArt, F = window.HKFilm, S = window.HKSound;
  const state = { hero: 'najm', world: 'garden', look: 'day' };

  const stage = document.getElementById('stage');
  const ctx = stage.getContext('2d');
  const W = stage.width, H = stage.height;
  const player = document.getElementById('player');
  const progress = document.getElementById('progress');
  const hint = document.getElementById('hint');
  const dlBtn = document.getElementById('dlBtn');
  const makeBtn = document.getElementById('makeBtn');
  const filmTitle = document.getElementById('filmTitle');

  let film = null, raf = 0, busy = false, spoken = new Set(), resolvePlay = null, ready = false;
  let lang = 'ar';
  const LANGS = ['ar', 'en', 'ru', 'fr', 'es'];
  const MANIFEST = { ar: 'audio/manifest.json', en: 'audio/manifest-en.json', ru: 'audio/manifest-ru.json', fr: 'audio/manifest-fr.json', es: 'audio/manifest-es.json' };
  try { const saved = localStorage.getItem('hk-lang'); if (LANGS.indexOf(saved) >= 0) lang = saved; } catch (e) {}
  const T = () => window.HKI18N[lang] || window.HKI18N.ar;

  /* ---------- صور مصغرة ---------- */
  function paintHero(cv, id) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#EAF6FF');
    bg.addColorStop(1, '#FFF3DC');
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,201,77,0.35)';
    c.beginPath(); c.arc(w * 0.5, h * 0.42, w * 0.42, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(120,190,110,0.30)';
    c.beginPath(); c.ellipse(w * 0.5, h * 0.94, w * 0.42, h * 0.06, 0, 0, Math.PI * 2); c.fill();
    A.drawKid(c, A.CAST[id], {
      x: w * 0.5, y: h * 0.95, s: h / 520, bob: 0,
      armL: { a1: -0.34, a2: 0.08 }, armR: { a1: 0.34, a2: 0.08 },
      legL: { a1: 0.05, a2: 0.05 }, legR: { a1: -0.05, a2: 0.05 },
      mouth: 0.12, blink: 0, eyeOpen: 1.02, brow: 0.2
    });
  }

  function paintWorld(cv, id) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    const tmp = document.createElement('canvas');
    tmp.width = 720; tmp.height = 430;
    const tc = tmp.getContext('2d');
    A.drawWorld(tc, id, state.look, 0.6, 720, 430);
    c.clearRect(0, 0, w, h);
    c.drawImage(tmp, 0, 0, 720, 430, 0, 0, w, h);
  }

  function repaintWorldThumbs() {
    document.querySelectorAll('#worldRow canvas').forEach((cv) => paintWorld(cv, cv.dataset.world));
  }

  /* ---------- الاختيارات ---------- */
  function buildHeroes() {
    const row = document.getElementById('heroRow');
    row.innerHTML = '';
    Object.values(A.CAST).forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'card' + (c.id === state.hero ? ' sel' : '');
      b.dataset.hero = c.id;
      b.innerHTML = '<span class="thumb"><canvas width="240" height="300"></canvas></span>' +
        '<span class="cname"></span><span class="cdesc"></span>';
      const hi = (window.HKI18N.heroes[c.id] || {})[lang] || {};
      b.querySelector('.cname').textContent = hi.name || c.name;
      b.querySelector('.cdesc').textContent = hi.line || c.line;
      paintHero(b.querySelector('canvas'), c.id);
      b.addEventListener('click', () => {
        state.hero = c.id; film = null;
        row.querySelectorAll('.card').forEach((x) => x.classList.toggle('sel', x === b));
      });
      row.appendChild(b);
    });
  }

  function buildWorlds() {
    const row = document.getElementById('worldRow');
    row.innerHTML = '';
    Object.values(A.WORLDS).forEach((wd) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'card' + (wd.id === state.world ? ' sel' : '');
      b.innerHTML = '<span class="thumb"><canvas width="240" height="150" data-world="' + wd.id + '"></canvas></span>' +
        '<span class="cname"></span>';
      b.querySelector('.cname').textContent = window.HKI18N.worlds[wd.id][lang];
      paintWorld(b.querySelector('canvas'), wd.id);
      b.addEventListener('click', () => {
        state.world = wd.id; film = null;
        row.querySelectorAll('.card').forEach((x) => x.classList.toggle('sel', x === b));
      });
      row.appendChild(b);
    });
  }

  function buildLooks() {
    const row = document.getElementById('lookRow');
    row.innerHTML = '';
    Object.values(A.LOOKS).forEach((lk) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'card' + (lk.id === state.look ? ' sel' : '');
      const sw = document.createElement('span');
      sw.className = 'swatch';
      sw.style.background = 'linear-gradient(' + lk.sky[0] + ',' + lk.sky[1] + ',' + lk.sky[2] + ')';
      const sun = document.createElement('i');
      sun.style.background = lk.sun;
      sw.appendChild(sun);
      b.appendChild(sw);
      const nm = document.createElement('span');
      nm.className = 'cname';
      nm.textContent = window.HKI18N.looks[lk.id][lang];
      b.appendChild(nm);
      b.addEventListener('click', () => {
        state.look = lk.id; film = null;
        row.querySelectorAll('.card').forEach((x) => x.classList.toggle('sel', x === b));
        repaintWorldThumbs();
      });
      row.appendChild(b);
    });
  }

  function applyLang() {
    const t = T();
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = t.title;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (t[k] != null) el.textContent = t[k];
    });
    const lb = document.getElementById('langBtn');
    if (lb) lb.textContent = t.langBtn;
    buildHeroes(); buildWorlds(); buildLooks();
    film = null;
    if (!player.hidden) closePlayer();
    loadSound();
  }

  function renderPoster() {
    if (!ready || !S.getManifest()) return;
    film = null;
    const f = F.buildFilm(state, S.getManifest(), lang);
    F.render(ctx, f, 1.2, W, H);
  }

  let soundToken = 0;
  async function loadSound() {
    const token = ++soundToken;
    ready = false;
    makeBtn.disabled = true;
    try {
      await S.load(MANIFEST[lang] || MANIFEST.ar);
      await S.decodeAll();
      if (token === soundToken) { ready = true; makeBtn.disabled = false; if (player.hidden) renderPoster(); }
    } catch (e) {
      if (token === soundToken) { ready = true; makeBtn.disabled = false; if (player.hidden) renderPoster(); }
    }
  }

  /* ---------- التشغيل ---------- */
  function stopAll() {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (resolvePlay) { const r = resolvePlay; resolvePlay = null; r(); }
    S.musicStop();
  }

  function playFromStart() {
    stopAll();
    const f = film || (film = F.buildFilm(state, S.getManifest(), lang));
    spoken = new Set();
    S.ensure();
    S.musicStart(0.26);
    const t0 = performance.now();
    return new Promise((resolve) => {
      resolvePlay = resolve;
      const step = () => {
        const t = (performance.now() - t0) / 1000;
        F.render(ctx, f, Math.min(t, f.duration), W, H);
        progress.style.width = Math.min(100, (t / f.duration) * 100) + '%';
        f.lines.forEach((line, i) => {
          if (!spoken.has(i) && t >= line.t) { spoken.add(i); S.play(line.key); }
        });
        if (t >= f.duration) {
          raf = 0;
          S.musicStop();
          progress.style.width = '100%';
          if (resolvePlay) { const r = resolvePlay; resolvePlay = null; r(); }
          return;
        }
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
  }

  function openPlayer() {
    if (!ready) return;
    film = F.buildFilm(state, S.getManifest(), lang);
    const hn = ((window.HKI18N.heroes[film.hero.id] || {})[lang] || {}).name || film.hero.name;
    filmTitle.textContent = T().filmTitle(hn, film.place);
    hint.textContent = T().hint;
    player.hidden = false;
    document.body.classList.add('locked');
    progress.style.width = '0%';
    S.ensure();
    playFromStart();
  }

  function closePlayer() {
    stopAll();
    player.hidden = true;
    document.body.classList.remove('locked');
    progress.style.width = '0%';
  }

  async function download() {
    if (busy || !ready) return;
    busy = true;
    dlBtn.disabled = true;
    stopAll();
    hint.textContent = T().recording;
    await new Promise((r) => setTimeout(r, 150));
    try {
      const f = film || (film = F.buildFilm(state, S.getManifest(), lang));
      const blob = await window.HKExport.record(stage, () => playFromStart(), f.duration);
      const ext = window.HKExport.ext(blob.type);
      window.HKExport.save(blob, 'hikayat-' + state.hero + '-' + state.world + '.' + ext);
      hint.textContent = T().saved;
    } catch (e) {
      hint.textContent = T().noRec;
    }
    busy = false;
    dlBtn.disabled = false;
  }

  /* ---------- ربط ---------- */
  buildHeroes();
  buildWorlds();
  buildLooks();
  document.documentElement.lang = lang;
  document.documentElement.dir = T().dir;

  const lb = document.getElementById('langBtn');
  if (lb) lb.addEventListener('click', () => {
    const idx = LANGS.indexOf(lang);
    lang = LANGS[(idx + 1) % LANGS.length];
    try { localStorage.setItem('hk-lang', lang); } catch (e) {}
    applyLang();
  });

  makeBtn.addEventListener('click', openPlayer);
  document.getElementById('replayBtn').addEventListener('click', () => { if (ready) playFromStart(); });
  document.getElementById('againBtn').addEventListener('click', closePlayer);
  document.getElementById('closeBtn').addEventListener('click', closePlayer);
  dlBtn.addEventListener('click', download);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !player.hidden) closePlayer(); });

  if (document.fonts && document.fonts.load) {
    try { document.fonts.load('700 40px Cairo'); document.fonts.load('800 46px Cairo'); } catch (e) {}
  }

  const first = F.buildFilm(state, { clips: {
    'najm-garden-1': { dur: 4.4, text: 'نجم كان ماشي في حديقة المدرسة في يوم جميل.', words: [] },
    'garden-2': { dur: 4.7, text: 'لقى تحت الشجرة عصفورة صغيرة، ريشها بيتلمع.', words: [] },
    'garden-3': { dur: 4.5, text: 'رفعها بإيده، ورجّعها لعشها فوق الشجرة.', words: [] },
    'garden-4': { dur: 3.8, text: 'الحكاية الحلوة بتبدأ بخطوة صغيرة!', words: [] }
  } });
  F.render(ctx, first, 1.2, W, H);

  loadSound();

  /* للاختبار والمراجعة */
  window.HK = {
    state,
    set(s) { Object.assign(state, s); film = null; },
    renderAt(t) { const f = film || (film = F.buildFilm(state, S.getManifest(), lang)); F.render(ctx, f, t, W, H); return f; },
    film() { return film || (film = F.buildFilm(state, S.getManifest(), lang)); },
    open: openPlayer,
    play: () => playFromStart(),
    exportFilm: download,
    stop: stopAll,
    lang: () => lang,
    setLang(l) { lang = l; applyLang(); },
    still(heroId) {
      stopAll();
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#FFF7E8'); g.addColorStop(1, '#E6F3FF');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      A.drawKid(ctx, A.CAST[heroId || state.hero], {
        x: W / 2, y: H * 0.92, s: H / 1280 * 2.1, bob: 0,
        armL: { a1: -0.20, a2: 0.18 }, armR: { a1: 0.20, a2: 0.18 },
        legL: { a1: 0.04, a2: 0.04 }, legR: { a1: -0.04, a2: 0.04 },
        mouth: 0.06, face: 'neutral', blink: 0, eyeOpen: 1
      });
      return 'ok';
    },
    isReady: () => ready
  };
})();
