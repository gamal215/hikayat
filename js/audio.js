/* حكايتي — الموسيقى: بتتولد في المتصفح (ويب أوديو)، من غير أي ملف صوتي */
window.HKAudio = (function () {
  let ctx = null, master = null, expDest = null, timer = null, step = 0, nextTime = 0, on = false;
  const NOTE = 0.30;
  const PATTERN = [0, 4, 7, 4, 2, 5, 9, 5, 0, 4, 7, 9, 7, 4, 2, 0];
  const BASS = [0, 0, 2, 2, 0, 0, 4, 4];
  const ROOT = 261.63;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }

  function freq(semi) { return ROOT * Math.pow(2, semi / 12); }

  function tone(f, at, dur, gain, type) {
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(master);
    o.start(at); o.stop(at + dur + 0.05);
  }

  function schedule() {
    if (!ctx || !on) return;
    const now = ctx.currentTime;
    if (nextTime < now) nextTime = now + 0.06;
    while (nextTime < now + 0.5) {
      const s = step % 16;
      tone(freq(PATTERN[s] + 12), nextTime, 0.34, 0.22, 'triangle');
      if (s % 4 === 0) tone(freq(BASS[(step / 4 | 0) % 8] - 12), nextTime, 0.5, 0.18, 'sine');
      if (s % 8 === 4) tone(freq(PATTERN[s] + 24), nextTime, 0.22, 0.07, 'sine');
      nextTime += NOTE;
      step++;
    }
  }

  function start() {
    if (!ensure()) return;
    on = true; step = 0; nextTime = ctx.currentTime + 0.05;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.85, ctx.currentTime + 0.8);
    if (!timer) timer = setInterval(schedule, 120);
    schedule();
  }

  function stop() {
    on = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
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
    tone(freq(12), t, 0.4, 0.10, 'sine');
    tone(freq(16), t + 0.1, 0.5, 0.09, 'sine');
    tone(freq(19), t + 0.2, 0.7, 0.08, 'sine');
  }

  return { start, stop, exportNode, detachExport, chime, ensure };
})();
