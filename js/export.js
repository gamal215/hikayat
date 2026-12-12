/* حكايتي — التصدير: تسجيل الفيلم من المتصفح نفسه (MediaRecorder) */
window.HKExport = (function () {
  function pickMime() {
    const list = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1.4D401E,mp4a.40.2',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4'
    ];
    if (!window.MediaRecorder) return null;
    for (const m of list) {
      try { if (MediaRecorder.isTypeSupported(m)) return m; } catch (e) {}
    }
    return '';
  }

  function ext(mime) {
    return /mp4/i.test(mime || '') ? 'mp4' : 'webm';
  }

  async function record(canvas, runPlayback, seconds, onTick) {
    const mime = pickMime();
    if (mime === null || !canvas.captureStream) throw new Error('no-recorder');
    const stream = canvas.captureStream(30);
    let dest = null;
    try {
      dest = window.HKSound.exportNode();
      if (dest) dest.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
    } catch (e) {}
    const opts = { videoBitsPerSecond: 5000000 };
    if (mime) opts.mimeType = mime;
    let rec;
    try { rec = new MediaRecorder(stream, opts); }
    catch (e) { rec = new MediaRecorder(stream); }

    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    const stopped = new Promise((res) => { rec.onstop = res; });
    rec.start(200);
    try {
      await runPlayback(seconds, onTick);
    } finally {
      if (rec.state !== 'inactive') rec.stop();
      await stopped;
      try { window.HKSound.detachExport(); } catch (e) {}
      try { stream.getTracks().forEach((t) => t.stop()); } catch (e) {}
    }
    return new Blob(chunks, { type: mime || 'video/webm' });
  }

  function save(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }, 800);
    return url;
  }

  return { record, save, pickMime, ext };
})();
