/* ============================================================
   i18n.js — Arabic + English (natural, human tone)
   ============================================================ */
'use strict';

(function () {
  const STORAGE_KEY = 'lang';
  const DEFAULT_LANG = 'ar';

  const dict = {
    ar: {
      'lang.label': 'EN',
      'lang.switchTo': 'Switch to English',

      'brand.name': 'أريج عوكل',
      'brand.role': 'مطوّرة ويب Full-Stack',

      'nav.home': 'الرئيسية',
      'nav.about': 'نبذة عني',
      'nav.why': 'لماذا أنا',
      'nav.dev': 'البرمجة',
      'nav.services': 'الخدمات',
      'nav.process': 'طريقة العمل',
      'nav.contact': 'تواصل',
      'nav.skills': 'مهاراتي',
      'nav.platforms': 'منصات العمل الحر',
      'nav.ariaMain': 'التنقل الرئيسي',
      'nav.burger': 'القائمة',
      'nav.close': 'إغلاق القائمة',
      'nav.footTitle': 'تواصل سريع',

      'a11y.skip': 'انتقل إلى المحتوى',
      'newWindow': ' (يفتح في نافذة جديدة)',
      'toTop': 'العودة إلى الأعلى',
      'whatsapp': 'تواصل عبر واتساب (يفتح في نافذة جديدة)',

      'cta.freeQuote': 'اطلب عرضاً مجانياً',
      'cta.browseWork': 'تصفّح أعمالي',
      'cta.startProject': 'ابدأ مشروعك',
      'cta.downloadCv': 'تنزيل CV',

      'theme.toggle': 'تفعيل الوضع الداكن',
      'theme.toggleTitle': 'تبديل الوضع',

      'hero.available': 'متاحة لاستقبال مشاريع جديدة',
      'hero.title': 'موقع يعبّر عن <em>قيمة عملك</em>',
      'hero.lead': 'أبني مواقع وتطبيقات ويب تجعل الزائر يفهم نشاطك من أول نظرة، فيثق بك ويتواصل معك. واجهة أمامية وخلفية ودعم في مكان واحد.',
      'hero.promise1': 'عرض سعر مجاني دون أي التزام',
      'hero.promise2': 'نموذج أولي تراجعه قبل دفع المبلغ كاملاً',
      'hero.promise3': 'ردّ شخصي خلال 24 ساعة',
      'hero.meta.hours': '24 ساعة',
      'hero.meta.hoursLabel': 'وقت الردّ',
      'hero.meta.free': 'مجاني',
      'hero.meta.freeLabel': 'عرض السعر',
      'hero.meta.remote': 'عن بُعد',
      'hero.meta.remoteLabel': 'مع عملاء حول العالم',
      'hero.portraitAlt': 'أريج عوكل — مطوّرة ويب Full-Stack',
      'hero.card.name': 'أريج عوكل',
      'hero.card.role': 'مطوّرة ويب Full-Stack',
      'hero.card.badge': 'متاحة الآن',
      'hero.edu.label': 'التعليم',
      'hero.edu.university': 'الجامعة الإسلامية بغزة',
      'hero.edu.major': 'تكنولوجيا المعلومات — الوسائط المتعددة وتطوير الويب',
      'hero.edu.gpaLabel': 'المعدل',

      'about.eyebrow': '01 — نبذة عني',
      'about.title': 'أبني للويب من <em>الواجهة إلى قاعدة البيانات</em>',
      'about.lead': 'أنا أريج عوكل، مطوّرة <strong lang="en">Full-Stack</strong> وخريجة تخصص الوسائط المتعددة وتطوير الويب. أركّز على بناء واجهات أمامية واضحة وسريعة وربطها بأنظمة خلفية منظّمة، لتصل إلى منتج يعمل بسلاسة على كل الأجهزة.',
      'about.p2': 'من خلال دراستي ومشاريعي، عملت على تطوير تطبيقات ويب باستخدام <span lang="en">Laravel</span> و<span lang="en">MySQL</span>، وبناء واجهات تفاعلية وربطها بالأنظمة الخلفية. أحرص على تطوير مهاراتي باستمرار، وأهتم بالتفاصيل التي تجعل المنتج الرقمي واضحاً وعملياً ويخدم احتياجات مستخدميه.',
      'about.h1.title': 'تطوير الواجهات الأمامية',
      'about.h1.desc': 'بناء واجهات متجاوبة وسريعة بـ React وJavaScript تراعي سهولة الاستخدام.',
      'about.h2.title': 'تطوير الويب',
      'about.h2.desc': 'بناء واجهات المواقع وتطوير الأنظمة الخلفية وقواعد البيانات.',
      'about.h3.title': 'حل المشكلات',
      'about.h3.desc': 'تحليل المتطلبات وتحويل الأفكار إلى حلول برمجية عملية.',
      'about.skills': 'التقنيات والأدوات',

      /* ============ My Skills ============ */
      'skills.eyebrow': '02 — مهاراتي',
      'skills.title': 'My Skills — <em>أدواتي في البناء</em>',
      'skills.sub': 'التقنيات التي أعمل بها فعلياً في مشاريعي، من الواجهة التي يراها المستخدم إلى قاعدة البيانات التي تحفظ بياناته.',
      'skills.frontend.desc': 'واجهات متجاوبة وسريعة تعمل بالعربية والإنجليزية على كل الشاشات.',
      'skills.backend.desc': 'أنظمة خلفية منظمة وواجهات برمجية تربط الواجهة بالبيانات بأمان.',
      'skills.database.desc': 'تصميم قواعد بيانات مرتبة يسهل نموها وصيانتها مع كبر المشروع.',
      'skills.tools.desc': 'إدارة نسخ الكود والعمل المنظم على المشروع خطوة بخطوة.',

      /* ============ Soft Skills ============ */
      'soft.title': 'Soft Skills — <em>كيف أعمل معك</em>',
      'soft.sub': 'المهارات التي تجعل التعاون مع مطوّرة Full-Stack واحدة أسهل من إدارة فريق كامل.',
      'soft.s1.title': 'حل المشكلات',
      'soft.s1.desc': 'أفكك المشكلة الكبيرة إلى خطوات صغيرة قابلة للتنفيذ.',
      'soft.s2.title': 'التواصل مع العميل',
      'soft.s2.desc': 'أشرح الخيارات بلغة بسيطة وأبقيك على اطلاع أولاً بأول.',
      'soft.s3.title': 'إدارة الوقت',
      'soft.s3.desc': 'أقسّم العمل إلى مراحل واضحة بمواعيد واقعية.',
      'soft.s4.title': 'التعلم الذاتي',
      'soft.s4.desc': 'أتابع جديد أدوات الويب وأجرّبه في مشاريع حقيقية.',
      'soft.s5.title': 'العمل عن بُعد',
      'soft.s5.desc': 'تواصل منظم وتسليمات موثقة أينما كنت.',
      'soft.s6.title': 'الانتباه للتفاصيل',
      'soft.s6.desc': 'أراجع الواجهة والكود قبل التسليم لا بعده.',
      'soft.s7.title': 'التفكير التحليلي',
      'soft.s7.desc': 'أبدأ من هدف المشروع لا من شكل الصفحة فقط.',
      'soft.s8.title': 'الالتزام بالمواعيد',
      'soft.s8.desc': 'ما نتفق عليه في العرض هو ما يصلك في وقته.',

      'why.eyebrow': '03 — لماذا أنا؟',
      'why.title': 'أربعة أسباب تمنحك <em>الاطمئنان قبل أن تبدأ</em>',
      'why.sub': 'مواقع كثيرة تعمل، لكن قليلاً منها يجلب عملاء. هذه الفروق ستلمسها من أول تواصل.',
      'why.c1.title': 'ترى العمل قبل دفع المبلغ كاملاً',
      'why.c1.desc': 'أعرض عليك نموذجاً أولياً للواجهة أو النظام. إن أعجبك أكملنا، وإن لم يناسبك فلا إلزام بالاستمرار. الجهد الأول عليّ لا عليك.',
      'why.c2.title': 'تتحدث إليّ مباشرة',
      'why.c2.desc': 'لا وسطاء ولا فريق مبيعات. أنا من يستمع إليك، وأنا من يبني، وأنا من يبقى معك بعد التسليم.',
      'why.c3.title': 'واجهة وخلفية ودعم من شخص واحد',
      'why.c3.desc': 'لن تحتاج إلى البحث عن مطوّر واجهات ومطوّر خلفية ومن ينسّق بينهما. كل شيء في مكان واحد، ولكل مرحلة مسؤول واحد.',
      'why.c4.title': 'التركيز على النتيجة لا على الشكل فقط',
      'why.c4.desc': 'المظهر الجميل وحده لا يكفي. الهدف أن يتحول الزائر إلى عميل، وكل قرار تقني أو بصري يخدم هذا الهدف.',

      /* ============ Project actions ============ */
      'project.visit': 'زيارة الموقع',
      'project.visitPlatform': 'زيارة المنصة',
      'project.visitApp': 'زيارة التطبيق',
      'project.code': 'الكود',
      'project.githubAria': 'عرض كود المشروع على GitHub (يفتح في نافذة جديدة)',
      'project.codeMenuAria': 'اختر الكود الذي تريد عرضه (يفتح في نافذة جديدة)',
      'project.frontend': 'الفرونت اند ',
      'project.backend': ' الباك اند',

      /* ============ Development ============ */
      'dev.eyebrow': '04 — البرمجة',
      'dev.title': 'مشاريع <em>تطوير الويب</em>',
      'dev.sub': 'تطبيقات ومواقع حديثة بمعايير أداء وأمان عالية، من الواجهات التفاعلية إلى الأنظمة الخلفية وقواعد البيانات.',
      'dev.filterAria': 'فلترة مشاريع البرمجة',
      'dev.cta.text': 'أعجبك ما رأيت؟ لنبنِ لك مشروعاً مماثلاً.',

      'dev.loqma.cat': 'Frontend',
      'dev.loqma.title': 'لُقمة — مطعم عربي معاصر',
      'dev.loqma.desc': 'تجربة طعام رقمية متكاملة: قائمة تفاعلية، بحث فوري، سلة تسوق ذكية، ومفضلة — بواجهة عربية وإنجليزية، وضع فاتح وداكن، وأنيميشن احترافي.',

      'dev.next.cat': 'Frontend + PWA',
      'dev.next.title': 'NEXT — منصة تقييم تكيفي',
      'dev.next.desc': 'منصة عربية بتقييم تكيفي تساعد المستخدم على فهم وضعه الحقيقي وتحديد خطوته التالية. متاحة كتطبيق ويب تقدمي (PWA) يعمل دون اتصال، بواجهات عربية كاملة (RTL)، وتدفّق مستخدم متكامل من التسجيل حتى لوحة التحكم.',

      'dev.mihwar.cat': 'Full Stack',
      'dev.mihwar.title': 'محور — تطبيق إدارة مهام',
      'dev.mihwar.desc': 'تطبيق إدارة مهام احترافي بواجهة عربية أنيقة: تنظيم المهام، تتبّع التقدّم، ولوحة تحكم تفاعلية. نسخة الديمو تعمل بالكامل في المتصفح لتجربة التدفّق قبل الاستضافة.',


      /* ============ Services ============ */
      'services.eyebrow': '05 — الخدمات',
      'services.title': 'أيٌّ من هذه <em>يحتاجه مشروعك؟</em>',
      'services.sub': 'اختر الحالة الأقرب إلى وضعك، وستجد تحت كل خدمة ما ستحصل عليه بالتفصيل.',
      'services.s1.title': 'تطوير الواجهات الأمامية',
      'services.s1.pain': 'لديك فكرة أو تصميم جاهز، وتحتاج واجهة أمامية سريعة يفهمها العميل من أول نظرة؟',
      'services.s1.desc': 'أبني واجهات أمامية متجاوبة بـ React وJavaScript، واضحة وسريعة وتعمل بسلاسة على مختلف الأجهزة والشاشات، بالعربية والإنجليزية.',
      'services.s1.cta': 'اطلب عرضاً للواجهة الأمامية',
      'services.s2.title': 'تطوير الأنظمة الخلفية',
      'services.s2.pain': 'عندك واجهة جاهزة وتحتاج من يبني ما وراءها: حسابات وبيانات ومنطق عمل؟',
      'services.s2.desc': 'أطوّر الأنظمة الخلفية بـ Laravel وPHP: تسجيل دخول آمن، صلاحيات مستخدمين، وواجهات برمجية REST تربط موقعك أو تطبيقك بالبيانات.',
      'services.s2.cta': 'اطلب عرضاً للنظام الخلفي',
      'services.s4.title': 'تصميم قواعد البيانات',
      'services.s4.pain': 'بيانات مشروعك متناثرة وتحتاج بنية مرتبة تنمو معك دون فوضى؟',
      'services.s4.desc': 'أصمّم قواعد بيانات MySQL بجداول وعلاقات مدروسة، واستعلامات سريعة، وبنية يسهل توسيعها وصيانتها كلما كبر مشروعك.',
      'services.s4.cta': 'اطلب عرضاً لقاعدة البيانات',
      'services.s3.title': 'تطوير مواقع الويب',
      'services.s3.pain': 'موقعك بطيء، أو لا يجلب عملاء، أو تحتاج إلى موقع جديد من الصفر؟',
      'services.s3.desc': 'أطوّر مواقع وتطبيقات ويب تفاعلية تجمع بين الواجهات الواضحة والوظائف العملية، مع العناية بجودة الكود وتنظيم البيانات والتوافق مع مختلف الأجهزة.',
      'services.s3.cta': 'اطلب عرضاً للموقع',

      /* ============ Freelance Platforms ============ */
      'platforms.eyebrow': '06 — منصات العمل الحر',
      'platforms.title': 'تفضّل التعاقد عبر <em>منصة عمل حر؟</em>',
      'platforms.sub': 'ستجدني على منصتي مستقل وخمسات، حيث يتم التعاقد والدفع داخل المنصة بكل وضوح.',
      'platforms.mostaql.name': 'مستقل',
      'platforms.mostaql.desc': 'ملفي على مستقل لطلب مشاريع تطوير الويب والتطبيقات والاتفاق على نطاق العمل داخل المنصة.',
      'platforms.mostaql.cta': 'زيارة ملفي على مستقل',
      'platforms.khamsat.name': 'خمسات',
      'platforms.khamsat.desc': 'خدمات محددة النطاق على خمسات تطلبها مباشرة، مثل صفحات الهبوط وفحص المواقع.',
      'platforms.khamsat.cta': 'زيارة ملفي على خمسات',

      /* ============ Process ============ */
      'process.eyebrow': '07 — ماذا بعد؟',
      'process.title': 'إن راسلتني، <em>فهذا ما سيحدث</em>',
      'process.sub': 'خطوات واضحة من أول رسالة حتى نهاية المشروع، دون غموض أو انتظار طويل.',
      'process.s1.title': 'ترسل رسالة',
      'process.s1.desc': 'فكرة المشروع والجمهور المستهدف والميزانية التقريبية إن أمكن، في بضعة أسطر.',
      'process.s2.title': 'أردّ خلال 24 ساعة',
      'process.s2.desc': 'بسؤال توضيحي أو بموعد لجلسة قصيرة، بحسب حاجة المشروع.',
      'process.s3.title': 'تستلم عرضاً مكتوباً',
      'process.s3.desc': 'السعر والمدة والمخرجات، دون أي التزام منك.',
      'process.s4.title': 'نبني معاً',
      'process.s4.desc': 'نموذج أولي أولاً، ثم بناء تدريجي مع مراجعات منتظمة.',

      /* ============ FAQ ============ */
      'faq.eyebrow': '08 — أسئلة شائعة',
      'faq.title': 'هل لديك سؤال <em>قبل أن تبدأ؟</em>',
      'faq.sub': 'هذه أكثر الأسئلة التي تصلني. وإن لم تجد جوابك، فاسألني مباشرة.',
      'faq.q1': 'كم تبلغ تكلفة المشروع؟',
      'faq.a1': 'تعتمد على حجمه وعدد صفحاته وميزاته. بعد أن أستمع إلى فكرتك أرسل لك عرضاً واضحاً دون التزام. وإن لم يناسبك السعر، تبقى الخطة بين يديك لتبدأ بها مع من تشاء.',
      'faq.q2': 'كم تستغرق مدة التسليم؟',
      'faq.a2': 'تعتمد على حجم المشروع؛ فالصفحات البسيطة أسرع، والمشاريع المتكاملة تحتاج وقتاً أطول. بعد جلسة الفهم أعطيك جدولاً زمنياً واقعياً، دون وعود لا أستطيع الوفاء بها.',
      'faq.q3': 'ليست لدي فكرة واضحة، فمن أين أبدأ؟',
      'faq.a3': 'هذا طبيعي. كثير من العملاء يبدؤون بجملة واحدة عن نشاطهم. نجلس معاً، وأطرح الأسئلة، ونحدد الاتجاه الصحيح، حتى لو لم نعمل معاً بعد ذلك.',
      'faq.q4': 'ماذا بعد التسليم؟ ومن يصلح الأعطال؟',
      'faq.a4': 'خلال الفترة الأولى بعد التسليم أتولى التعديلات الصغيرة بنفسي. بعد ذلك نتفق على ترتيب واضح للدعم المستمر، شهرياً أو عند الحاجة.',
      'faq.q5': 'هل تعملين مع عملاء خارج فلسطين؟',
      'faq.a5': 'نعم، أعمل عن بُعد مع عملاء من مختلف البلدان، ويتم التواصل عبر البريد الإلكتروني أو Zoom بحسب ما يناسبك.',
      'faq.q6': 'كيف تتم عملية الدفع؟',
      'faq.a6': 'تُدفع دفعة أولى (30%) للبدء، ويُسدَّد الباقي بعد مراجعة النتيجة والموافقة عليها. وتُحدَّد طريقة الدفع بما يناسبك.',

      /* ============ Contact ============ */
      'contact.eyebrow': '09 — تواصل',
      'contact.title': 'هل أنت مستعد للبدء؟ <em>لنتحدث.</em>',
      'contact.sub': 'أرسل فكرة مشروعك ولو في جملتين، وستصلك خطة أولية وسعر مبدئي دون التزام.',
      'contact.available': 'متاحة لاستقبال مشاريع جديدة',
      'contact.email': 'البريد الإلكتروني',
      'contact.phone': 'الهاتف',
      'contact.whatsapp': 'واتساب',
      'contact.cv': 'السيرة الذاتية',
      'contact.location': 'الموقع',
      'contact.locationValue': 'فلسطين — متاحة عن بُعد',
      'contact.promise': 'ردّ شخصي — <strong>خلال 24 ساعة</strong>',

      /* ============ Form ============ */
      'form.name': 'الاسم',
      'form.namePlaceholder': 'اسمك الكامل',
      'form.email': 'البريد الإلكتروني',
      'form.subject': 'نوع المشروع',
      'form.type.placeholder': 'اختر نوع المشروع',
      'form.type.landing': 'صفحة هبوط',
      'form.type.website': 'موقع ويب',
      'form.type.webapp': 'تطبيق ويب / لوحة تحكم',
      'form.type.frontend': 'تطوير واجهة أمامية',
      'form.type.backend': 'تطوير نظام خلفي',
      'form.type.database': 'تصميم قاعدة بيانات',
      'form.type.fix': 'إصلاح أو تطوير موقع قائم',
      'form.type.other': 'شيء آخر',
      'form.budget': 'الميزانية التقريبية (اختياري)',
      'form.budgetPlaceholder': 'ميزانية تقريبية بالدولار',
      'form.timeline': 'المدة المرغوبة (اختياري)',
      'form.timelinePlaceholder': 'مثال: خلال شهر',
      'form.message': 'تفاصيل المشروع',
      'form.messagePlaceholder': 'الفكرة، والجمهور المستهدف، والوقت المتوقع، وأي تفاصيل تساعدني على الفهم أكثر...',
      'form.submit': 'أرسل الرسالة',
      'form.sending': 'جارٍ الإرسال...',
      'form.success': 'شكراً {name} — وصلتني رسالتك وسأرد عليك شخصياً خلال 24 ساعة.',
      'form.rateLimit': 'انتظر دقيقة قبل إرسال رسالة أخرى.',
      'form.validation': 'يرجى تصحيح الحقول المُعلَّمة.',
      'form.error': 'تعذّر إرسال الرسالة. حاول مجدداً أو راسلني على areejoukal@gmail.com.',
      'form.notConfigured': 'النموذج غير مفعّل بعد. يمكنك مراسلتي على areejoukal@gmail.com.',
      'form.err.name': 'أدخل اسمك من فضلك',
      'form.err.email': 'تأكد من صيغة البريد الإلكتروني',
      'form.err.subject': 'أخبرني بنوع المشروع',
      'form.err.message': 'أضف تفاصيل أكثر (10 أحرف على الأقل)',

      /* ============ Footer ============ */
      'footer.about': 'أبني مواقع وتطبيقات ويب تُبرز قيمة عملك وتجلب لك عملاء: واجهة أمامية وخلفية ودعم في مكان واحد.',
      'footer.trust1': '✓ عرض سعر مجاني',
      'footer.trust2': '✓ نموذج أولي قبل الدفع الكامل',
      'footer.trust3': '✓ دعم بعد التسليم',
      'footer.navTitle': 'التنقّل',
      'footer.servicesTitle': 'الخدمات',
      'footer.contactTitle': 'تواصل',
      'footer.copyright': '© {year} أريج عوكل — جميع الحقوق محفوظة.',
      'footer.faqLink': 'الأسئلة الشائعة',

      'filters.all': 'الكل',

      'meta.title': 'أريج عوكل | Areej Oukal — مطوّرة ويب Full-Stack',
      'meta.description': 'أريج عوكل (Areej Oukal) مطوّرة ويب Full-Stack من فلسطين. أبني مواقع وتطبيقات ويب بـ Laravel وReact، من الواجهة الأمامية إلى قاعدة البيانات. عرض سعر مجاني.'
    },

    /* ============================================================
       English — natural, friendly, human tone
       ============================================================ */
    en: {
      'lang.label': 'AR',
      'lang.switchTo': 'Switch to Arabic',

      'brand.name': 'Areej Oukal',
      'brand.role': 'Full-Stack Web Developer',

      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.why': 'Why Me',
      'nav.dev': 'Dev',
      'nav.services': 'Services',
      'nav.process': 'Process',
      'nav.contact': 'Contact',
      'nav.skills': 'My Skills',
      'nav.platforms': 'Freelance Platforms',
      'nav.ariaMain': 'Main navigation',
      'nav.burger': 'Menu',
      'nav.close': 'Close menu',
      'nav.footTitle': 'Quick contact',

      'a11y.skip': 'Skip to content',
      'newWindow': ' (opens in a new tab)',
      'toTop': 'Back to top',
      'whatsapp': 'Chat on WhatsApp (opens in a new tab)',

      'cta.freeQuote': 'Get a free quote',
      'cta.browseWork': 'See my work',
      'cta.startProject': 'Start your project',
      'cta.downloadCv': 'Download CV',

      'theme.toggle': 'Switch to dark mode',
      'theme.toggleTitle': 'Toggle theme',

      'hero.available': 'Open for new projects',
      'hero.title': 'A website that shows <em>what your work is worth</em>',
      'hero.lead': 'I build websites and web apps that make people get what you do the moment they land on your page — so they trust you and reach out. Front-end, back-end, and support, all from one person.',
      'hero.promise1': 'A free quote, no strings attached',
      'hero.promise2': 'A first draft you review before paying in full',
      'hero.promise3': 'A real reply from me within 24 hours',
      'hero.meta.hours': '24 hrs',
      'hero.meta.hoursLabel': 'Reply time',
      'hero.meta.free': 'Free',
      'hero.meta.freeLabel': 'Quote',
      'hero.meta.remote': 'Remote',
      'hero.meta.remoteLabel': 'Working with clients worldwide',
      'hero.portraitAlt': 'Areej Oukal — Full-Stack Web Developer',
      'hero.card.name': 'Areej Oukal',
      'hero.card.role': 'Full-Stack Web Developer',
      'hero.card.badge': 'Available now',
      'hero.edu.label': 'Education',
      'hero.edu.university': 'Islamic University of Gaza',
      'hero.edu.major': 'IT — Multimedia & Web Development',
      'hero.edu.gpaLabel': 'GPA',

      'about.eyebrow': '01 — About Me',
      'about.title': 'From interface to database, <em>I build for the web</em>',
      'about.lead': 'Hi, I\'m Areej — a <strong>full-stack developer</strong> with a background in multimedia and web development. I focus on fast, clear front-ends wired to well-organized back-ends, so the result works smoothly on every device.',
      'about.p2': 'Through my studies and personal projects, I\'ve built web apps with <span>Laravel</span> and <span>MySQL</span>, and created interactive interfaces that talk to back-end systems. I\'m always learning, and I care about the small details that make a product feel clear and actually useful.',
      'about.h1.title': 'Front-end development',
      'about.h1.desc': 'Responsive, fast interfaces built with React and JavaScript.',
      'about.h2.title': 'Web development',
      'about.h2.desc': 'Front-ends, back-ends, and databases — built to work together.',
      'about.h3.title': 'Problem solving',
      'about.h3.desc': 'Turning fuzzy ideas into software that actually works.',
      'about.skills': 'Tech & tools',

      /* ============ My Skills ============ */
      'skills.eyebrow': '02 — My Skills',
      'skills.title': 'My Skills — <em>the tools I build with</em>',
      'skills.sub': 'The technologies I actually use in my projects, from the interface your visitors see to the database that stores their data.',
      'skills.frontend.desc': 'Responsive, fast interfaces in Arabic and English, on every screen size.',
      'skills.backend.desc': 'Organized back-ends and APIs that connect the interface to your data safely.',
      'skills.database.desc': 'Tidy database designs that stay easy to grow and maintain as your project scales.',
      'skills.tools.desc': 'Version control and an organized, step-by-step way of working on your project.',

      /* ============ Soft Skills ============ */
      'soft.title': 'Soft Skills — <em>how I work with you</em>',
      'soft.sub': 'The skills that make working with one full-stack developer easier than managing a whole team.',
      'soft.s1.title': 'Problem solving',
      'soft.s1.desc': 'I break big problems into small, doable steps.',
      'soft.s2.title': 'Client communication',
      'soft.s2.desc': 'I explain your options in plain words and keep you posted.',
      'soft.s3.title': 'Time management',
      'soft.s3.desc': 'I split the work into clear stages with realistic dates.',
      'soft.s4.title': 'Self-learning',
      'soft.s4.desc': 'I keep up with new web tools and test them on real projects.',
      'soft.s5.title': 'Remote work',
      'soft.s5.desc': 'Organized communication and documented deliveries, wherever you are.',
      'soft.s6.title': 'Attention to detail',
      'soft.s6.desc': 'I review the interface and the code before delivery, not after.',
      'soft.s7.title': 'Analytical thinking',
      'soft.s7.desc': 'I start from your project goal, not just how the page looks.',
      'soft.s8.title': 'Meeting deadlines',
      'soft.s8.desc': 'What we agree on in the quote is what you get, on time.',

      'why.eyebrow': '03 — Why Me?',
      'why.title': 'Four reasons you can <em>relax before we start</em>',
      'why.sub': 'Plenty of websites work. Very few bring in clients. You\'ll notice the difference from our very first chat.',
      'why.c1.title': 'You see the work before you pay in full',
      'why.c1.desc': 'I show you a first draft of the design or app. If you like it, we keep going. If not, no hard feelings — you don\'t owe me anything. That first round of work is on me.',
      'why.c2.title': 'You talk to me, not a sales team',
      'why.c2.desc': 'No middlemen. I\'m the one who listens to you, the one who builds it, and the one still around after launch.',
      'why.c3.title': 'One person for front-end, back-end, and support',
      'why.c3.desc': 'You won\'t need to hunt down a front-end developer, a back-end developer, and someone to keep them in sync. It\'s all in one place, with one person in charge at every step.',
      'why.c4.title': 'I care about results, not just looks',
      'why.c4.desc': 'A pretty site alone won\'t cut it. The goal is turning visitors into customers — and every interface and code decision is made with that in mind.',

      /* ============ Project actions ============ */
      'project.visit': 'Visit site',
      'project.visitPlatform': 'Visit platform',
      'project.visitApp': 'Visit app',
      'project.code': 'Code',
      'project.githubAria': 'View project code on GitHub (opens in a new window)',
      'project.codeMenuAria': 'Choose which code to view (opens in a new window)',
      'project.frontend': 'Frontend',
      'project.backend': 'Backend ',

      /* ============ Development ============ */
      'dev.eyebrow': '04 — Development',
      'dev.title': 'Web <em>development work</em>',
      'dev.sub': 'Modern apps and websites built to be fast and safe — from interactive front-ends all the way down to the database.',
      'dev.filterAria': 'Filter development projects',
      'dev.cta.text': 'Like what you see? Let\'s build something like it for you.',

      'dev.loqma.cat': 'Frontend',
      'dev.loqma.title': 'LOQMA — Modern Arabic Restaurant',
      'dev.loqma.desc': 'A complete digital dining experience: interactive menu, instant search, smart cart, and wishlist — in Arabic & English, light & dark modes, with professional animations.',

      'dev.next.cat': 'Frontend + PWA',
      'dev.next.title': 'NEXT — Adaptive Assessment Platform',
      'dev.next.desc': 'An Arabic adaptive assessment platform that helps users understand their real situation and define their next step. Available as an offline-capable PWA with full RTL Arabic interfaces and a complete user flow from signup to dashboard.',

      'dev.mihwar.cat': 'Full Stack',
      'dev.mihwar.title': 'Mihwar — Task Manager App',
      'dev.mihwar.desc': 'A full-fledged task management system with an authentic Arabic interface: smart task organization, precise progress tracking, and an interactive dashboard that gives users a clear picture of their day and goals. Secure authentication, structured data, and a seamless workflow from signup to the last completed task.',


      /* ============ Services ============ */
      'services.eyebrow': '05 — Services',
      'services.title': 'Which of these <em>does your project need?</em>',
      'services.sub': 'Pick the one closest to your situation — under each, you\'ll find exactly what you get.',
      'services.s1.title': 'Frontend development',
      'services.s1.pain': 'You\'ve got an idea or a ready design and need a fast front-end people "get" the second they see it?',
      'services.s1.desc': 'I build responsive front-ends with React and JavaScript — clear, fast, and smooth on any device, in Arabic and English.',
      'services.s1.cta': 'Get a frontend quote',
      'services.s2.title': 'Backend development',
      'services.s2.pain': 'You have a ready interface and need someone to build what sits behind it — accounts, data, and business logic?',
      'services.s2.desc': 'I build back-ends with Laravel and PHP: secure login, user roles and permissions, and REST APIs that connect your site or app to its data.',
      'services.s2.cta': 'Get a backend quote',
      'services.s4.title': 'Database design',
      'services.s4.pain': 'Your project data is scattered and needs a tidy structure that grows with you?',
      'services.s4.desc': 'I design MySQL databases with well-planned tables and relationships, fast queries, and a structure that stays easy to extend and maintain.',
      'services.s4.cta': 'Get a database quote',
      'services.s3.title': 'Web development',
      'services.s3.pain': 'Your site is slow, isn\'t bringing in clients, or you need a brand-new one from scratch?',
      'services.s3.desc': 'I build interactive websites and web apps that combine clear interfaces with features that work — with clean code, organized data, and layouts that hold up on any screen.',
      'services.s3.cta': 'Get a website quote',

      /* ============ Freelance Platforms ============ */
      'platforms.eyebrow': '06 — Freelance Platforms',
      'platforms.title': 'Prefer hiring through <em>a freelance platform?</em>',
      'platforms.sub': 'You will find me on Mostaql and Khamsat, where contracting and payment happen inside the platform, in the open.',
      'platforms.mostaql.name': 'Mostaql',
      'platforms.mostaql.desc': 'My Mostaql profile for web and app development projects, with the scope agreed inside the platform.',
      'platforms.mostaql.cta': 'Visit my Mostaql profile',
      'platforms.khamsat.name': 'Khamsat',
      'platforms.khamsat.desc': 'Fixed-scope services on Khamsat that you can order directly, like landing pages and website checks.',
      'platforms.khamsat.cta': 'Visit my Khamsat profile',

      /* ============ Process ============ */
      'process.eyebrow': '07 — What\'s next?',
      'process.title': 'Message me, and <em>here\'s what happens</em>',
      'process.sub': 'Clear steps from your first message to launch day — no mystery, no long waits.',
      'process.s1.title': 'You send a message',
      'process.s1.desc': 'A few lines about your idea, who it\'s for, and roughly what your budget looks like.',
      'process.s2.title': 'I reply within 24 hours',
      'process.s2.desc': 'With a quick question, or a short call if the project needs one.',
      'process.s3.title': 'You get a written quote',
      'process.s3.desc': 'Price, timeline, and what you\'ll get — with zero obligation.',
      'process.s4.title': 'We build it together',
      'process.s4.desc': 'A first draft, then steady progress with regular check-ins.',

      /* ============ FAQ ============ */
      'faq.eyebrow': '08 — FAQ',
      'faq.title': 'Any questions <em>before we start?</em>',
      'faq.sub': 'These are the ones I hear most. If yours isn\'t here, just ask.',
      'faq.q1': 'How much does a project cost?',
      'faq.a1': 'It depends on the size, how many pages, and what features you need. After I hear your idea, I\'ll send you a clear quote with no obligation. And if the price isn\'t right for you, the plan is still yours — take it and run with it wherever you like.',
      'faq.q2': 'How long does it take?',
      'faq.a2': 'Depends on the project. Simple pages are quick; fuller apps take longer. After we chat, I\'ll give you a realistic timeline — no promises I can\'t keep.',
      'faq.q3': 'I don\'t really have a clear idea yet. Where do I start?',
      'faq.a3': 'Totally normal. A lot of clients start with just one sentence about their business. We talk it through, I ask questions, and we figure out the right direction — even if we end up not working together.',
      'faq.q4': 'What happens after launch? Who fixes things if something breaks?',
      'faq.a4': 'For the first stretch after launch, I handle small fixes myself. After that, we agree on a clear arrangement for ongoing support — monthly, or just when you need it.',
      'faq.q5': 'Do you work with clients outside Palestine?',
      'faq.a5': 'Yes — I work remotely with clients in lots of different countries, and we chat by email or Zoom, whatever works best for you.',
      'faq.q6': 'How does payment work?',
      'faq.a6': 'A 30% deposit gets things started, and the rest is paid once you\'ve reviewed the result and you\'re happy with it. We can set up the payment method in whatever way works for you.',

      /* ============ Contact ============ */
      'contact.eyebrow': '09 — Contact',
      'contact.title': 'Ready to start? <em>Let\'s talk.</em>',
      'contact.sub': 'Send me your idea — even just two sentences — and you\'ll get a first plan and a rough price, with no obligation.',
      'contact.available': 'Open for new projects',
      'contact.email': 'Email',
      'contact.phone': 'Phone',
      'contact.whatsapp': 'WhatsApp',
      'contact.cv': 'Curriculum Vitae',
      'contact.location': 'Location',
      'contact.locationValue': 'Palestine — working remotely',
      'contact.promise': 'A real reply from me — <strong>within 24 hours</strong>',

      /* ============ Form ============ */
      'form.name': 'Name',
      'form.namePlaceholder': 'Your full name',
      'form.email': 'Email',
      'form.subject': 'Project type',
      'form.type.placeholder': 'Choose a project type',
      'form.type.landing': 'Landing page',
      'form.type.website': 'Website',
      'form.type.webapp': 'Web app / dashboard',
      'form.type.frontend': 'Frontend development',
      'form.type.backend': 'Backend development',
      'form.type.database': 'Database design',
      'form.type.fix': 'Fix or improve an existing site',
      'form.type.other': 'Something else',
      'form.budget': 'Approximate budget (optional)',
      'form.budgetPlaceholder': 'Approximate budget in USD',
      'form.timeline': 'Preferred timeline (optional)',
      'form.timelinePlaceholder': 'e.g. within a month',
      'form.message': 'Project details',
      'form.messagePlaceholder': 'Your idea, who it\'s for, when you\'d like it done, and anything else that helps me understand...',
      'form.submit': 'Send message',
      'form.sending': 'Sending...',
      'form.success': 'Thanks {name} — got your message. I\'ll reply within 24 hours.',
      'form.rateLimit': 'Hang on a minute before sending another message.',
      'form.validation': 'Please fix the highlighted fields.',
      'form.error': 'Something went wrong sending your message. Try again, or email me at areejoukal@gmail.com.',
      'form.notConfigured': 'The form isn\'t set up yet. You can email me at areejoukal@gmail.com.',
      'form.err.name': 'Please enter your name',
      'form.err.email': 'Please check your email address',
      'form.err.subject': 'Let me know what kind of project this is',
      'form.err.message': 'Add a bit more detail (at least 10 characters)',

      /* ============ Footer ============ */
      'footer.about': 'I build websites and web apps that show off what your business does — and bring you clients. Front-end, back-end, and support, all in one place.',
      'footer.trust1': '✓ Free quote',
      'footer.trust2': '✓ First draft before full payment',
      'footer.trust3': '✓ Support after launch',
      'footer.navTitle': 'Site',
      'footer.servicesTitle': 'Services',
      'footer.contactTitle': 'Contact',
      'footer.copyright': '© {year} Areej Oukal — All rights reserved.',
      'footer.faqLink': 'FAQ',

      'filters.all': 'All',

      'meta.title': 'Areej Oukal | أريج عوكل — Full-Stack Web Developer',
      'meta.description': 'Areej Oukal is a Palestinian full-stack web developer building websites and web apps with Laravel and React, from front-end to database. Get a free quote.'
    }
  };

  const get = (lang, key) => (dict[lang] && dict[lang][key]) || (dict[DEFAULT_LANG] && dict[DEFAULT_LANG][key]) || key;
  const interpolate = (str, vars) =>
    String(str).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));

  let currentLang = DEFAULT_LANG;

  function applyLang(lang) {
    currentLang = lang;
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = get(lang, key);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      el.innerHTML = get(lang, key);
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(',').forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, get(lang, key));
      });
    });

    const year = new Date().getFullYear();
    const copyEl = document.querySelector('.footer__copy');
    if (copyEl) copyEl.innerHTML = interpolate(get(lang, 'footer.copyright'), { year });

    const btn = document.getElementById('lang-toggle');
    if (btn) {
      const label = btn.querySelector('.lang-toggle__label');
      if (label) label.textContent = get(lang, 'lang.label');
      btn.setAttribute('aria-label', get(lang, 'lang.switchTo'));
    }

    document.title = get(lang, 'meta.title');
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', get(lang, 'meta.description'));
    const setMeta = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.setAttribute('content', val);
    };
    setMeta('meta[property="og:locale"]', lang === 'ar' ? 'ar_AR' : 'en_US');
    setMeta('meta[property="og:locale:alternate"]', lang === 'ar' ? 'en_US' : 'ar_AR');
    setMeta('meta[property="og:title"]', get(lang, 'meta.title'));
    setMeta('meta[property="og:description"]', get(lang, 'meta.description'));
    setMeta('meta[name="twitter:title"]', get(lang, 'meta.title'));
    setMeta('meta[name="twitter:description"]', get(lang, 'meta.description'));

    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function setLang(lang, animate) {
    if (lang !== 'ar' && lang !== 'en') lang = DEFAULT_LANG;
    if (animate) {
      document.documentElement.classList.add('theme-transition');
      setTimeout(() => document.documentElement.classList.remove('theme-transition'), 400);
    }
    applyLang(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { }
  }

  function init() {
    let lang = DEFAULT_LANG;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'ar' || stored === 'en') lang = stored;
      /* أول زيارة: العربية افتراضيًا مهما كانت لغة المتصفح */
    } catch (e) { }

    setLang(lang, false);

    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        setLang(currentLang === 'ar' ? 'en' : 'ar', true);
      });
    }
  }

  window.i18n = {
    t: (key, vars) => interpolate(get(currentLang, key), vars),
    getLang: () => currentLang,
    setLang
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
