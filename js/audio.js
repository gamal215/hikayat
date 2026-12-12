/* حكايتي — الصوت: مقاطع صوت عربي حقيقية + موسيقى بتتولد في المتصفح */
window.HKSound = (function () {
  let ctx = null, master = null, musicGain = null, voiceGain = null, expDest = null;
  let manifest = null, buffers = {}, musicOn = false, timer = null, step = 0, nextTime = 0;
  const NOTE = 0.30;
  const PATTERN = [0, 4, 7, 4, 2, 5, 9, 5, 0, 4, 7, 9, 7, 4, 2, 0];
  const BASS = [0, 0, 2, 2, 0, 0, 4, 4];
  const ROOT = 261.63;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
      voiceGain = ctx.createGain(); voiceGain.gain.value = 0.95; voiceGain.connect(master);
      musicGain = ctx.createGain(); musicGain.gain.value = 0.0001; musicGain.connect(master);
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }

  let manifestDir = 'audio/';
  async function load(url) {
    const r = await fetch(url || 'audio/manifest.json');
    manifest = await r.json();
    manifestDir = (url || 'audio/manifest.json').replace(/[^/]*$/, '');
    return manifest;
  }

  async function decodeAll() {
    if (!ensure() || !manifest) return;
    const keys = Object.keys(manifest.clips);
    await Promise.all(keys.map(async (k) => {
      try {
        const res = await fetch(manifestDir + manifest.clips[k].file);
        const buf = await res.arrayBuffer();
        buffers[k] = await new Promise((ok, bad) => {
          const p = ctx.decodeAudioData(buf, ok, bad);
          if (p && p.then) p.then(ok, bad);
        });
      } catch (e) {}
    }));
    return buffers;
  }

  function has(key) { return !!buffers[key]; }
  function getManifest() { return manifest; }

  function play(key) {
    if (!ensure() || !buffers[key]) return null;
    const src = ctx.createBufferSource();
    src.buffer = buffers[key];
    src.connect(voiceGain);
    src.start();
    return src;
  }

  function freq(semi) { return ROOT * Math.pow(2, semi / 12); }

  function tone(f, at, dur, gain, type, dest) {
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(dest || musicGain);
    o.start(at); o.stop(at + dur + 0.05);
  }

  function schedule() {
    if (!ctx || !musicOn) return;
    const now = ctx.currentTime;
    if (nextTime < now) nextTime = now + 0.06;
    while (nextTime < now + 0.5) {
      const s = step % 16;
      tone(freq(PATTERN[s] + 12), nextTime, 0.34, 0.30, 'triangle');
      if (s % 4 === 0) tone(freq(BASS[(step / 4 | 0) % 8] - 12), nextTime, 0.55, 0.24, 'sine');
      if (s % 8 === 4) tone(freq(PATTERN[s] + 24), nextTime, 0.22, 0.09, 'sine');
      nextTime += NOTE;
      step++;
    }
  }

  function musicStart(level) {
    if (!ensure()) return;
    musicOn = true; step = 0; nextTime = ctx.currentTime + 0.05;
    musicGain.gain.cancelScheduledValues(ctx.currentTime);
    musicGain.gain.setValueAtTime(musicGain.gain.value, ctx.currentTime);
    musicGain.gain.linearRampToValueAtTime(level == null ? 0.30 : level, ctx.currentTime + 1.2);
    if (!timer) timer = setInterval(schedule, 120);
    schedule();
  }

  function musicStop() {
    musicOn = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (ctx && musicGain) {
      musicGain.gain.cancelScheduledValues(ctx.currentTime);
      musicGain.gain.setValueAtTime(musicGain.gain.value, ctx.currentTime);
      musicGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
    }
  }

  function exportNode() {
    if (!ensure()) return null;
    if (!expDest) expDest = ctx.createMediaStreamDestination();
    try { master.connect(expDest); } catch (e) {}
    return expDest;
  }
  function detachExport() {
    if (expDest && master) { try { master.disconnect(expDest); } catch (e) {} }
  }
  function chime() {
    if (!ensure()) return;
    const t = ctx.currentTime;
    tone(freq(12), t, 0.4, 0.20, 'sine', voiceGain);
    tone(freq(16), t + 0.1, 0.5, 0.18, 'sine', voiceGain);
    tone(freq(19), t + 0.2, 0.7, 0.16, 'sine', voiceGain);
  }

  return { ensure, load, decodeAll, play, has, getManifest, musicStart, musicStop, exportNode, detachExport, chime };
})();
