/* حكايتي — الصوت: صوت الجهاز العربي (مجاني وأوفلاين) */
window.HKVoice = (function () {
  let voices = [];
  let arVoice = null;
  let muted = false;

  function refresh() {
    if (!window.speechSynthesis) return;
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
    const ar = voices.filter((v) => /^ar\b/i.test(v.lang || ''));
    arVoice =
      ar.find((v) => /ar[-_]EG/i.test(v.lang)) ||
      ar.find((v) => /ar[-_]SA/i.test(v.lang)) ||
      ar[0] || null;
  }
  if (window.speechSynthesis) {
    refresh();
    try { window.speechSynthesis.onvoiceschanged = refresh; } catch (e) {}
    setTimeout(refresh, 300);
    setTimeout(refresh, 1200);
  }

  function speak(text, opts) {
    if (!window.speechSynthesis || muted) return null;
    const o = opts || {};
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = arVoice ? arVoice.lang : 'ar-EG';
      if (arVoice) u.voice = arVoice;
      u.rate = o.rate || 0.94;
      u.pitch = o.pitch || 1.06;
      u.volume = 1;
      if (o.onstart) u.onstart = o.onstart;
      if (o.onend) u.onend = o.onend;
      window.speechSynthesis.speak(u);
      return u;
    } catch (e) { return null; }
  }

  function cancel() {
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }

  function hasVoice() { return !!arVoice; }
  function setMuted(m) { muted = !!m; if (m) cancel(); }
  function isMuted() { return muted; }

  return { speak, cancel, hasVoice, refresh, setMuted, isMuted };
})();
