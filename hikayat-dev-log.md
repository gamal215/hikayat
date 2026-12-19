# سجل تطوير حكايات

كل جولة: نحدد أضعف حاجة في المنصة، نصلحها، ونسجل هنا إيه اللي اتعمل.

## جولة ١ — ١٤ ديسمبر ٢٠٢٦

**أضعف حاجة كانت:** خلفيات المشاهد. كانت لوحات مسطحة بلا عمق، والمكانين الاتنين (الجنينة وحوش المدرسة) على نفس المستوى.

**اللي اتعمل:**
- لوحة الجنينة جديدة: شجرة برتقان، شمس آخر النهار، حمام على الأرض، أشعة وغبار، ظلال طويلة.
- لوحة حوش المدرسة جديدة: نخلتين، سور أبيض ببلاطات، دكة خشب، طيور، ضوء صبح دافي، ومساحة فاضية تحت عشان البطل.
- المكانين بقوا بنفس أسلوب الرسم (تلوين نضيف، إضاءة واحدة واضحة، عمق).
- الاستوديو بقى على `studio3.html`، والصور جوه الملف نفسه فمفيش صور خارجية تتكسر.

**اتأكدنا منه:** الصفحة اتحمّلت من النت، الصورتين الاتنين ظاهرين في اختيار المكان، والفريم بيسجل فيلم كامل. اتشاف كمان على مقاس موبايل ٣٩٠ بكسل: مفيش مربع مكسور والزرار كلها في مكانها.

**اللي بعده (أضعف حاجة دلوقتي):** البطل نفسه. لسه شخصية واحدة (ولد) وبوزة واحدة واقفة. محتاجين بنت، وبوزات (ماشي / بيبص / بيفرح)، وحيوان صغير (قطة أو عصفور) بنفس أسلوب الرسم.

**قاعدة ثابتة:** كل صورة جديدة تتشاف بعين قبل ما تتحط في المنصة، ومفيش صورة مكسورة، ومفيش ذكر لأي أداة ذكاء اصطناعي في المنصة.

## جولة ٢ — عوالم واستايلات وحيوانات (منشورة في studio4)
- ٣ عوالم (جنينة، حوش المدرسة، صحرا) + ٦ استايلات (دافي/ليلي/خطوط/مطر/رمضان/أبيض وأسود) + حيوانات (عصفورة/فراشة) + موتور حركة على إيقاع ١٢٠.
- اتشال شريط المقارنة القديم اللي كان بيبان كمربع أسود على الموبايل.

## جولة ٣ — أصول جيمي الأربعة (منشورة في studio5)
- الخلفية الخضرا بتتشال من كل بكسلة خضرا مش flood fill من الحدود، لأن الأخضر كان لازق جوه العبايات. + تمنيع spill على الحواف (g = min(g, max(r,b))) وتوسيع الماسك ٢ بكسل.
- الأصول: knight + mage أبطال اختياريين، بوابة المدينة القديمة عالم جديد فوق سما دافية مركبة، صورة الولد كرت البطل الافتراضي.
- ملفات الأصول: worlds5.js (عوالم + البطل القديم) و heroes.js (الأبطال). studio5.html بتحمّل worlds5 + heroes + studio5.
- شبكة العوالم بقت ٢×٢ (٤ عوالم) فمفيش تايل لوحده بجنبه فراغ.
- index.html بقى يفتح studio5.html.
- ملاحظة مفتوحة: الفارس والساحر طابعهم داكن؛ مستني رأي جيمي لو عايزهم في قسم «عالم الأساطير» منفصل.
- المرجع الفني: الأربع صور هي سقف الجودة المطلوب من أي صورة جديدة.

## جولة ٤ — عالم الأساطير + الحيوانات + الجو (منشورة في studio5، سكربتات ?v=7)
- **باج كبير اتصلح**: `isNew` كان مستخدم في renderTo وماكانش معرّف في studio4/studio5 → كل طبقة overlay (حيوانات، نجوم، قمر، مطر الاستايل) كانت بترمي ReferenceError كل فريم وماكانتش بتترسم. الحل: `var isNew = (mode === 'new');` أول renderTo. أي نسخة جديدة لازم تتأكد من الشرط ده.
- قسم «عالم الأساطير» (كارت منقّط): المدينة القديمة + الفارس + الساحر. صف الأبطال الرئيسي للأطفال (الولد) في كارت وسط.
- حيوانات: none/bird/butterfly/cat/rabbit — القطة والأرنب مرسومين بالكود، بسيطين (مش بمستوى الأرت المرجعي).
- جو: clear/rain/snow/wind/storm — particles + فلاش برق، بيترسموا في الفيديو كمان.
- ملفات الاستوديو بقت `<script src="...?v=N">` عشان كاش الموبايل ما يعلقش على نسخة قديمة. أي تعديل جديد = زوّد الرقم.
- ملاحظة: صور الريبو القديمة (studio-roof/garden/yard في img/) أقل من البار الفني فما استخدمتهاش كعوالم.

## جولة ٥ (تحت التنفيذ) — برامج جيمي الجديدة
- برامج مفتوحة: مكتبة أصول مفتوحة (CC0) → أنواع مشاهد جديدة (بيئة/لعبة/قصة) → شخصيات أنمي أصلية → تحسينات من دراسة المنافسين. والاسم المقترح «حَكّاوي» (لسه ما اتطبقش).
- اتعمل ملف `asset-library.md` (مسودة محلية، لسه ما اتنشرش): سجل الرخص. اتقرت رخصتين بنفسي: Kenney CC0 (kenney.nl/support) و Poly Haven CC0 (polyhaven.com/license). Quaternius وOpenGameArt لسه محتاجين قراءة لكل أصل.
- القمر اتصلح: قرص كامل + هالة + فوهات (سبب المشكلة: destination-out كان بيفرّغ الكانفس). القطة والأرنب اتشالوا من الصف. النسخة ?v=9.
- الخطوة الجاية: أول مشهد بيئة بأصل CC0 متسجل في الـ manifest، ينشر مع manifest في الريبو.

## 14 Dec — studio6: عوالم مرسومة بالكود + ريح + حشرات حية (v14)
- عوالم كاملة بدل خلفية واحدة: واحة / جبال تلج / بحر وشط / غابة مطيرة — كلها مرسومة بالكود (سما، شمس، جبال، أرض، مية، نخل/صنوبر) بدون صور خارجية.
- نظام ريح واحد بيحرك النخل والعشب والسحاب والحشرات؛ تحكم في القوة (ساكنة/نسيم/قوية) والاتجاه.
- 4 أنواع نخل + صنوبر للعوالم التلجية.
- حشرات ambient دايماً في المشهد: نحلة وفراشة في السما + نملة ماشية على الأرض، كلها بتتحرك مع الريح.
- إصلاح القمر: كان قرص أسود بسبب destination-out؛ بقى قرص كامل بهالة دافية وفوهات.
- شيل القط والأرنب من قائمة الحيوانات (كانوا تحت المستوى).
- index.html اتحول على studio6.
- المشكلة اللي اتحلت: كل الـoverlays (حيوانات/نجوم/قمر/مطر) كانت بترمي ReferenceError كل فريم بسبب isNew غير معرّف.

## 14 Dec (تكملة) — 6 عوالم جديدة + مصغّرات العوالم (v17)
- عوالم جديدة كلها بالكود: جنينة، الأهرامات، شارع المدينة، فناء المدرسة، فصل دراسي (داخلي)، أوضة البيت (داخلية).
- الداخلي (فصل/أوضة) ليه منطق إضاءة لوحده: مفيش سما، حيطة وأرضية، شباك بيعمل شعاع نور على الأرض، ولمبة/سماية دافية في الأوضة.
- كارتات العوالم بقت مصغّرات حقيقية: كل كارت بيترسم بـcanvas صغير بنفس ألوان العالم (مش مربع لون فاضي).
- درس: مصغّرات العوالم لازم تتنفّذ بعد تعريف PROC (كانت بتضرب ReferenceError لأن PROC لسه undefined وقت التنفيذ) — اتعملت في setTimeout.
- درس تاني: GitHub Pages بيكاشي الـjs بـ10 دقايق؛ لو غيّرت الـjs لازم تزوّد ?v= في الـhtml كمان، مش بس تعمل reload بـ?v= جديد في عنوان الصفحة.
- الأهرامات محتاجة لمسة تانية: الأشكال بتتقرا ككثبان رمل مش أهرامات (تباين اللون قليل + واقعة ورا البطل). مش منشورة كجودة نهائية.
- البوزات (مشي/تلويح/قعدة/نطة/إشارة/شايل حاجة/متفاجئ): البطل نفسه صورة PNG مرسومة، فالبوزات مش ممكن تترسم بالكود بنفس المستوى. محتاج قرار: صور بوزات من نفس المصدر، أو نفضل على حركة الجسم الحالية.

## 14 Dec (جولة 11ص) — تظبيط الأهرامات + الأوضة + المدرسة (v19)
- الأهرامات: الوش المضيء والوش اللي في الظل بقوا لونين مختلفين واضحين، خطوط حجر، ظل على الرمل، حد خارجي، وأطلال صغيرة على اليمين، والكثبان بقت خفيفة. بقت تتقرا أهرامات فعلاً.
- أوضة البيت: كنبة بحشوات ومسندين ورجلين، سجادة بنقشة، نبات في أصيص، برواز على الحيطة، ولمبة معلقة بضوء دافي. قبل كده كانت مستطيل بنفسجي مسطح.
- فناء المدرسة: مبنى بدورين شبابيك، باب بدرجة، سور بأعمدة، وسلة بيسك بظهر ولوح. قبل كده كانت السلة دايرة طايرة.
- طريقة تصوير 390px من غير ما أقدر أظبط مقاس نافذة المتصفح: بحقن iframe بعرض 390 جوه الصفحة — الـiframe بياخد viewport خاص بيه فالـmedia queries بتتطبق صح.
- درس: config-c مش مسجل دخول على GitHub (مفيش editor) — لازم أطلب config-h بالاسم.

## 14 Dec (جولة 2م) — الفيلم بقى يغيّر المكان لوحده (v22)
- زرار جديد تحت كارت العوالم: «🎬 خلّي الفيلم يغيّر المكان». لما يتفعّل، الفيلم بيمشي: العالم اللي اختاره الطفل (0-34%) → عالم تاني (34-67%) → عالم تالت (67-100%)، والقطع بيجي على نبضة، والبطل والتعليق والريح والحشرات بيفضلوا موجودين.
- الزرار بيتقفل (disabled + نص توضيحي) لو الطفل اختار مشهد صور مش عالم مرسوم، عشان ما يحصلش خلط بين رسم الكود وصور البلاد.
- اتأكدت بصريًا: 3 فريمات أثناء التشغيل — جنينة → جنينة → واحة، يعني القطع شغال.
- درس: أول محاولة لـCSS الزرار فشلت بصمت لأن الإندنت في الملف مش ٤ مسافات؛ الـreplace ما لقيش الـanchor وما رماش خطأ. لازم أتأكد إن الـCSS اتكتب فعلاً بعد كل patch (grep).

## 14 Dec (جولة 3:40م) — ٤ شخصيات أصلية بالكود + بوزات (v23–v26)
- قرار جيمي (اتقال لـMain): الوضعيات تترسم بالكود من غير صور جديدة، ويزودوا أبطال وشخصيات كرتون وأنمي (شخصيات أصلية، مش تقليد لمشهور).
- نظام rig جديد في studio6.js: palette واحدة (STY) + دالة رسم جسم واحدة drawRig() + أوضاع rigPose() (واقف/ماشي/بيوحّي/بيشاور/بينط/متعجب) + ٤ شخصيات في RIG_CHARS: الولد (شعر كيرلي، تيشيرت تركواز)، أنمي (شعر سبايكي، جاكيت برتقالي، عيون أكبر)، بنت كرتون (ديل حصان، فستان بمبي)، بطل كاب (كاب، هودي أزرق).
- زرار اختيار لكل شخصية + صف بوزات (#poseRow) بيظهر للشخصيات بالكود بس، ومصغّرات بتترسم تلقائي لل٤.
- أثناء تشغيل الفيلم البوز بيتغير لوحده rigPoseForTime() — يعني الشخصية مش واقفة زي التمثال.
- اتصلّح: شعر الأنمي (كان زي تاج كبير) بقى كتلة شعر مدمجة، والرجلين اتخنوا شوية، والجزم اتوسّعت.
- الحكم الصريح: الأسلوب ده flat vector وهو أوضح وأضعف من صور البطل الـPNG (الأربع صور المرجعية هي السقف). الشخصيات بتتقرا وبقت متناسقة مع بعضها، بس مش بمستوى الـPNG. لازم جيمي يقرر: الشخصيات بالكود تفضل اختيار جنب البطل المرسوم، ولا تبقى الافتراضي للمشاهد الجديدة.
- لسه ناقص: قبعة بطل كاب بتتقرا كشريط أسود على الجبهة (مش كاب)، وشعر الأنمي محتاج سبايكس أوضح، ووضعية النطة (الذراعين فوق) شكلها متخشب.
- المتصفح: الـlease اتقفل بناءً على طلب Main (وكيل تاني محتاج الـsaving browser) — التصوير النهائي بعد التعديل الأخير لسه محتاج جولة متصفح.

## 14 Dec (جولة 3:47م) — تصليح التلات عيوب (v27)
- قرار Main: البطل المرسوم يفضل الافتراضي (state.hero = 'boy' أصلاً)، والشخصيات بالكود اختيارات إضافية. مفيش تغيير كود مطلوب للافتراضي.
- الكاب: قبة بلون الهدوم + حرف (brim) بيطلع بره حدود الراس + زرار فوق + شعر غامق بسيط تحته. بقى يتقرا كاب فعلاً.
- وضعية النطة: ذراعين مش متناظرين (aL=118/fL≈26 و aR=-142/fR≈-20) مع ميل بسيط ورجلين متنية بمقادير مختلفة. بقت نطة طبيعية بدل «عصايتين».
- شعر الأنمي: ٧ سبايكس بتطلع من قوس الراس (من 1.045π لـ 1.955π) بنصف قطر 1.30R، بدل التاج القديم اللي كان جوه حدود الراس.
- تأكيد بصري: ٣ سكرين شوت + تكبير على الرؤوس (heads.png). الكونسول نضيف.
- لسه ناقص (اتسجّل للمرة الجاية): (١) طبقة «لمعة الشعر» بتترسم فوق الكاب وبتطلع كأنها وصمة غامقة على الحرف — لازم تتخطى لما hairStyle === 'cap'. (٢) سبايكس الأنمي قصيرة وغامقة، محتاجة تبقى أطول وأفتح (C.hair أفتح درجة + hairHi تتحرك فوق).
- ملاحظة أداة: Noto Sans Arabic مش بيرندر الأقواس «()» ولا الشرطة «—» ولا النقطة الوسطى «·» (بتطلع مربعات فاضية) في صور PIL. استخدم فاصلة عربية أو مسافات.

## 14 Dec (جولة 3:54م) — إصلاحين الكاب/الأنمي (v28) + أول طريق رسم حقيقي مجاني
- v28: اتشالت طبقة لمعة الشعر للكاب (if hairStyle !== 'cap')، سبايكس الأنمي بقت 1.46R وأفتح (hair #2E2748 / hairHi #6A5F9E)، القاعدة أصغر. تأكدت بصريًا بتكبير على الراسين.
- **اكتشاف كبير**: Cloudflare Workers AI + FLUX.1 schnell = رسم حقيقي مجاني. 10000 neuron/يوم على Workers Free (من غير كارت)، الموديل Apache-2.0 والاستخدام التجاري مسموح (كارت الموديل)، مخرج 1024×1024 JPEG base64، prompt ≤2048، steps ≤8.
  - الـAPI: POST https://api.cloudflare.com/client/v4/accounts/<ACC>/ai/run/@cf/black-forest-labs/flux-1-schnell، body {"prompt":...,"steps":6}. **الحقل seed مرفوض** (schema error) — متبعتوش.
  - التوكن في /tmp/cf.env في الـworkspace box (CF_ACC, CF_TOKEN). التوكن اسمه hikayat-img-2، صلاحية Workers AI: Read. **مش بيتبعت في أي رسالة**.
  - لاحظ: صفحة التوكن بتعرض 51 حرف (cfut_ + 46)؛ أي regex بياخد 40 حرف بيقطع التوكن ويطلع Invalid API Token.
- طرق قفلت: HF free = صفر كريدتس؛ Gemini image = Not available على الخطة المجانية؛ Pollinations = كريدتس مدفوعة.
- تحذير ملكية لازم يتقال: مكتب حقوق النشر الأمريكية — صور AI من برومبت لوحده مش قابلة لحقوق نشر (Zarya of the Dear + إرشادات 2023).
- أول مجموعة: ١٠ صور (٤ شخصيات) في /downloads/art/ + sheet-01.png. أسلوب موحّد وخلفية كريمي سهلة القص.

## 14 Dec (جولة 4:05م) — مكتبة ٣٣ شخصية + حزمة معروفة + محرك العروض
### مكتبة الشخصيات (v=29)
- ٣٣ شخصية اتولدت على Cloudflare Workers AI (FLUX schnell) بنفس الأسلوب، واتقصت خلفيتها (flood-fill من الحدود، tol=14 — **tol=30 كان بياكل الأجزاء البيضا** زي الخروف واليمامة)، واتحولت WebP بارتفاع ٣٠٠px.
- الملفات: cast-animals.js (١١) / cast-birds.js (٦) / cast-sea.js (٤) / cast-grownups.js (٧) / cast-people.js (٥). كل ملف تحت ٢٠٠KB.
- **حد أداة مهم**: `form-input --value-file` بيرفض أي ملف أكبر من ٢٦٢٠٠٠ بايت. عشان كده cast.js الواحد (٧١١KB) فشل، فقسّمته ٥ ملفات.
- studio6.js: بيدمج CAST_PACK و FAMOUS_PACK في HEROES، وبيرسم كارت «مكتبة الشخصيات» فيه details لكل مجموعة، وكارت «شخصيات معروفة (اختيارية)». الافتراضي لسه البطل المرسوم.
- famous.js: ٦ شخصيات (ناروتو/لوفي/جوكو/إلسا/ميكي/باتمان). تانجيرو وسبونج بوب اترفضوا من الخدمة بحجة NSFW (رفض خاطئ) مرتين — ماعملتش نسخة قريبة منهم.
- **درس**: بعد كل نشر للـhtml لازم أستنى ~٤٠ ثانية قبل ما أتحقق، وإلا الصفحة بتقرا النسخة القديمة وأنا أفتكر إن الكود بايظ.

### محرك العروض (premium.js)
- HKP.quote(ids, opts) هي المصدر الوحيد للسعر. OFFERS: bundle 15% (٢ باقات أو أكتر) / first 10% (طلبات=٠) / window 20% بين 2026-12-10 و2026-12-31 UTC / returning +20% كريدت / referral ٥ دولار.
- التجميع: bundle × (أقوى واحد من first/window) تراكم ضربي، بعدين رصيد الإحالة، وبعدين الكريدت الزيادة.
- حالة العميل من localStorage `hkp_buyer_v1` (orders, referralUsd) — مؤقت لحد ما يبقى في سيرفر.
- packages.html: مربع «Add to a bundle» لكل باقة + كارت «Your price today». **العرض بـ flex كان بيطلع ملزوق ومتوسّط بسبب CSS الصفحة؛ الحل: جدول (table) مش flex.**

## 14 Dec (جولة 4:55م) — قرار: الحزمة الحرة هي الأساس + حاجز الحصة
- قرار جيمي (عن طريق Main): الأهم إن الترخيص يكون حر. الحزمة الجديدة = شخصيات ملك عام + ماسكوتات CC-BY، والحزمة المعروفة تتساب زي ما هي (متكبرهاش دلوقتي).
- جهّزت خطة ١٩ شخصية بمصادر متأكد منها: أنوبيس/حورس/إيزيس/بس/أبو الهول (قدماء المصريين)، جحا، السندباد/علاء الدين/علي بابا/شهرزاد، عنترة، أليس (١٨٦٥)، سندريلا (١٦٩٧)، السلحفاة والثعلب (إيسوب)، فلفلة+جزرة (CC-BY 4.0)، الأرنب الكبير (CC-BY 3.0)، غوفر (CC-BY 4.0). الملف: /downloads/art/free-pack-plan.json
- **حاجز**: حصة Cloudflare Workers AI المجانية (١٠٠٠٠ neuron/يوم) خلصت. بترجع 00:00 UTC = ٢:٠٠ القاهرة. wake مجدول 02:10 لتوليد الحزمة.
- درس أداة: `agent_message send` بـ --message و --message-stdin مع بعض بيرجع مفيش output ومش بيبعت. لازم --message-stdin بس، والتأكد إن الرد فيه {"status":"queued"}.
- تقدير الاستهلاك: ~٥٠ صورة ١٠٢٤×١٠٢٤ = ١٠٠٠٠ neuron تقريبًا → ~٢٠٠ neuron للصورة. الحصة اليومية تكفي ~٣٠-٤٠ صورة بالحجم ده.

## 14 Dec (جولة 5م) — رفيق البطل (studio7)
- أضعف حاجة كانت: الفيلم فيه بطل واحد وبس، والمكتبة الجديدة فيها ٣٣ شخصية مش مستخدمة في الحكاية.
- studio7.js/studio7.html (جديدين، وindex.html بيشاور على studio7.html): كارت «ومين معاه؟» فيه ١١ اختيار (لوحده + قطة/كلب/أرنب/عصفور/سلحفاة/يمامة/بابا/ماما/جدو/تيتة).
- الرفيق بيقف في الجهة الفاضية من الكادر (لو البطل يمين الكادر الرفيق شمال)، بحجمه المناسب (القطة ٠.٦٢ من طول البطل، بابا ٠.٩٤)، وظل على الأرض، وبيرسم قبل البطل عشان يبقى تحته.
- ظبطت تعارض مهم: أزرار الرفيق بتحمل كلاس `hero` كمان، فبايندنج البطل كان هياخدها؛ اتحل بـ skip لو `data-comp` موجود، وكمان لوب تحميل صور الأزرار بيتخطى أي زرار من غير `data-hero`.
- اتأكدت بصريًا عند ٣٩٠ بكسل (iframe بعرض ٣٩٠) — القطة والبابا الاتنين مركبين صح والظل مظبوط، والكونسول نضيف.
- ملاحظة: القطة ممكن تبقى أصغر شوية (٠.٥٥) لو حسيناها كبيرة مع ولد صغير.

## 14 Dec (جولة 8م) — مخرج الفيلم: ٣ لقطات + البطل بيدخل المشهد (studio8)
- studio8.js/studio8.html (جديدين)، index.html بقى يفتح studio8.html، studio8.js?v=2.
- المشكلة: الفيلم كان لقطة واحدة ثابتة طول التسع ثواني — البطل واقف في نفس المكان والكاميرا مابتتحركش. ده أكبر حاجة مخلّية الإحساس «سلايد شو» مش فيلم.
- الحل: طبقة مخرج (camFor / heroPosAt) فوق نفس محرك الرسم، بدون أي أصول جديدة:
  - لقطة ١ (٠-٣٢٪): واسعة + دفع بطيء (زوم ١ → ١.٠٥)، والبطل بيدخل من بره الشمال (من -٠.١٢ ل مكانه) بمشي فيه bob وميل خفيف.
  - لقطة ٢ (٣٢-٦٦٪): زوم ١.٠٥ → ١.١ + بانت ناحية الجهة اللي فيها الرفيق، والرفيق بيدخل من بره مع fade.
  - لقطة ٣ (٦٦-١٠٠٪): زوم ١.١ → ١.٢٨ قريب على البطل والرفيق.
- **درس مهم**: أول نسخة كانت بتعمل زوم حوالين نص الكادر، فخط الأرض كان بينزل تحت والرجلين دخلوا في سطر التعليق. الحل: الكاميرا بتتحسب بحيث خط الأرض يفضل ثابت عند ٠.٧٩٥ من الكادر: cy = H*(0.795 - 0.815*z)/(1-z).
- التعليق بقى يظهر مع بداية اللقطة التانية (٣٠٪ من مدة الفيلم) بدل أول ثانية، والبوستر (drawStill) بقى فريم من اللقطة التالتة (٠.٧٨ من المدة) مش فريم بدري.
- سويتش «🎥 فيلم بمشاهد سينمائية» (شغال افتراضيًا، وممكن يطفى) + ?cine=0 للاختبار.
- اتأكدت: الصفحة ٢٠٠، الـjs ٨٩٧١٢ بايت، الكونسول نضيف، والفيلم نفسه بيتسجل فعلاً (MediaRecorder طلع ١.٨٩ ميجا والتitle DONE). ٣ سكرين شوت أثناء التشغيل بتورّي انتقال اللقطات + سكرين ٣٩٠ للكارت الجديد.

## 14 Dec (جولة 11م) — حكايات جاهزة + سطرين لكل حكاية (studio8، ?v=3)
- أضعف حاجة: الطفل لازم يختار مكان + بطل + رفيق + ستايل ويكتب سطر — ٤ خطوات وإدخال نص قبل ما يشوف أي حاجة. وده أصعب حاجة على طفل ٦ سنين. وكمان الفيلم كان ليه سطر واحد بس، يعني مفيش «حكاية» (بداية ونهاية).
- **حكايات جاهزة**: كارت في أول المحرر فيه ٦ حكايات (النجم اللي خاف / أول يوم مدرسة / القطة اللي ضاعت / سر الأهرامات / يمامة في الفصل / السلحفاة والشط). ضغطة واحدة بتظبط المكان والبطل والرفيق والستايل والمدة والسطرين، وكل الاختيارات في الواجهة بتتظبط معاها (setSceneUI/setHeroUI/setCompUI/setStyleUI/setDurUI). الطفل يقدر يغيّر أي حاجة بعد كده.
- **سطرين**: textarea تانية «السطر التاني (اختياري)». captionAt(t) بترجع السطر المناسب: السطر الأول من ٥٪ لحد ٦٠٪ من الفيلم (بـ fade داخر وخارج)، والتاني من ٦٤٪ للآخر. في وضع cine=0 السطر الأول في النص الأول والتاني في النص التاني.
- **درس واجهة**: أزرار الحكايات ما ينفعش تاخد كلاس `.hero` ولا `.world` ولا `.scene`، لأن كل واحد منهم عنده handler بيشيل `on` من كل الأزرار اللي بنفس الكلاس — يعني كان هيبوّظ اختيار البطل. عملتها بكلاس منفصل وستايل inline.
- **درس نشر**: `form-input --value-file` نجح مع ٩٤٥٣٦ بايت (تحت حد ٢٦٢٠٠٠)، بس GitHub Pages قعد ٤ دورات (~٣٢ ثانية) قبل ما الـhtml الجديد يبان — لازم أتحقق من رقم ?v= نفسه في الـhtml المنشور، مش بس كود ٢٠٠.
- اتأكدت بصريًا: الكارت عند ٣٩٠ بكسل (٦ أزرار في عمودين، الأسماء مقروءة)، ضغطة على «النجم اللي خاف» ظبطت الجنينة الليلية + القطة + السطر التاني في البوستر، فيلم مسجّل فعلاً من حكاية «القطة اللي ضاعت» (شارع + مطر + الولد)، وفريم من نص الفيلم بيبان فيه السطر الأول. الكونسول نضيف.

## 15 Dec (جولة ٢:١٠ ص) — حزمة الشخصيات الحرة: متعطلة على الحصة (مفيش نشر)
- جرّبت التوليد ٢:١٠ و ٢:٢٣ القاهرة (٠٠:١٠ و ٠٠:٢٣ UTC): 429 «used up your daily free allocation of 10,000 neurons». صفحة الأسعار بتقول الحدود بترجع ٠٠:٠٠ UTC بس العدّاد لسه مقلبش.
- **درس**: الحصة مش بترجع مع الساعة بالظبط — لازم أعتبر ٢:١٠ احتياطي مش مضمون، وأجرب أكتر من مرة على ساعة.
- جهّزت البايبلاين كامل في /downloads/art/scripts/ وجرّبته dry run: gen_free.py (توليد ١٩) → cut_free.py (tol=14، WebP ٣٠٠px، بيوطّي الجودة لحد <٢٤٠KB) → build_free_js.py (free-pack.js بمصادر كل شخصية + تقسيم أجزاء تحت ٢٤٠KB) → patch_free.py (FREE في studio8.js + كارت «شخصيات حرة» بالمصادر + سكربت تاجز + ?v=4). الباتش اتمسك صح والسينتاكس سليم على نسخة تجريبية.
- wake مجدول ٣:٢٥ ص بشرط «التوليد رجع»، ولو لسه مقفول يبلغ ويجدول بعد ساعة.

## 15 Dec (جولة ٨ص) — فتحة وقفلة الفيلم: كارت نهاية باسم حكّاوي (studio9)
- studio9.js/studio9.html (جديدين)، index.html بقى يفتح studio9.html، studio9.js?v=1.
- أضعف حاجة: الفيلم كان بيبدأ فجأة وينتهي فجأة، والحقوق كانت سطر صغير في الكورنر بس. الفيلم محتاج فتحة وقفلة زي أي فيلم.
- اتعمل: (١) فتحة ٤.٥٪ من مدة الفيلم بتفتح من كريمي (تدريجي، مش قطع)، (٢) قفلة: آخر ~١١٪ كارت كريمي فيه «حكّاوي» + نجمة + «فيلم من صنعك» + «© جمال أيمن»، بيرسم بعد العلامة المائية عشان يغطيها فمافيش تكرار للحقوق.
- اتضاف `?t=0.95` لتثبيت فريم المعاينة وقت الاختبار (افتراضي ٠.٧٨). الفتحة والقفلة شغالين في وضع cine بس، فالبوستر مش بيتأثر.
- اتأكدت بصريًا: فريم ٩٥٪ = كارت النهاية واضح ومتوسّط، فريم ٥٠٪ = المشهد عادي مع السطر الأول والعلامة المائية، وسكرين ٣٩٠ للكارت. الكونسول نضيف.
- **درس**: patch_free.py كان مثبّت على studio8؛ بقى بيلاقي أحدث studioN لوحده، عشان حزمة الشخصيات الحرة تنزل على الصفحة الحالية مش القديمة. اتجرب dry run على studio9.

## 15 Dec (جولة ٨:٤٠ص) — حزمة «حكايات عالمية» من الرسم الحر: وقفت قبل النشر
- قرار Main (عن جيمي): الحزمة تبقى ملك عام ١٠٠٪ بس (مفيش CC-BY نهائي، عشان ما يتحطش اسم مؤلف تاني في واجهة مشروعه)، اسم «حكايات عالمية»، ووصف «حبر قديم» في الواجهة، ومصادر في JSON جوه الريبو، وصور <٢٠٠KB.
- نزّلت ٧ لوحات من ويكيميديا كومنز وكلها Public domain متأكد منها من صفحة الملف (LicenseShortName + الفنان + السنة + descriptionurl): Tenniel 1865 (أليس)، Doré 1865 (السندباد ×٢)، Rackham 1919 (سندريلا ×٣).
- **الاكتشاف اللي وقف الشغل**: دي لوحات صفحات كاملة مش شخصيات. تينيل = مشهد أليس واليرقة، دوريه = زحمة ناس، ريكهام = صفحة بإطار وزخرفة. القص (flood fill بلون الحدود tol=24) ما نفعش مع ورق ريكهام القديم (طلع الصفحة كلها)، وأليس لوحدها اتقصت كويس بس شايلة فلامنجو وقنفذ = بتتقري مشهد.
- قررت ما أنشرش: صفحة كتاب ملزوعة جنب بطل فلات فيكتور = تحت السقف الفني. بلّغت Main بالمرفقات و٣ اختيارات (خلفيات مشاهد / تدوير على لوحات شخصية واحدة / استنى التوليد).
- **درس أداة**: upload.wikimedia.org بيرمي 429 بسرعة — لازم تباعد ~١٥ ثانية بين التنزيلات، وSpecial:FilePath?width= بينجح أكتر من thumburl.
- الملفات في /downloads/pd (meta.json فيه الرخصة والمصدر لكل ملف).

## 15 Dec (جولة ٨:٥٠ص) — عالم «حكايات عالمية» من رسم ملك عام (studio9، ?v=3)
- قرار Main: اللوحات القديمة تبقى **عوالم** مش أبطال. اتعمل: قص عمودي ٧٢٠×١٢٨٠ + تون ورق دافي (سيبيا) + تقليل تشبّع ٤٥٪ + vignette ناعم + unsharp، وكل عالم معاه سطر صغير في الواجهة: اسم الحكاية + الفنان + السنة.
- عوالم منشورة (٢): «وادي السندباد» (دوريه ١٨٦٥، الرحلة الخامسة) و«قاعة ألف ليلة» (دوريه ١٨٦٥، السندباد البحري).
- ملفات: pd-world-1.js و pd-world-2.js (كل واحد بيضيف نفسه في window.WORLD_ASSETS + window.PD_WORLDS، فمحرك الرسم بيلقطه كصورة عالم عادي)، وpd-worlds-sources.json فيه المصدر والسنة والفنان لكل صورة.
- **استُبعدت لوحة أليس (تينيل)**: القص لعمودي ٧٢٠×١٢٨٠ بيقطع أليس نفسها ويسيب اليرقة مليانة الكادر — مش منظر مفهوم. الملف pd-world-3.js موجود في الريبو بس مش متحمّل في الصفحة (مسجل هنا للمراجعة، يتشال بعدين).
- كارت «حكايات عالمية»: عمود واحد، كل عالم صورة عريضة ٩٦px + اسمه في بادج + سطر المصدر تحته. (أول نسخة كانت شبكة ٣ أعمدة والسطر طلع غير مقروء عند ٣٩٠ — اتصلح.)
- الوزن: ١٧٤KB + ١٧٦KB للعالمين (الصور نفسها ١٢٩KB + ١٣٢KB). تحت حد ٢٦٢٠٠٠ لـform-input.
- **درس**: صورة العالم بتترسم drawImage على ٧٢٠×١٢٨٠، فأي قص مش ٩:١٦ بيتشوّه — لازم القص يحترم النسبة قبل الرفع.

## 2026-12-15 09:05 — legibility/shadow round on PD worlds (v4→v9) + two real defects found
- v4–v6: caption scrim (transparent→rgba(0,0,0,.45) over last 18%), white caption text, dark rounded badge behind the watermark, radial-gradient hero shadow for ink worlds.
- v7 widened the ink predicate (plates[]/ASSETS[]), v8 added a temporary window.__ink probe, v9 set dir="rtl" on #cv.
- Verified by pixel diff: v6 / v7 / v8 renders are effectively identical (194 px differ) -> the ink branch was already on in v6 (ASSETS['pd_sinbad'] is truthy), so the styling changes were never the issue.
- Scrim confirmed by row brightness: 134 -> 93 across the last 18% of the frame.
- DEFECT 1 (pre-existing): caption text renders with reversed visual order on the canvas. Same string, same font, in a DOM div on the same page renders correctly. Page html dir=rtl and #cv computed direction=rtl, so canvas ctx.direction/inherit is not the cause. v9 (dir attr) likely does not fix it. Next: draw the caption in a positioned HTML overlay above the canvas, or reverse word order manually in fillText.
- DEFECT 2: the "shadow" under the hero is a baked peach/tan blob inside the hero PNG itself (visible in every build), drawn on top of the canvas shadow. Canvas styling cannot remove it. Needs the source art cut clean, or a different character source.
- Decision handed to Main: PD engraving + modern 3D hero do not blend; options (a) plates as backdrop without a standing hero, (b) hero without plates, (c) wait for the free flat pack (Cloudflare quota still closed, next probe 12:05 Cairo).
- Screenshots: /downloads/cloud-browser-20261215-070240.png (v8 frame), /downloads/pd/feet_zoom5.png, /downloads/pd/cap6x.png, /downloads/pd/cap_old5x.png (pre-scrim, same caption defect).

## 2026-12-15 09:15 — A/B/C hero tests + caption legibility (v10)
- CORRECTION: the caption was never mirrored. Four canvas settings (Cairo/Arial/system-ui x rtl/ltr) all rendered the string correctly. The "reversed" look was the shipped style: white 40px text with shadowBlur 16 over a busy engraving. Reported the wrong diagnosis to Main and corrected it.
- CONSTRAINT: an HTML caption overlay would fix on-screen but break the film, because the film is recorded from the canvas (cv.captureStream, studio9.js ~1875). Caption must stay on the canvas.
- v10 fix (live): caption 44px, line height 56, top 0.862H, dark 7px stroke at 0.55 alpha + shadowOffsetY 2 instead of the 16px blur, scrim unchanged. Verified at 5x: crisp and readable. /downloads/pd/cap_v10.png
- HERO ASSET IS DAMAGED: WORLD_ASSETS.hero (the 3D boy, worlds5.js, 241x760) has transparent holes in the shoe toe caps and tongue, plus a flat salmon patch behind the shoes in the bottom ~12%. Verified in the raw PNG before any canvas work (/downloads/pd/hero_orig_grey.png). No blend mode or rect crop fixes it: crop 3% leaves the patch, crop 12% cuts the feet.
- Variant tests on the live canvas (execute-js, no repo change): A multiply = muddy, engraving lines show through the boy's face. B 92% + 12% crop = feet gone. C clean cast kid (c_boy_galabeya) at 92% + soft ellipse shadow = works. Composite /downloads/pd/abc_compare.png
- Waiting on Main: wire C as the default hero on PD worlds and hide/flag the damaged 3D boy in the picker.

## 2026-12-15 09:19 — v11: variant C shipped + 390px stage
- studio9 v11 live. New: inkSceneNow() + syncInkHero(). On a PD ("حكايات عالمية") world the default hero becomes c_boy_galabeya and the damaged 3D boy button is hidden; on procedural worlds the boy is back and selectable (verified on الحديقة: display=block, heroOn=boy).
- Mobile frame was capped at 300px (#stage max-width). Raised to min(390px,100%) so the frame fills a phone width; caption at 390px verified readable (44px font / 7px stroke).
- FINDINGS.md created in the repo with the damaged-asset record: https://github.com/gamal215/hikayat/blob/main/FINDINGS.md
- Frame of record at real mobile size: /downloads/pd/frame390.png (390x693).

## 2026-12-15 09:27 — v12: Arabic line order on canvas fixed (real cause, measured)
- SECOND CORRECTION: my 09:15 entry ("the caption was never mirrored, all canvas settings render it correctly") was wrong. Main was right: the word order in v11 really was left-to-right. Cause: this Chrome lays the words of an Arabic line out LTR in fillText even with ctx.direction='rtl' and textAlign='center'. No bidi control (RLM/RLE) and no ctx.direction value changes it.
- Method that finally settled it (no eyeballing): draw the same string three ways on the live page and compare per-word ink bounding boxes with the DOM's own span rects. DOM for "نجم قرّب هدوء": نجم [194,272] (rightmost), قرّب [108,194], هدوء [0,108] (leftmost). A manual right-to-left word layout reproduces exactly that order; plain fillText does not.
- Fix in studio9.js: arSpan() / arText() / arCenter() measure each word and place it right-to-left from a given right edge, keeping the same fill/stroke/shadow. Applied to the film caption (both the ink and normal branches), the watermark «حكّاوي · © جمال أيمن», and the end card (حكّاوي / فيلم من صنعك / © جمال أيمن). No per-character drawing; progressive reveal stays a plain fade.
- Verified on the live v12 frame with the acceptance string: caption line 1 ink span 121..596 px vs the browser's DOM render at 119..601; leftmost cluster 20px wide / 19px tall (the three dots), rightmost 62x43 (نجم). Acceptance test met: «...» at the far left, «نجم» at the far right. Proof: /downloads/pd/proof_rtl_v12.png, frame: /downloads/pd/frame390_v12.png (390x693).
- Lesson: never judge Arabic glyph order by eye at small size. Measure ink boxes or word rects.
- Line 2 verified the same way: «وخاف يلمسها» on the live frame spans 236..484 px vs DOM 232..488; rightmost cluster is the 19px isolated «و» that starts «وخاف», leftmost is «يلمسها» (133px). Both caption lines match the browser reference. Two-line proof: /downloads/pd/proof_rtl_v12_two_lines.png

## 2026-12-15 11:19 — studio10: ready stories on the public-domain worlds
- studio10.js + studio10.html published; index.html now opens studio10.html. studio9.html stays live at its own URL.
- STORIES gained two entries on the PD worlds: «حكاية السندباد» (pd_sinbad, warm, 12s) and «قاعة ألف ليلة» (pd_nights, night, 12s), both with hero c_boy_galabeya so the damaged 3D boy is never picked there.
- applyStory() now calls syncInkHero(): choosing a PD story also hides the 3D boy button and keeps the picker consistent with the scene.
- Verified live at 390px: clicking «حكاية السندباد» moves the world chip to وادي السندباد, fills both caption fields, and renders plate + cast boy + caption. Frame: /downloads/pd/frame390_studio10_sinbad.png
- Word order on the new line «خطوة واحدة… والحكاية بدأت» measured against the DOM reference: canvas word lefts [514,360,193,99] vs DOM [405,251,84,0] — same order (خطوة rightmost, بدأت leftmost). The v12 fix holds for the new strings.
- Watch item (not a defect): on the warm style the caption scrim is light paper, so over the dark bottom of the Doré plate the contrast is lower than on the night style. If Main flags legibility again, switch PD-world captions to the night scrim.

## 2026-12-15 13:06 — studio11: two more public-domain worlds + text pass
- New PD worlds (Rackham, Cinderella 1919, both marked Public domain on their Commons pages): «بيت سندريلا» (pd_cinderella, silhouette plate, height-fill crop) and «عربة سندريلا» (pd_coach, colour coach plate, letterboxed on its own paper tone so the drawn frame is not cut).
- Each world card now prints story · artist · year · «ملك عام» and a link «المصدر والرخصة على ويكيميديا كومنز» pointing at the Commons file page. pd-worlds-sources.json updated with license + src for all four.
- Two new ready stories on them: «سندريلا والساعة» and «عربة نص الليل» (both warm style; the night style turned the colour plate purple, so warm is the right call for these).
- Arabic pass: dropped shadda on د/ر/و/ز in user-visible text — «قرّب»→«قرب» (story line, textarea, chip), «نزّل»→«نزل» (download link), «جرّب»→«جرب» (error message), «نزّله»→«نزله» (status line). Reviewed all 98 Arabic text nodes in the HTML.
- Full child journey walked on the live page: open → pick «عربة نص الليل» → «اعمل الفيلم» → status «استعد…» → «فيلمك جاهز» in ~20s, video 720x1280 blob, download name hikayti.webm, zero JS errors.
- 360px check inside a 360-wide iframe: scrollWidth 345 = clientWidth 345 (no horizontal scroll), canvas 317px, 4 world cards, 4 rights links.
- Frames: /downloads/pd/frame390_studio11_coach.png (390x693). Preview of both new plates: /downloads/pd/new_worlds_preview2.png

## 2026-12-15 13:12 — studio12: hero to the side, caption line, bigger badge
- PD_POS map: on the four public-domain worlds the hero now stands off-centre so the plate's subject stays visible — pd_sinbad/pd_nights 0.74, pd_cinderella 0.74, pd_coach 0.72 (Cinderella and the coach sit on the left of that plate). syncInkHero() applies it and moves the «مكانه» slider to match. At 0.79 the hero ran off the right edge; 0.72 keeps him inside the frame.
- Caption: the coach story's second line was «وخطوة واحدة… وبقت حكاية»; Main read it as broken. Literal is unchanged in the engine — measured on the live canvas, word order matches the browser DOM and the ellipsis sits at the left end of the word it follows (ink of «واحدة…» extends 32px further left than «واحدة» alone, right edge identical). Rewrote the line to «خطوة واحدة... وبقت حكاية» so it reads naturally.
- Watermark badge enlarged: 26px bold (was 20px), 44px pill with 36px of padding, 22px from the frame edge, both in renderTo and in the old preview path. At 390 display it is ~14px on screen instead of 11px.
- Verified on the live page at 390: coach world (hero right, Cinderella + coach visible, badge readable) and cinderella world (both silhouettes + clock visible). Frames: /downloads/pd/frame390_s12_coach.png, /downloads/pd/frame390_s12_cinderella.png

## 2026-12-15 13:15 — studio13: film is now MP4 (was webm)
- Real bug found by measuring the produced file: the download was `hikayti.webm`, container `video/webm;codecs=vp8` (magic 1a45dfa3, 1.9MB for 12s). Cause: `pickMime()` returned `video/mp4;codecs=avc1.42E01E,mp4a.40.2`, but when the mic is unavailable the stream has no audio track, so MediaRecorder rejected that mimeType and the code fell back to `new MediaRecorder(stream)` = default webm.
- Fix: `mimeCandidates(hasAudio)` builds the list from the actual tracks (mp4+mp4a only when there is audio, otherwise video-only mp4) and the recorder is created by trying each candidate in order before any default. The download extension still comes from the real blob type.
- Verified on the live page, same child flow: blob `video/mp4;codecs=avc1.420020`, download name `hikayti.mp4`, header `ftyp isom / isom iso6 iso2 avc1 mp41` with `moov` before `mdat`, `avc1` + `avcC` present, metadata 720x1280, duration 9.05s, playback advanced to 1.19s, and the file is SMALLER: 853KB for 9s vs 1.9MB webm for 12s.
- Caveat: verified in the cloud Chrome's media stack and by container bytes; a physical Android player could not be run from here. Older Chrome without MP4 recording support still falls back to webm.

## 2026-12-15 18:50 — free pack shipped: 4 original characters (studio13)
- Bug found before shipping: the pack builder pushes each part as an ARRAY (`FREE_PACK_ITEMS.push([...])`), so `FREE.items` was `[[...],[...]]` — the card rendered two buttons with `data-hero=undefined` and two broken images. Fixed in free-pack.js by flattening the parts. Lesson: check the merged object, not just that the card exists.
- Background cut fixed (this is what Main caught): the generator's cream background has a gradient, so the old flood fill (tolerance 14) only removed the outer band and left an opaque beige plate around the body — invisible on cream, obvious on a dark plate. New cut: 8-direction flood from every border at tolerance 26, +2px grow, 0.8px alpha feather. Baked oval shadow removed separately (flood from the bottom edge within low-saturation pixels close to the sampled shadow colour). Verified on black AND red at 1.6x: no beige, no halo on hair/ear/headdress edges.
- Resolution raised 300 -> 600px tall (the hero draws at ~640px in a 720x1280 frame). Weights: anubis 41.8KB, horus 36.3, isis 21.3, bes 32.3 (131.7KB total). Split into free-pack-1.js (101KB gz) + free-pack-2.js (33KB gz) + free-pack.js (1KB).
- Card label «أبطال أصلية»; no provenance claim on the site, no AI mention, famous.js untouched, no runtime network calls.
- Live checks: 4 pack heroes in the picker, 0 broken images; Anubis standing on pd_coach at 390px with a single shadow (no duplication); film recorded with Anubis exports `video/mp4;codecs=avc1.420020` as hikayti.mp4, 1.19MB, 12.0s, plays.
- First-load weight measured from performance entries (gzipped transfer): 1357KB across 17 resources + 5KB HTML. Top: cast-animals 146, worlds5 134, pd-world-2 131, pd-world-1 129, heroes 120, pd-world-5 112, free-pack-1 101. The pack adds 135KB. Biggest cheap win if needed: load the pd-world-*.js only when a PD world is picked.
- Frames: /downloads/pd/frame390_pack_anubis.png, proof sheet /downloads/art/free_pack_bgtest.png

## 2026-12-15 18:56 — lazy PD worlds (studio14): first load 1357KB -> 950KB
- What changed: the four `pd-world-*.js` files are no longer `<script>` tags in the page. A new `pd-manifest.js` (38KB) carries the card data for the 4 PD worlds (name, story, artist, year, src, license, Commons file) plus a 140x249 thumbnail each (2.7-9.7KB), so the world cards still show a picture before anything heavy loads. `ensureWorld(key, done)` injects the matching script on demand; `inkSceneNow()` recognises PD keys from the manifest, and the card background falls back to `item.thumb`.
- Bug found in the first live test: after the lazy script loaded, the frame drew the procedural `home` interior instead of the plate. Cause: the plate `Image` objects were created once at startup from the keys that existed then, so a late key had an entry in `WORLD_ASSETS` but no `plates[key]` and the draw fell through. Fix in `ensureWorld`'s onload: if `WORLD_ASSETS[key]` exists and `plates[key]` does not, create the `Image`, and only fire the callbacks (re-draw) after it decodes. Bumped `studio14.js?v=2`.
- Verified live after the fix (https://gamal215.github.io/hikayat/studio14.html): clicking «عربة سندريلا» loads only `pd-world-5.js` (112KB) and the Rackham coach plate draws with the hero on the right, badge «© جمال أيمن» in the corner. Screenshot: /downloads/cloud-browser-20261215-165650.png
- Film still records with a lazy-loaded world: with `?dur=6`, `#makeBtn` produced `hikayti.mp4` (blob link + «فيلمك جاهز»), so the lazy path does not break the recorder.
- First-load weight re-measured by fetching every resource with a cache-buster and summing transfer size: 950KB across 13 resources (was 1357KB across 17). The pd worlds no longer count until picked; each one costs 64-151KB at pick time, on demand.
- Images over 150KB: only `pd-world-3.js` at 151.6KB (Tenniel's Alice plates). No page references it, so it is uploaded weight only, not user weight; leaving it (or deleting it) changes nothing for a child. Next largest: pd-world-2 128.6KB, pd-world-1 126.8KB, pd-world-5 110.1KB, pd-world-4 64.6KB, heroes.js 62.9KB. Those four are 720x1280 WebP at q82; pushing the quality lower softens the engraving lines, which is the whole look, so no further compression was applied.

## 2026-12-15 20:01 — story card: one-tap poster for WhatsApp (studio14)
- New: a «بطاقة الحكاية» button under the canvas (and again after the film is made) that draws a 1080x1920 JPEG of the current frame with a cream border and a bottom line «حكّاوي ★ © جمال أيمن ٢٠٢٦», then downloads it as `hikayti-card.jpg`. Why: a 240KB picture sends over a weak connection where a 850KB video will not, and a grandparent can open it in WhatsApp without a player. No new assets, no network calls.
- Iteration 1 (rejected by my own check): I drew a dark gradient band over the bottom and wrote the caption into it — the frame already draws the caption, so the text appeared twice, one copy half-transparent over the other. Removed the band and kept the frame's own caption.
- Iteration 2 (also rejected): I rendered the card with `renderTo(g, 1080, 1920, ...)` for a crisp 1.5x upscale, but at that call the hero came out clipped at the frame's left edge, i.e. not the frame the child sees. Final approach: `drawStill()` then `drawImage(cv, ...)` scaled into the card frame, so the card is exactly the canvas the child is looking at.
- Measured: 1080x1920 JPEG at q0.82 = ~242KB (PNG source frame is 720x1280).

## 2026-12-15 20:09 — مكتبة حكايات جاهزة: 4 حكايات مكتوبة ومجرّبة (studio14)
- The «حكايات جاهزة» card existed but held 10 thin placeholders in Egyptian colloquial. Replaced with 4 complete stories, each a different hero, world, companion and value, in simple فصحى for ages 6-10:
  1. النجمة الصغيرة — garden + rig_girl + dove, night, 9s — الأمل: نجمة خافت تقرب، والبنت مدت يدها.
  2. أول يوم مدرسة — school + rig_anime + mother, warm, 9s — الشجاعة والصداقة: شنطة أكبر منها، وخطوة واحدة بتلاقي صديقة.
  3. المحفظة — street + rig, warm, 9s — الأمانة: لقى محفظة والمال ظاهر، ورجّعها فنام مرتاح القلب.
  4. السلحفاة والشاطئ — coast + rig_cap + turtle, warm, 12s — الرفق: حملها برفق وأعادها إلى البحر.
- All four use procedural worlds, so no lazy PD load is involved and nothing new is downloaded.
- Tested live one by one on https://gamal215.github.io/hikayat/studio14.html?v=6: each button applies the right world (garden/school/street/coast), the right hero, and its own two lines; the story card renders for each (72-89KB JPEG) and the frames are not blank. Frames: /downloads/cloud-browser-20261215-181031.png (النجمة), /downloads/cloud-browser-20261215-181036.png (المحفظة).
- Note: `.hero.on` reports a stale first entry (a hero button without data-hero keeps the class), so the hero check is the attribute list, not the class count.

## 2026-12-15 20:19 — مكتبة 8 حكايات + تأكيد حفظ الفيلم (studio14 v8)
- Added 4 more stories, values distinct from the first four (hope, courage/friendship, honesty, gentleness): الصبر «النخلة» (desert + anubis), المشاركة «نص الرغيف» (home + c_boy_galabeya), احترام الكبار «مقعد الجد» (garden + knight), الوفاء بالوعد «الوعد» (snow + mage). Simple فصحى, all procedural worlds so no new download.
- Story 5 first used hero `boy`, but the page swaps `boy` to `c_boy_galabeya`, which collided with story 6's hero; switched to `anubis` so all eight stories have eight different heroes.
- Verified all 8 on the live page (?v=8): each button activates its own scene (garden/school/street/coast/desert/home/garden/snow), its own hero, and its own two lines; the story card renders for each (65-107KB JPEG) and no frame is blank. Frames: /downloads/cloud-browser-20261215-181929.png (library), /downloads/cloud-browser-20261215-182002.png (film playing).
- Save path re-verified on studio14: after a 12s film the page holds a 1,123,716-byte blob, `#vid` reports duration 12.03s and plays (currentTime advanced to 1.2s), and `#dl` carries `download="hikayti.mp4"` with the blob URL. Same code path as the mp4/avc1 export verified earlier today.

## 2026-12-18 19:50 — studio15: اسم الطفل في الفيلم + 4 حكايات جداد + زرار حكاية عشوائية
- **اسم الطفل في الفيلم**: خانة «اسمك في الفيلم» في كارت ٤. الاسم بيظهر في كارت آخر الفيلم (تحت «فيلم من صنع») بحجم بيتظبط لوحده (دالة arFit بتصغّر الخط لحد ما يدخل في ٧٤٪ من عرض الكادر)، وبيظهر كمان على بطاقة الحكاية: «حكاية <الاسم> ★ © جمال أيمن ٢٠٢٦». لو الخانة فاضية، الكارت زي ما هو بالظبط.
- **٤ حكايات جداد** (المكتبة بقت ١٢): «القطة اللي ضاعت» (شارع + بنت + قطة)، «الغيمة العطشانة» (واحة + مطر)، «أمانة الكتاب» (فصل + أنمي)، «الفانوس» (شارع + جلباب + ستايل رمضان). كلها عوالم مرسومة بالكود، فمفيش أي تحميل زيادة.
- **زرار 🎲 «اختار لي حكاية»** تحت المكتبة: بيختار حكاية عشوائية ويظبط المكان والبطل والرفيق والستايل والسطرين، والزرار بيكتب اسم الحكاية اللي اختارها.
- **اتجرب على اللايف (390 موبايل)**: حكاية «القطة اللي ضاعت» ← الاسم «يوسف» ← «اعمل الفيلم» ← mp4 ‏859 كيلو، ٩ ثواني، والكادر الأخير فيه «فيلم من صنع / يوسف». بطاقة الحكاية طلعت 1080×1920 وفيها «حكاية يوسف ★ © جمال أيمن ٢٠٢٦» من غير أي قص. الزرار العشوائي رجّع «أمانة الكتاب» وظبط السطرين. صفر أخطاء كونسول.
- الصفحة الأولى بقت بتفتح studio15، ونص الزرار بقى «اكتب اسمك واعمل فيلمك».

## 2026-12-19 17:20 — studio17 (اتسمّى ١٦ الأول): الحكاية بقت بتتكلم بصوت راوي مصري (في الفيلم نفسه)
- **المشكلة الحقيقية:** الفيلم كان بيطلع **ساكت** لو الطفل ماستخدمش الميكروفون (والموبايل كتير بيرفض الإذن)، والموقع بيوعد بـ«فيلم بيتكلم». الصوت الوحيد اللي كان ممكن يدخل الفيلم هو ميك الطفل.
- **الحل:** ١٢ مقطع mp3 بصوت «سلمى» المصري (edge-tts ar-EG، سرعة -٦٪)، واحد لكل حكاية جاهزة، السطرين متوصلين بوقفة ٠.٣ ثانية. الملفات في `audio/story-01..12.mp3` (٥٠–٧٠ كيلو للملف، ٧٦٤ كيلو الكل، وبتتحمل **عند الطلب** لما الطفل يختار حكاية — مش في أول تحميل).
- **التركيب في الفيلم:** AudioContext ← gain ← MediaStreamDestination، والميكروفون كمان داخل نفس الـgain، فالمسار اللي بيتسجل واحد (راوي + صوت الطفل). الصوت بيبدأ بعد ٠.٣٠ ثانية من أول الفيلم، وبينتهي قبل كارت النهاية.
- **المدة بتتظبط على الصوت:** الحكاية اللي معاها صوت، الفيلم بيطول على قد الراوي (١٠–١٣ ثانية بدل ٩/١٢)، وأزرار المدة بتتقفل مع سطر توضيحي. ولحظة تبديل السطر التاني بقت مربوطة ببداية الجملة التانية في الصوت (`state.line2At`) بدل ٠.٦٤ الثابتة.
- **لو الطفل غيّر كلام الحكاية** الصوت بيتشال لوحده، وبيرجع لو رجّع كلامها. وفيه سويتش «صوت راوي الحكاية» جنب الميكروفون.
- **اتجرب على اللايف** (النتايج في التقرير): تسجيل فعلي لحكاية بصوت، والتأكد إن الفيلم فيه مسار صوت فعلاً (مش بس نوع الملف).
- ملاحظة نشر: رفع الملفات على جيت هاب بالويب كان بيسمّي النسخة «studio16 (2).html» لأن الاسم اتكرر في نفس الجلسة، فاتمسحت النسخ المكررة والملفين اترفعوا باسم studio17.html / studio17.js (نفس الكود بالظبط).

## 2026-12-19 18:30 — studio18/19: التسجيل بالصوت اتصلح (السبب: نوع الملف + عمر الـAudioContext)
- **السبب الحقيقي للتوقف عند ٠.٤٥ ثانية** (مش الـAudioContext نفسه): كروم ما بيعرفش يسجل `video/mp4` بـAAC (الكودك بيقول مدعوم في `isTypeSupported` وبعدين الرمي بيفشل بـNotSupportedError)، فالكود كان بينزل لنوع **فيديو بس** والستريم فيه مسار صوت → المسجل بيقف في أول ثانية.
- **إصلاح ١:** قايمة الأنواع بقت حسب وجود صوت: مع صوت بنجرب mp4+AAC الأول، وبعده mp4+opus، وبعده webm؛ ولو مفيش نوع بيشيل صوت خالص بنشيل الصوت ونسجل فيلم صامت (وسطر بيقول كده) بدل ملف مكسور.
- **إصلاح ٢:** الـAudioContext بيتفتح ويتعمل له resume **جوّه الـclick نفسه** (قبل أي await)، لأن اللي بيتفتح بعد getUserMedia بيقعد suspended والصوت مبيتسجلش.
- **إصلاح ٣:** لو الفيلم طلع أقل من ٤٠ كيلو، الصفحة بتقول للطفل يجرّب تاني بدل ما تنزّل ملف مكسور من غير ما حد يعرف.
- **الإثبات على اللايف** (studio19، موبايل ٣٩٠، كليك حقيقي): حكاية «القطة اللي ضاعت» → mp4 ‏1.36 ميجا، **13.05 ثانية**، وبفك ترميز الصوت من الـblob: قناتين، **11.62 ثانية صوت**، RMS ‏0.0627، peak ‏0.48 — يعني الراوي مسموع مش صمت. الكادر الأخير بيوري السطر التاني والفيلم بيشتغل 0:13.

## 2026-12-19 18:40 — studio20/21/22: الـrig اتحسّن (أطراف، مفاصل، إيد بصوابع، خصلات شعر)
- **الأطراف** بقت بعرض متغيّر: أعرض عند الكتف/الورك (×1.55)، عادية عند المرفق/الركبة، وأرفع عند الرسغ/الكاحل (×0.50–0.52) — بدل عصاية بعرض ثابت. المسار الواحد بيتعمل بـPath2D: شبه منحرفين + دوائر عند المفاصل، بيتعمل لها stroke غامق الأول وبعدين fill، فبيطلع سيلويت نظيف بحدود.
- **المفاصل**: خط ثنية رفيع (alpha ٠.٢٢) عبر الكوع والركبة + دايرة المفصل أوسع شوية من القطعة اللي تحته، فالركبة والكوع بيبانوا.
- **الإيد**: كف مستدير + ٤ صوابع + إبهام، كلهم بحجم h×0.042 (كانت دايرة h×0.026 بس)، ومتوجّهين على امتداد الساعد بـrotate على زاوية القطعة التانية.
- **الشعر**: ٥ خصلات مرسومة بخطوط منحنية (alpha ٠.٤٠) فوق كتلة الشعر بدل شكل واحد.
- **الجيبة**: خصر مضموم بمنحنيين بدل شبه منحرف مسطح، والرجل بقت أعرض (legW من ٠.٠٥٤ لـ٠.٠٦٢).
- **اتجرب بصريًا على اللايف** (720 بكسل، حكاية القطة): الأطراف والمفاصل والإيد والخصلات باينة. **التسجيل اتأكد برضه**: حكاية «أول يوم مدرسة» → mp4 ‏1.37 ميجا، ١٣.٠٥ ثانية.

## 2026-12-19 18:45 — studio23: تورس متشكّل، جزمة حقيقية، ومنطقة آمنة لتيك توك وشورتس
- **التورس**: بدل مستطيل بكتف أفقي — كتف مايل لتحت (من قاعدة الرقبة لبرة)، وسط مضموم (waistY عند ٦٠٪ من طول الجسم)، وحوض أوسع من الوسط. الجسم بقى له سيلويت مش صندوق.
- **الجزمة**: جسم مستدير بقمة (toe cap) وخط كعب + نعل غامق، بدل البيضاوي.
- **المنطقة الآمنة**: الكابشن بقى آخره عند ٧٧.٥٪ من الكادر (تحت الـ٢٠٪ السفلية اللي بتغطيها واجهة تيك توك)، والتدرّج اللي وراه بيقف عند ٨٠٪. العلامة المائية «حكّاوي · © جمال أيمن» نزلت من y=42 لـy=218 (تحت الـ١٥٪ العلوية). اتظبط في المكانين: drawStill وrenderTo.

## 2026-12-19 18:50 — studio24: شريط غامق ورا الكابشن
- بدل التدرّج اللوني: مستطيل أسود ٥٥٪ بحواف مدوّرة (نصف قطر ٢٨) ورا النص، عرضه على قد أطول سطر + ٣٦ بكسل حشو، والنص بقى كريمي #FFF7E8 في الحالتين (عادي وعوالم الحبر). الشريط نفسه آخره عند ٧٧.٥٪ من الكادر، يعني جوه المنطقة الآمنة.
- اتظبط في المكانين: drawStill وrenderTo. الفريم اللي بصيت عليه: النص مقروء فوق القطة والأسفل، والقطة مش متشوّهة.
