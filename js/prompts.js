/* حكايتي — مكتبة برومبتات المشاهد (مبنية على دليل A Mango Tree + المشهد المرجعي) */
window.HKPROMPT = (function () {
  var STYLE = 'semi-realistic 3D animated short film, Pixar-like character design with soft textures, warm late-afternoon lighting, matching the exact render style and materials of the reference scene';

  var RULES = [
    'توليد واحد = لقطة واحدة.',
    '«He never looks at the camera» أول سطر وآخر سطر.',
    'إحساس واحد مكتوب في أول سطر.',
    'عدد الأشياء ثابت ومكتوب (طفل واحد، شيء واحد).',
    'البق مقفول: مابيتكلمش ومابيفتحش بقّه.',
    'الممنوعات بالاسم في EXCLUSIONS.',
    'كاميرا ثابتة أو حركة واحدة بطيئة.'
  ];

  var TEMPLATES = [
    {
      id: 'discovery',
      ar: 'اكتشاف', en: 'Discovery',
      feeling: 'a small discovery — quiet, tender, curious. Not fear, not comedy',
      beat: 'the child walks in slowly, stops, tilts their head down, and their eyes widen slightly',
      prop: 'one small thing on the ground',
      camera: 'locked wide shot at child height, then one slow small push-in at eye level',
      performance: 'everything is small and careful: a pause and a tilt of the head, never a shock. He does not run, jump or gasp',
      sound: 'soft afternoon breeze moving the leaves, quiet grass under his sneakers',
      exclusions: 'no birds anywhere, the sky is completely empty, no other children, no adults, no cars, no dogs or cats, no text, no subtitles, no signs, no logos, no visible film equipment'
    },
    {
      id: 'waiting',
      ar: 'انتظار', en: 'Waiting',
      feeling: 'patient waiting — a little bored, a little hopeful',
      beat: 'the child sits still and waits, swings one foot, looks down the path, then settles again',
      prop: 'one empty bench or one low stone to sit on',
      camera: 'locked medium shot, the child small in the frame, nothing moves in the background',
      performance: 'small idle movements only: a swinging foot, a slow blink, hands folded. No pacing, no sighing, no looking at the camera',
      sound: 'a distant bicycle bell, leaves moving, a very quiet hum from the child',
      exclusions: 'no other people, no clock, no phone, no watch on screen, no text, no subtitles, no signs, no animals, no visible film equipment'
    },
    {
      id: 'chase',
      ar: 'مطاردة', en: 'Chase',
      feeling: 'playful chase — fast, light, safe. Nobody is in danger and nobody is caught',
      beat: 'the child runs across the frame chasing one rolling thing, misses it, and laughs with a closed mouth',
      prop: 'one small round thing rolling ahead (a ball or a paper pinwheel)',
      camera: 'one tracking shot that follows the child left to right, then stops as the child stops. No shake, no whip pans',
      performance: 'light and bouncy, but small: short steps, arms close to the body, a closed-mouth laugh. He never looks at the camera',
      sound: 'quick soft footsteps on grass, the light roll of the thing, one short breath',
      exclusions: 'no danger, no falling, no other children, no adults, no dogs, no cars, no text, no subtitles, no signs, no visible film equipment'
    },
    {
      id: 'meeting',
      ar: 'صدفة', en: 'A chance meeting',
      feeling: 'a lucky meeting — surprise held back, then warmth',
      beat: 'the child turns a corner and stops: one small animal is there, looking back at them',
      prop: 'one small animal, sitting still',
      camera: 'locked shot from behind the child, then one very slow tilt down to the animal',
      performance: 'the child freezes mid-step, shoulders drop, hands open slowly. No reaching, no grabbing, no sudden movement',
      sound: 'one small rustle, a quiet breath, distant birds far away',
      exclusions: 'no second animal, no other people, no adults, no cars, no text, no subtitles, no signs, no cages, no visible film equipment'
    },
    {
      id: 'ending',
      ar: 'قفلة', en: 'Closing beat',
      feeling: 'a quiet ending — warm, settled, no triumph',
      beat: 'the child stands still, hands open at the chest, and looks up. Hold on him, then cut before the smile',
      prop: 'nothing in the hands — open palms only',
      camera: 'locked wide shot, the same framing as the first shot of the film, held to the last frame',
      performance: 'complete stillness except one slow breath. He does not wave, does not jump, does not look at the camera',
      sound: 'wind in the leaves, then quiet. No music, no voices',
      exclusions: 'no celebration, no jumping, no confetti, no other people, no text, no subtitles, no signs, no logos, no visible film equipment'
    }
  ];

  function tpl(id) {
    for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].id === id) return TEMPLATES[i];
    return TEMPLATES[0];
  }

  /* برومبت كامل للقطة واحدة، بنفس ترتيب المشهد المرجعي */
  function buildPrompt(id, ctx) {
    var t = tpl(id);
    ctx = ctx || {};
    var who = ctx.character || 'about 9 years old, dark spiky hair, big expressive eyes, blue t-shirt, navy shorts, white sneakers';
    var where = ctx.location || 'a school garden: a light brick school building with a dark roof band, a low green hedge, one big tree with a thick trunk, a dirt path with flat stones, small flowers in the grass';
    var light = ctx.light || 'warm late-afternoon sun from frame right, long soft shadows, leaf shadows on the ground';
    var sec = ctx.seconds || 8;
    var beat = ctx.beat || t.beat;
    var prop = ctx.prop || t.prop;

    return [
      sec + ' seconds, 9:16 vertical, ' + STYLE + '.',
      'Tone: ' + t.feeling + '. He never looks at the camera.',
      '',
      'LOCATION: ' + where + '. ' + light + '.',
      'THE CHILD: ' + who + '.',
      'THE ONE THING: ' + prop + ' — exactly one, nothing else of its kind in frame.',
      '',
      'SHOT (one shot only, no cut): ' + beat + '.',
      '',
      'CAMERA: ' + t.camera + '.',
      'PERFORMANCE: ' + t.performance + '.',
      'SILENCE RULE: his mouth stays closed the whole shot. He never speaks, mouths words or makes any vocal sound. All acting is through eyes, hands and body only.',
      'STAGING: he stays on the same spot of ground the whole shot and never leaves the frame.',
      'SOUND: ' + t.sound + '. No music, no dialogue, no voices.',
      'EXCLUSIONS: ' + t.exclusions + '.',
      'He never looks at the camera.'
    ].join('\n');
  }

  return { STYLE: STYLE, RULES: RULES, TEMPLATES: TEMPLATES, tpl: tpl, buildPrompt: buildPrompt };
})();
