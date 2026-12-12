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
    langBtn: 'Русский',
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
        { word: 'بترعش', meaning: 'بتترعش من الخوف أو البرد' },
        { word: 'حنية', meaning: 'إحساس رقيق في القلب' },
        { word: 'السما', meaning: 'مكان الطيور الحقيقي' }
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
        { word: 'دوّر', meaning: 'فتّش ورا حاجة ضايعة' },
        { word: 'رجّع', meaning: 'ودّى الحاجة لصاحبها' },
        { word: 'صاحب', meaning: 'اللي بينك وبينه محبة' }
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
        { word: 'مختبية', meaning: 'مستخبية عشان خايفة' },
        { word: 'مسافة', meaning: 'سبت لها مكان من غير ما أقرّب' },
        { word: 'العيلة', meaning: 'الناس اللي بتحبك' }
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

/* ================= روسي (ru) ================= */
window.HKI18N.ru = {
  dir: 'ltr',
  title: 'Hekayti — сделай свой маленький фильм',
  brand: 'Hekayti',
  head: 'Выбери героя, место и свет — и история станет маленьким фильмом.',
  lead: 'Сначала кто, потом где, потом как выглядит свет. Фильм говорит, а слова появляются на экране.',
  s1: 'О ком история?',
  s2: 'Где это происходит?',
  s3: 'Как это выглядит?',
  cta: 'Сделать фильм',
  fine: 'Всё происходит на твоём устройстве. Ничего скачивать и платить не нужно.',
  hint: 'Нажми «Скачать фильм», чтобы сохранить его. Голос и слова внутри.',
  dl: 'Скачать фильм',
  replay: 'Смотреть снова',
  again: 'Другая история',
  wordLabel: 'Слово из истории',
  endTitle: 'Hekayti',
  copyright: '© Gamal Ayman',
  loading: 'Готовим голос…',
  recording: 'Записываем фильм. Не закрывай вкладку, пока он не закончится.',
  saved: 'Фильм сохранён на твоём устройстве — голос и слова внутри.',
  noRec: 'Этот браузер не записывает видео. Попробуй Chrome на компьютере или телефоне.',
  filmTitle: function (h, p) { return h + ' — ' + p; },
  langBtn: 'العربية',
  n1: '1', n2: '2', n3: '3',
  freeK: 'Бесплатно', freeT: 'История на странице',
  freeB: 'Выбери героя, место и настроение — короткий фильм соберётся на твоём устройстве за минуту. Без аккаунта и без оплаты.',
  freeNow: 'Ты здесь',
  premK: 'Платно', premT: 'Фильм на заказ',
  premB: 'Фильм на 30–60 секунд с киношным светом и тёплым голосом рассказчика.',
  premCta: 'Смотреть пакеты (на английском) →'
};

window.HKI18N.heroes.najm.ru = { name: 'Наджм', line: 'любит книги и приключения' };
window.HKI18N.heroes.nouri.ru = { name: 'Нури', line: 'любит рисовать и раскрашивать' };
window.HKI18N.heroes.salma.ru = { name: 'Сальма', line: 'записывает всё в тетрадку' };

window.HKI18N.worlds.garden.ru = 'Школьный сад';
window.HKI18N.worlds.class.ru = 'Класс';
window.HKI18N.worlds.home.ru = 'Дом';

window.HKI18N.looks.day.ru = 'Тёплое утро';
window.HKI18N.looks.sunset.ru = 'Закат';
window.HKI18N.looks.night.ru = 'Лунная ночь';

window.HKI18N.stories.garden.ru = {
  feeling: 'маленькое открытие, бережно',
  lines: [
    '{n} шёл по школьному саду тёплым утром.',
    'Под большим деревом он нашёл маленькую птичку с блестящим пёрышком.',
    'Он осторожно поднял её и вернул в гнездо.',
    'Маленькая доброта начинает большую историю!'
  ],
  words: [
    { word: 'блестящий', meaning: 'от него отражается свет' },
    { word: 'бережно', meaning: 'мягкими, осторожными руками' },
    { word: 'доброта', meaning: 'когда помогаешь просто так' }
  ]
};

window.HKI18N.stories.class.ru = {
  feeling: 'любопытство, а потом правильный поступок',
  lines: [
    '{n} сидел на уроке вместе с друзьями.',
    'На столе он нашёл красивую ручку, которую кто-то забыл.',
    'Он спросил друзей и вернул ручку хозяину.',
    'Маленькая доброта начинает большую историю!'
  ],
  words: [
    { word: 'забытая', meaning: 'её оставили и не вспомнили' },
    { word: 'хозяин', meaning: 'тот, кому она принадлежит' },
    { word: 'доброта', meaning: 'когда помогаешь просто так' }
  ]
};

window.HKI18N.stories.home.ru = {
  feeling: 'тихо, а потом безопасно',
  lines: [
    '{n} был дома тихим вечером.',
    'Он услышал тихий звук. Маленький котёнок спрятался и испугался.',
    'Он подошёл медленно и держал его, пока тот не успокоился.',
    'Маленькая доброта начинает большую историю!'
  ],
  words: [
    { word: 'тихий', meaning: 'без шума и суеты' },
    { word: 'медленно', meaning: 'без спешки' },
    { word: 'забота', meaning: 'быть рядом, когда страшно' }
  ]
};

/* ================= فرنسي (fr) ================= */
window.HKI18N.fr = {
  dir: "ltr",
  title: "Hekayti — crée ton petit film",
  brand: "Hekayti",
  head: "Choisis un héros, un endroit et une lumière : ton histoire devient un petit film.",
  lead: "D'abord qui, ensuite où, puis la lumière. Le film parle, et les mots s'affichent à l'écran.",
  s1: "Qui vit l'histoire ?",
  s2: "Où ça se passe ?",
  s3: "Quelle lumière ?",
  cta: "Faire le film",
  fine: "Tout se passe sur ton appareil. Rien à télécharger, rien à payer.",
  hint: "Touche « Télécharger le film » pour le garder. La voix et les mots sont dedans.",
  dl: "Télécharger le film",
  replay: "Revoir",
  again: "Une autre histoire",
  wordLabel: "Un mot de l'histoire",
  endTitle: "Hekayti",
  copyright: "© Gamal Ayman",
  loading: "On prépare la voix…",
  recording: "On enregistre le film. Garde l'onglet ouvert jusqu'à la fin.",
  saved: "Le film est sur ton appareil — la voix et les mots sont dedans.",
  noRec: "Ce navigateur n'enregistre pas la vidéo. Essaie Chrome sur ordinateur ou téléphone.",
  filmTitle: function (h, p) { return h + " — " + p; },
  langBtn: "العربية",
  n1: "1", n2: "2", n3: "3",
  freeK: "Gratuit", freeT: "Une histoire sur la page",
  freeB: "Choisis un héros, un endroit et une lumière : un petit film se crée sur ton appareil en une minute. Sans compte et sans payer.",
  freeNow: "Tu es ici",
  premK: "Payant", premT: "Un film sur commande",
  premB: "Un film de 30 à 60 secondes, avec une lumière de cinéma et une voix chaleureuse.",
  premCta: "Voir les offres (en anglais) →"
};

window.HKI18N.heroes.najm.fr = { name: "Najm", line: "aime les livres et les aventures" };
window.HKI18N.heroes.nouri.fr = { name: "Nouri", line: "aime dessiner et colorier" };
window.HKI18N.heroes.salma.fr = { name: "Salma", line: "écrit tout dans son carnet" };

window.HKI18N.worlds.garden.fr = "Le jardin de l'école";
window.HKI18N.worlds.class.fr = "La classe";
window.HKI18N.worlds.home.fr = "À la maison";

window.HKI18N.looks.day.fr = "Matin doux";
window.HKI18N.looks.sunset.fr = "Coucher de soleil";
window.HKI18N.looks.night.fr = "Nuit de lune";

window.HKI18N.stories.garden.fr = {
  feeling: "une petite découverte, tout en douceur",
  lines: [
    "{n} se promenait dans le jardin de l'école par un matin doux.",
    "Sous le grand arbre, il a trouvé un petit oiseau aux plumes brillantes.",
    "Il l'a soulevé doucement et l'a remis dans son nid.",
    "Une petite gentillesse peut commencer une grande histoire !"
  ],
  words: [
    { word: "brillantes", meaning: "la lumière s'y reflète" },
    { word: "doucement", meaning: "avec des mains très délicates" },
    { word: "gentillesse", meaning: "aider sans rien demander" }
  ]
};

window.HKI18N.stories.class.fr = {
  feeling: "la curiosité, puis le bon geste",
  lines: [
    "{n} était en classe, à travailler avec ses amis.",
    "Sur la table, il a trouvé un joli stylo que quelqu'un avait oublié.",
    "Il a demandé à ses amis, et il a rendu le stylo à son propriétaire.",
    "Une petite gentillesse peut commencer une grande histoire !"
  ],
  words: [
    { word: "oublié", meaning: "laissé là par quelqu'un" },
    { word: "propriétaire", meaning: "la personne à qui il appartient" },
    { word: "gentillesse", meaning: "aider sans rien demander" }
  ]
};

window.HKI18N.stories.home.fr = {
  feeling: "le calme, puis la sécurité",
  lines: [
    "{n} était à la maison, un soir tranquille.",
    "Il a entendu un petit bruit. Un chaton caché, un peu effrayé.",
    "Il s'est approché lentement et l'a tenu contre lui jusqu'à ce qu'il se sente en sécurité.",
    "Une petite gentillesse peut commencer une grande histoire !"
  ],
  words: [
    { word: "tranquille", meaning: "sans bruit et sans agitation" },
    { word: "lentement", meaning: "sans se presser" },
    { word: "réconfort", meaning: "être là quand on a peur" }
  ]
};

/* ================= إسباني (es) ================= */
window.HKI18N.es = {
  dir: "ltr",
  title: "Hekayti — crea tu pequeña película",
  brand: "Hekayti",
  head: "Elige un héroe, un lugar y una luz: tu historia se convierte en una pequeña película.",
  lead: "Primero quién, después dónde, y luego la luz. La película habla y las palabras aparecen en la pantalla.",
  s1: "¿De quién es la historia?",
  s2: "¿Dónde pasa?",
  s3: "¿Cómo se ve?",
  cta: "Hacer la película",
  fine: "Todo pasa en tu dispositivo. Nada que descargar y nada que pagar.",
  hint: "Toca «Descargar la película» para guardarla. La voz y las palabras van dentro.",
  dl: "Descargar la película",
  replay: "Ver otra vez",
  again: "Otra historia",
  wordLabel: "Una palabra de la historia",
  endTitle: "Hekayti",
  copyright: "© Gamal Ayman",
  loading: "Preparando la voz…",
  recording: "Grabando la película. No cierres la pestaña hasta que termine.",
  saved: "La película está en tu dispositivo: la voz y las palabras van dentro.",
  noRec: "Este navegador no graba vídeo. Prueba Chrome en ordenador o móvil.",
  filmTitle: function (h, p) { return h + " — " + p; },
  langBtn: "العربية",
  n1: "1", n2: "2", n3: "3",
  freeK: "Gratis", freeT: "Una historia en la página",
  freeB: "Elige un héroe, un lugar y una luz: una pequeña película se crea en tu dispositivo en un minuto. Sin cuenta y sin pagar.",
  freeNow: "Estás aquí",
  premK: "De pago", premT: "Una película por encargo",
  premB: "Una película de 30 a 60 segundos con luz de cine y una voz cálida.",
  premCta: "Ver los paquetes (en inglés) →"
};

window.HKI18N.heroes.najm.es = { name: "Najm", line: "le gustan los libros y las aventuras" };
window.HKI18N.heroes.nouri.es = { name: "Nouri", line: "le gusta dibujar y colorear" };
window.HKI18N.heroes.salma.es = { name: "Salma", line: "escribe todo en su cuaderno" };

window.HKI18N.worlds.garden.es = "El jardín de la escuela";
window.HKI18N.worlds.class.es = "La clase";
window.HKI18N.worlds.home.es = "En casa";

window.HKI18N.looks.day.es = "Mañana suave";
window.HKI18N.looks.sunset.es = "Atardecer";
window.HKI18N.looks.night.es = "Noche de luna";

window.HKI18N.stories.garden.es = {
  feeling: "un pequeño descubrimiento, con cuidado",
  lines: [
    "{n} paseaba por el jardín de la escuela una mañana suave.",
    "Bajo el árbol grande encontró un pajarito de plumas brillantes.",
    "Lo levantó con cuidado y lo devolvió a su nido.",
    "¡Una pequeña bondad puede empezar una gran historia!"
  ],
  words: [
    { word: "brillantes", meaning: "la luz se refleja en ellas" },
    { word: "con cuidado", meaning: "con manos muy suaves" },
    { word: "bondad", meaning: "ayudar sin pedir nada" }
  ]
};

window.HKI18N.stories.class.es = {
  feeling: "curiosidad y luego hacer lo correcto",
  lines: [
    "{n} estaba en clase, trabajando con sus amigos.",
    "En la mesa encontró un bolígrafo bonito que alguien había olvidado.",
    "Preguntó a sus amigos y le devolvió el bolígrafo a su dueño.",
    "¡Una pequeña bondad puede empezar una gran historia!"
  ],
  words: [
    { word: "olvidado", meaning: "alguien lo dejó y no volvió" },
    { word: "dueño", meaning: "la persona a quien pertenece" },
    { word: "bondad", meaning: "ayudar sin pedir nada" }
  ]
};

window.HKI18N.stories.home.es = {
  feeling: "calma y luego seguridad",
  lines: [
    "{n} estaba en casa, una tarde tranquila.",
    "Oyó un ruido pequeño. Un gatito escondido, con un poco de miedo.",
    "Se acercó despacio y lo abrazó hasta que se sintió seguro.",
    "¡Una pequeña bondad puede empezar una gran historia!"
  ],
  words: [
    { word: "tranquila", meaning: "sin ruido y sin prisa" },
    { word: "despacio", meaning: "sin correr" },
    { word: "cariño", meaning: "estar cerca cuando hay miedo" }
  ]
};
