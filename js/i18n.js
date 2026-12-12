/* حكايتي — نصوص الموقع والحكايات بلغتين */
window.HKI18N = {
  ar: {
    dir: 'rtl',
    title: 'حكايتي — اعمل حكايتك الكرتونية',
    brand: 'حكايتي',
    head: 'اختار، وخلّي حكايتك تتحوّل فيلم كرتون',
    lead: 'بطل، ومكان، وشكل. وبعدها فيلم قصير بيتكلم ويحكي، والكلمات مكتوبة على الشاشة.',
    s1: 'مين بطل الحكاية؟',
    s2: 'الحكاية فين؟',
    s3: 'شكل الحكاية إيه؟',
    cta: 'اعمل الفيلم',
    fine: 'كل حاجة بتتعمل على جهازك. مفيش تحميل، ومفيش دفع.',
    hint: 'دوس «نزّل الفيلم» لو عايز تحتفظ بيه — الكلمات والصوت جواه.',
    dl: 'نزّل الفيلم',
    replay: 'شغّل تاني',
    again: 'حكاية تانية',
    wordLabel: 'كلمة من الحكاية',
    endTitle: 'حكايتي',
    copyright: '© جمال أيمن',
    loading: 'بنجهّز الصوت…',
    recording: 'بنسجل الفيلم… سيبه شغال لحد ما يخلص.',
    saved: 'الفيلم نزل على جهازك — الكلمات والصوت جواه.',
    noRec: 'المتصفح ده مش بيسجل فيديو. جرّب من كروم على الكمبيوتر أو الموبايل.',
    filmTitle: (h, p) => 'حكاية ' + h + ' — ' + p,
    langBtn: 'English',
    n1: '١', n2: '٢', n3: '٣',
    freeK: 'مجاني', freeT: 'حكاية على الصفحة',
    freeB: 'اختار بطل ومكان وشكل، وفيلم قصير بيتعمل على جهازك في دقيقة. من غير حساب ومن غير دفع.',
    freeNow: 'إنت هنا',
    premK: 'مدفوع', premT: 'فيلم بمستوى السينما',
    premB: 'فيلم ٣٠–٦٠ ثانية بإضاءة سينمائية وراوي دافي، بيتعمل لك بالطلب.',
    premCta: 'شوف الباقات (بالإنجليزي) ←'
  },
  en: {
    dir: 'ltr',
    title: 'Hekayti — make your own cartoon film',
    brand: 'Hekayti',
    head: 'Pick a hero, a place and a mood. Then watch your story become a little film.',
    lead: 'Choose who it is about, where it happens, and how the light looks. The film talks, and the words show on screen.',
    s1: 'Who is the story about?',
    s2: 'Where does it happen?',
    s3: 'How does it look?',
    cta: 'Make the film',
    fine: 'Everything happens on your device. Nothing to download, nothing to pay.',
    hint: 'Tap “Download the film” to keep it. The voice and the words are inside.',
    dl: 'Download the film',
    replay: 'Play again',
    again: 'Another story',
    wordLabel: 'A word from the story',
    endTitle: 'Hekayti',
    copyright: '© Gamal Ayman',
    loading: 'Getting the voice ready…',
    recording: 'Recording the film. Keep this open until it finishes.',
    saved: 'The film is on your device. The voice and words are inside.',
    noRec: 'This browser cannot record video. Try Chrome on a computer or an Android phone.',
    filmTitle: (h, p) => h + ' — ' + p,
    langBtn: 'العربية',
    n1: '1', n2: '2', n3: '3',
    freeK: 'Free', freeT: 'A story on the page',
    freeB: 'Pick a hero, a place and a mood, and a short film is made on your device in a minute. No account, no payment.',
    freeNow: 'You are here',
    premK: 'Premium', premT: 'A film made for you',
    premB: 'A 30 to 60 second film with cinematic light and a warm narrator, made to order.',
    premCta: 'See the packages →'
  }
};

window.HKI18N.heroes = {
  najm: { ar: { name: 'نجم', line: 'بيحب الكتب والمغامرات' }, en: { name: 'Najm', line: 'loves books and adventures' } },
  nouri: { ar: { name: 'نوري', line: 'بتحب ترسم وتلوّن' }, en: { name: 'Nouri', line: 'loves to draw and colour' } },
  salma: { ar: { name: 'سلمى', line: 'بتكتب كل حاجة في الكشكول' }, en: { name: 'Salma', line: 'writes everything in her notebook' } }
};

window.HKI18N.worlds = {
  garden: { ar: 'حديقة المدرسة', en: 'The school garden' },
  class: { ar: 'الفصل', en: 'The classroom' },
  home: { ar: 'البيت', en: 'At home' }
};

window.HKI18N.looks = {
  day: { ar: 'نهار دافي', en: 'Warm day' },
  sunset: { ar: 'غروب', en: 'Sunset' },
  night: { ar: 'ليل مقمر', en: 'Moonlit night' }
};

/* الحكايات: كل مشهد إحساس واحد */
window.HKI18N.stories = {
  garden: {
    ar: {
      feeling: 'اكتشاف وحنية',
      lines: [
        '{n} كان ماشي في حديقة المدرسة في يوم جميل.',
        'لقى تحت الشجرة عصفورة صغيرة، ريشها بيتلمع.',
        'رفعها بإيده، ورجّعها لعشها فوق الشجرة.',
        'الحكاية الحلوة بتبدأ بخطوة صغيرة!'
      ],
      words: [
        { word: 'بتلمع', meaning: 'نورها بيبان من بعيد' },
        { word: 'رجّعها', meaning: 'ودّاها مكانها تاني' },
        { word: 'خطوة', meaning: 'أول حاجة بنعملها' }
      ]
    },
    en: {
      feeling: 'a small discovery, told gently',
      lines: [
        '{n} went for a walk in the school garden on a sunny morning.',
        'Under the big tree, he found a tiny bird with a shiny feather.',
        'He lifted it gently, and set it back in its nest.',
        'A small kindness can start a big story!'
      ],
      words: [
        { word: 'shiny', meaning: 'light bounces off it' },
        { word: 'gently', meaning: 'with soft, careful hands' },
        { word: 'kindness', meaning: 'being kind for no reason' }
      ]
    }
  },
  class: {
    ar: {
      feeling: 'اكتشاف واهتمام',
      lines: [
        '{n} كان قاعد في الفصل بيذاكر مع أصحابه.',
        'لقى على المكتب قلم جميل، حد سابه ونسيه.',
        'سأل أصحابه، ورجّع القلم لصاحبه.',
        'الحكاية الحلوة بتبدأ بخطوة صغيرة!'
      ],
      words: [
        { word: 'منسي', meaning: 'حد سابه ونَسِيَه' },
        { word: 'سأل', meaning: 'قال بصوت عالي عشان يعرف' },
        { word: 'خطوة', meaning: 'أول حاجة بنعملها' }
      ]
    },
    en: {
      feeling: 'curiosity, then doing the right thing',
      lines: [
        '{n} sat in class, studying with his friends.',
        'On the desk he found a lovely pen that someone had left behind.',
        'He asked his friends, and gave the pen back to its owner.',
        'A small kindness can start a big story!'
      ],
      words: [
        { word: 'left behind', meaning: 'forgotten by someone' },
        { word: 'owner', meaning: 'the person it belongs to' },
        { word: 'kindness', meaning: 'being kind for no reason' }
      ]
    }
  },
  home: {
    ar: {
      feeling: 'هدوء وحنية',
      lines: [
        '{n} كان قاعد في البيت في يوم هادي.',
        'سمع صوت صغير جوه البيت، صوت قطة خايفة.',
        'قرّب منها بهدوء، وحضنها لحد ما بقت مطمنة.',
        'الحكاية الحلوة بتبدأ بخطوة صغيرة!'
      ],
      words: [
        { word: 'هادي', meaning: 'مفيش صوت ولا دوشة' },
        { word: 'بهـدوء', meaning: 'من غير عَجَل ولا خوف' },
        { word: 'خطوة', meaning: 'أول حاجة بنعملها' }
      ]
    },
    en: {
      feeling: 'quiet, then safe',
      lines: [
        '{n} was at home on a quiet evening.',
        'He heard a tiny sound. A little cat, hiding and scared.',
        'He moved closer slowly, and held it until it felt safe.',
        'A small kindness can start a big story!'
      ],
      words: [
        { word: 'quiet', meaning: 'almost no sound at all' },
        { word: 'slowly', meaning: 'not rushing, not fast' },
        { word: 'kindness', meaning: 'being kind for no reason' }
      ]
    }
  }
};
