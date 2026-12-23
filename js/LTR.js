/* ============================================================
   i18n.js — Arabic + English SEO copy, Full Stack positioning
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
      'brand.role': 'مطوّرة Full Stack',
      'nav.home': 'الرئيسية',
      'nav.about': 'نبذة عني',
      'nav.why': 'لماذا أنا',
      'nav.dev': 'أعمالي',
      'nav.services': 'الخدمات',
      'nav.process': 'طريقة العمل',
      'nav.contact': 'تواصل',
      'nav.skills': 'مهاراتي',
      'nav.platforms': 'منصات العمل الحر',
      'nav.ariaMain': 'التنقل الرئيسي في موقع أريج عوكل',
      'nav.burger': 'فتح القائمة',
      'nav.close': 'إغلاق القائمة',
      'nav.footTitle': 'تواصل سريع',
      'a11y.skip': 'تخطَّ إلى المحتوى الرئيسي',
      'newWindow': ' (يفتح في نافذة جديدة)',
      'toTop': 'العودة إلى أعلى الصفحة',
      'whatsapp': 'تواصل مع أريج عوكل عبر واتساب (يفتح في نافذة جديدة)',
      'cta.freeQuote': 'اطلب عرض سعر مجاني',
      'cta.browseWork': 'شاهد أعمالي',
      'cta.startProject': 'ابدأ مشروعك الآن',
      'cta.downloadCv': 'تنزيل السيرة الذاتية',
      'theme.toggle': 'تفعيل الوضع الداكن',
      'theme.toggleTitle': 'التبديل بين الوضع الفاتح والداكن',
      'hero.available': 'متاحة الآن لمشاريع جديدة',
      'hero.title': 'أبني تطبيقات ويب متكاملة، <em>من الواجهة إلى قاعدة البيانات</em>',
      'hero.lead': 'أنا أريج عوكل، مطوّرة Full Stack بخبرة أكثر من 3 سنوات. أطوّر تطبيقات ويب ولوحات تحكم وصفحات هبوط بـ Laravel وReact، سريعة وآمنة ومتجاوبة مع كل الشاشات، لتقدّم مشروعك بثقة وتحوّل زوّارك إلى عملاء.',
      'hero.promise1': 'عرض سعر مجاني ومكتوب دون أي التزام',
      'hero.promise2': 'نموذج أولي تراجعه وتوافق عليه قبل دفع المبلغ كاملاً',
      'hero.promise3': 'ردّ شخصي مني خلال 24 ساعة',
      'hero.meta.hours': '24 ساعة',
      'hero.meta.hoursLabel': 'أقصى وقت للرد',
      'hero.meta.free': 'مجاني',
      'hero.meta.freeLabel': 'عرض السعر الأول',
      'hero.meta.remote': 'عن بُعد',
      'hero.meta.remoteLabel': 'أعمل مع عملاء حول العالم',
      'hero.portraitAlt': 'أريج عوكل — مطوّرة Full Stack تطور تطبيقات ويب بـ Laravel وReact',
      'hero.card.name': 'أريج عوكل',
      'hero.card.role': 'مطوّرة Full Stack — Laravel وReact',
      'hero.card.badge': 'متاحة لمشروعك',
      'hero.edu.label': 'التعليم',
      'hero.edu.university': 'الجامعة الإسلامية بغزة',
      'hero.edu.major': 'بكالوريوس تكنولوجيا المعلومات — الوسائط المتعددة وتطوير الويب',
      'hero.edu.gpaLabel': 'المعدل التراكمي',
      'about.eyebrow': '01 — نبذة عني',
      'about.title': 'مطوّرة واحدة لمشروعك كاملاً، <em>دون تنسيق بين فرق</em>',
      'about.lead': 'أنا <strong>أريج عوكل</strong>، مطوّرة <strong lang="en">Full Stack</strong> فلسطينية وخريجة تكنولوجيا المعلومات (الوسائط المتعددة وتطوير الويب) من الجامعة الإسلامية بغزة، بخبرة عملية تتجاوز 3 سنوات في تطوير تطبيقات الويب. أتولّى مشروعك من أول سطر في الواجهة الأمامية إلى آخر جدول في قاعدة البيانات.',
      'about.p2': 'أعمل بـ <span lang="en">React</span> و<span lang="en">JavaScript</span> لبناء واجهات سريعة وواضحة بالعربية والإنجليزية، وبـ <span lang="en">Laravel</span> و<span lang="en">PHP</span> لبناء الأنظمة الخلفية وواجهات <span lang="en">REST API</span>، مع قواعد بيانات <span lang="en">MySQL</span> منظمة تنمو مع مشروعك. النتيجة: منتج واحد متكامل، ومسؤول واحد تتحدث إليه مباشرة من الفكرة حتى الإطلاق والدعم.',
      'about.h1.title': 'واجهات أمامية بـ React',
      'about.h1.desc': 'واجهات متجاوبة وسريعة بالعربية (RTL) والإنجليزية، سهلة الاستخدام على الجوال والحاسوب.',
      'about.h2.title': 'أنظمة خلفية بـ Laravel',
      'about.h2.desc': 'تسجيل دخول آمن، صلاحيات مستخدمين، لوحات تحكم، وواجهات REST API تربط كل شيء ببعضه.',
      'about.h3.title': 'قواعد بيانات MySQL',
      'about.h3.desc': 'بنية بيانات مدروسة بجداول وعلاقات نظيفة، سريعة اليوم وقابلة للتوسّع غداً.',
      'about.skills': 'التقنيات والأدوات التي أعمل بها',
      'skills.eyebrow': '02 — مهاراتي',
      'skills.title': 'مهاراتي — <em>عدّة مطوّرة Full Stack كاملة</em>',
      'skills.sub': 'هذه التقنيات التي أبني بها فعلياً: واجهة يراها عميلك، ونظام خلفي يدير عملك، وقاعدة بيانات تحفظ بياناتك بأمان.',
      'skills.frontend.desc': 'واجهات متجاوبة وسريعة بـ HTML5 وCSS3 وJavaScript وReact.js، بالعربية والإنجليزية وعلى كل أحجام الشاشات.',
      'skills.backend.desc': 'أنظمة خلفية منظمة بـ PHP وLaravel، مع واجهات REST API آمنة تصل الواجهة بالبيانات دون تعقيد.',
      'skills.database.desc': 'تصميم قواعد بيانات MySQL بعلاقات مدروسة واستعلامات سريعة، تبقى نظيفة كلما كبر مشروعك.',
      'skills.tools.desc': 'إدارة إصدارات الكود بـ Git وGitHub، فتتابع تقدّم مشروعك خطوة بخطوة وبشفافية كاملة.',
      'soft.title': 'مهارات العمل — <em>ما ستشعر به أثناء التعاون</em>',
      'soft.sub': 'التقنية وحدها لا تكفي. هذه عادات العمل التي تجعل مشروعك يمشي بهدوء من أول رسالة حتى التسليم.',
      'soft.s1.title': 'حل المشكلات',
      'soft.s1.desc': 'أحوّل المتطلبات المعقدة إلى خطوات صغيرة واضحة قابلة للتنفيذ والقياس.',
      'soft.s2.title': 'تواصل واضح',
      'soft.s2.desc': 'أشرح الخيارات التقنية بلغة بسيطة، وأطلعك على التقدّم أولاً بأول دون أن تسأل.',
      'soft.s3.title': 'إدارة الوقت',
      'soft.s3.desc': 'أقسّم المشروع إلى مراحل بمواعيد واقعية، فتعرف دائماً أين وصلنا وما التالي.',
      'soft.s4.title': 'تعلّم مستمر',
      'soft.s4.desc': 'أتابع جديد أدوات تطوير الويب وأوظّفه في مشاريع حقيقية، لا في العروض فقط.',
      'soft.s5.title': 'عمل عن بُعد منظم',
      'soft.s5.desc': 'تواصل موثّق وتسليمات مرحلية واضحة، أينما كان موقعك في العالم.',
      'soft.s6.title': 'انتباه للتفاصيل',
      'soft.s6.desc': 'أراجع الواجهة والكود والأداء قبل التسليم، فلا تفاجئك أخطاء صغيرة بعد الإطلاق.',
      'soft.s7.title': 'تفكير في هدفك أولاً',
      'soft.s7.desc': 'أبدأ من نتيجة المشروع التي تريدها، ثم أختار التقنية التي تخدمها لا العكس.',
      'soft.s8.title': 'التزام بالمواعيد',
      'soft.s8.desc': 'ما نتفق عليه في عرض السعر من نطاق ومدة هو ما تستلمه، دون مفاجآت.',
      'why.eyebrow': '03 — لماذا أنا؟',
      'why.title': 'أربعة أسباب تجعل بدء مشروعك معي <em>قراراً مطمئناً</em>',
      'why.sub': 'كثير من المواقع تعمل، وقليل منها يخدم عملك فعلاً. هذا ما يميّز العمل مع مطوّرة Full Stack واحدة تتولّى كل شيء.',
      'why.c1.title': 'ترى نموذجاً أولياً قبل دفع المبلغ كاملاً',
      'why.c1.desc': 'أعرض عليك نموذجاً أولياً للواجهة أو النظام لتراجعه وتعدّل عليه. إن ناسبك أكملنا، وإن لم يناسبك فلا التزام عليك. المخاطرة الأولى عليّ، لا عليك.',
      'why.c2.title': 'تتحدث إلى من يبني مشروعك فعلاً',
      'why.c2.desc': 'لا وسطاء ولا فريق مبيعات يعدك بما لا يعرف. أنا من يسمع فكرتك، وأنا من يطوّرها، وأنا من يدعمك بعد الإطلاق.',
      'why.c3.title': 'واجهة وخلفية وقاعدة بيانات من شخص واحد',
      'why.c3.desc': 'لن تبحث عن مطوّر واجهات وآخر للخلفية وثالث ينسّق بينهما. بصفتي مطوّرة Full Stack أبني الطبقات كلها متناسقة من اليوم الأول.',
      'why.c4.title': 'أبني للنتيجة، لا للشكل فقط',
      'why.c4.desc': 'التصميم الجميل بداية لا نهاية. كل قرار في الواجهة والكود هدفه أن يفهم الزائر عرضك بسرعة ويثق بك ويتواصل معك.',
      'project.visit': 'زيارة الموقع الحي',
      'project.visitPlatform': 'زيارة المنصة الحية',
      'project.visitApp': 'تجربة التطبيق',
      'project.code': 'عرض الكود',
      'project.githubAria': 'عرض كود المشروع على GitHub (يفتح في نافذة جديدة)',
      'project.codeMenuAria': 'اختر كود الواجهة الأمامية أو النظام الخلفي لعرضه على GitHub (يفتح في نافذة جديدة)',
      'project.frontend': 'كود الواجهة الأمامية',
      'project.backend': 'كود النظام الخلفي',
      'dev.eyebrow': '04 — أعمالي',
      'dev.title': 'مشاريع ويب <em>بنيتها من الصفر</em>',
      'dev.sub': 'ثلاثة مشاريع حقيقية يمكنك زيارتها الآن: موقع مطعم عربي، ومنصة تقييم تكيفي، وتطبيق إدارة مهام Full Stack بلوحة تحكم.',
      'dev.filterAria': 'فلترة مشاريع تطوير الويب حسب النوع',
      'dev.cta.text': 'تريد مشروعاً بهذا المستوى لعملك؟ لنبنِه معاً.',
      'dev.loqma.cat': 'واجهة أمامية — Frontend',
      'dev.loqma.title': 'لُقمة — موقع مطعم عربي معاصر',
      'dev.loqma.desc': 'موقع مطعم عربي متكامل بواجهة أمامية تفاعلية: قائمة طعام قابلة للبحث الفوري، سلة تسوق، وقائمة مفضلة، بالعربية والإنجليزية مع وضع فاتح وداكن وتجربة متجاوبة على كل الشاشات.',
      'dev.next.cat': 'واجهة أمامية + تطبيق ويب تقدمي PWA',
      'dev.next.title': 'NEXT — منصة تقييم تكيفي بالعربية',
      'dev.next.desc': 'منصة عربية كاملة الاتجاه (RTL) بتقييم تكيفي يساعد المستخدم على فهم وضعه وتحديد خطوته التالية، تعمل كتطبيق ويب تقدمي (PWA) حتى دون اتصال، من إنشاء الحساب حتى لوحة التحكم.',
      'dev.mihwar.cat': 'Full Stack — واجهة ونظام خلفي',
      'dev.mihwar.title': 'محور — تطبيق إدارة مهام بلوحة تحكم',
      'dev.mihwar.desc': 'تطبيق إدارة مهام Full Stack بواجهة عربية أنيقة ونظام خلفي متكامل: تسجيل دخول آمن، تنظيم المهام وتتبّع التقدّم، ولوحة تحكم تفاعلية تعطي المستخدم صورة واضحة عن يومه وأهدافه.',
      'services.eyebrow': '05 — الخدمات',
      'services.title': 'خدمات تطوير ويب <em>تغطي مشروعك كاملاً</em>',
      'services.sub': 'سواء احتجت تطبيق ويب متكاملاً، أو واجهة أمامية فقط، أو نظاماً خلفياً وقاعدة بيانات، ستجد هنا ما يناسب مرحلتك الحالية.',
      'services.s1.title': 'تطوير الواجهات الأمامية',
      'services.s1.pain': 'عندك فكرة أو تصميم جاهز وتحتاج واجهة أمامية سريعة يفهمها عميلك من أول نظرة؟',
      'services.s1.desc': 'أطوّر واجهات أمامية متجاوبة بـ React وJavaScript وHTML5 وCSS3، بالعربية والإنجليزية، سريعة التحميل وسهلة الاستخدام على الجوال والحاسوب، وتشمل صفحات الهبوط التي تحوّل الزائر إلى عميل.',
      'services.s1.cta': 'اطلب عرضاً لتطوير واجهة أمامية',
      'services.s2.title': 'تطوير الأنظمة الخلفية',
      'services.s2.pain': 'واجهتك جاهزة وتحتاج من يبني ما وراءها: حسابات مستخدمين وبيانات ومنطق عمل؟',
      'services.s2.desc': 'أطوّر أنظمة خلفية بـ Laravel وPHP تشمل تسجيل دخول آمناً وصلاحيات مستخدمين ولوحات تحكم، وواجهات REST API تربط موقعك أو تطبيقك بالبيانات والخدمات الخارجية بثقة.',
      'services.s2.cta': 'اطلب عرضاً لتطوير نظام خلفي',
      'services.s4.title': 'تصميم قواعد البيانات',
      'services.s4.pain': 'بيانات مشروعك متناثرة وتحتاج بنية منظمة تنمو معك دون فوضى أو بطء؟',
      'services.s4.desc': 'أصمّم قواعد بيانات MySQL بجداول وعلاقات مدروسة واستعلامات سريعة، مع بنية نظيفة يسهل توسيعها وصيانتها كلما زاد عدد مستخدميك وبياناتك.',
      'services.s4.cta': 'اطلب عرضاً لتصميم قاعدة بيانات',
      'services.s3.title': 'تطوير تطبيقات ومواقع الويب',
      'services.s3.pain': 'تحتاج موقعاً أو تطبيق ويب متكاملاً من الصفر، أو موقعك الحالي بطيء ولا يجلب عملاء؟',
      'services.s3.desc': 'بصفتي مطوّرة Full Stack أبني مشروعك كاملاً: واجهة أمامية واضحة، ونظام خلفي بـ Laravel، وقاعدة بيانات MySQL، في منتج واحد سريع وآمن ومتجاوب، جاهز للنمو مع عملك.',
      'services.s3.cta': 'اطلب عرضاً لتطوير تطبيق ويب',
      'platforms.eyebrow': '06 — منصات العمل الحر',
      'platforms.title': 'تفضّل التعاقد عبر <em>منصة عمل حر موثوقة؟</em>',
      'platforms.sub': 'ستجدني أيضاً على مستقل وخمسات، حيث يتم الاتفاق على نطاق العمل والدفع داخل المنصة بشفافية كاملة.',
      'platforms.mostaql.name': 'مستقل',
      'platforms.mostaql.desc': 'ملفي على مستقل لطلب مشاريع تطوير تطبيقات الويب والأنظمة ولوحات التحكم، مع اتفاق واضح على النطاق والمدة داخل المنصة.',
      'platforms.mostaql.cta': 'زيارة ملف أريج عوكل على مستقل',
      'platforms.khamsat.name': 'خمسات',
      'platforms.khamsat.desc': 'خدمات محددة النطاق على خمسات تطلبها مباشرة، مثل تطوير صفحات الهبوط وفحص المواقع وإصلاحها.',
      'platforms.khamsat.cta': 'زيارة ملف أريج عوكل على خمسات',
      'process.eyebrow': '07 — طريقة العمل',
      'process.title': 'من أول رسالة إلى الإطلاق، <em>خطوات واضحة</em>',
      'process.sub': 'لا غموض ولا انتظار طويل. هكذا يمشي مشروعك معي من الفكرة حتى التسليم والدعم.',
      'process.s1.title': 'ترسل فكرة مشروعك',
      'process.s1.desc': 'بضعة أسطر عن الفكرة والجمهور المستهدف والميزانية التقريبية إن وجدت، عبر النموذج أو واتساب.',
      'process.s2.title': 'أردّ عليك خلال 24 ساعة',
      'process.s2.desc': 'بسؤال توضيحي أو موعد لجلسة قصيرة نفهم فيها احتياجك ونحدد الاتجاه الصحيح.',
      'process.s3.title': 'تستلم عرض سعر مكتوباً',
      'process.s3.desc': 'نطاق العمل والسعر والمدة والمخرجات بوضوح كامل، ودون أي التزام منك بالقبول.',
      'process.s4.title': 'نبني ونراجع معاً',
      'process.s4.desc': 'نموذج أولي تراجعه أولاً، ثم تطوير مرحلي مع تحديثات منتظمة حتى الإطلاق والدعم.',
      'faq.eyebrow': '08 — الأسئلة الشائعة',
      'faq.title': 'أسئلة يسألها العملاء <em>قبل أن نبدأ</em>',
      'faq.sub': 'جمعت لك هنا أكثر ما يصلني من أسئلة حول التكلفة والمدة والدفع. وإن لم تجد جوابك، اسألني مباشرة وسأرد خلال 24 ساعة.',
      'faq.q1': 'كم تكلفة تطوير موقع أو تطبيق ويب؟',
      'faq.a1': 'تعتمد التكلفة على حجم المشروع وعدد الصفحات والميزات المطلوبة، مثل لوحات التحكم أو حسابات المستخدمين. بعد أن أفهم فكرتك أرسل لك عرض سعر مكتوباً ومجانياً دون التزام، وإن لم يناسبك يبقى العرض والخطة بين يديك.',
      'faq.q2': 'كم تستغرق مدة تطوير المشروع وتسليمه؟',
      'faq.a2': 'صفحة الهبوط أسرع من تطبيق ويب متكامل بلوحة تحكم وقاعدة بيانات. بعد جلسة الفهم أعطيك جدولاً زمنياً واقعياً بمراحل واضحة، دون وعود لا أستطيع الوفاء بها.',
      'faq.q3': 'فكرتي غير واضحة بعد، من أين أبدأ؟',
      'faq.a3': 'هذا طبيعي، وكثير من العملاء يبدؤون بجملة واحدة عن نشاطهم. نجلس معاً وأطرح الأسئلة الصحيحة حتى تتضح الصورة ونحدد ما يحتاجه مشروعك فعلاً، حتى لو قررت عدم المتابعة بعدها.',
      'faq.q4': 'ماذا بعد تسليم المشروع؟ من يصلح الأعطال؟',
      'faq.a4': 'خلال الفترة الأولى بعد الإطلاق أتولّى التعديلات الصغيرة وإصلاح أي ملاحظات بنفسي. وبعدها نتفق على ترتيب واضح للدعم والصيانة، شهرياً أو عند الحاجة، بحسب طبيعة مشروعك.',
      'faq.q5': 'هل تعملين مع عملاء خارج فلسطين؟',
      'faq.a5': 'نعم، أعمل عن بُعد مع عملاء من مختلف البلدان العربية وحول العالم. التواصل عبر البريد الإلكتروني أو واتساب أو مكالمات الفيديو، بحسب ما يناسبك وتوقيتك.',
      'faq.q6': 'كيف تتم عملية الدفع؟',
      'faq.a6': 'تُدفع دفعة أولى قدرها 30% لبدء العمل، ويُسدَّد المبلغ المتبقي بعد مراجعتك النتيجة النهائية وموافقتك عليها. ونتفق على وسيلة الدفع المناسبة لك قبل أن نبدأ.',
      'contact.eyebrow': '09 — تواصل معي',
      'contact.title': 'عندك مشروع ويب؟ <em>لنبدأ بخطوة مجانية</em>',
      'contact.sub': 'أرسل فكرة مشروعك ولو في جملتين، وستصلك خطة أولية وعرض سعر مبدئي دون أي التزام. أردّ شخصياً خلال 24 ساعة.',
      'contact.available': 'متاحة الآن لاستقبال مشاريع تطوير ويب جديدة',
      'contact.email': 'البريد الإلكتروني',
      'contact.phone': 'الهاتف',
      'contact.whatsapp': 'واتساب',
      'contact.cv': 'السيرة الذاتية',
      'contact.location': 'الموقع',
      'contact.locationValue': 'فلسطين — أعمل عن بُعد مع عملاء حول العالم',
      'contact.promise': 'ردّ شخصي مني — <strong>خلال 24 ساعة</strong>',
      'form.name': 'اسمك',
      'form.namePlaceholder': 'مثال: محمد أحمد',
      'form.email': 'بريدك الإلكتروني',
      'form.subject': 'نوع المشروع',
      'form.type.placeholder': 'اختر نوع المشروع الذي تحتاجه',
      'form.type.landing': 'صفحة هبوط',
      'form.type.website': 'موقع ويب',
      'form.type.webapp': 'تطبيق ويب / لوحة تحكم',
      'form.type.frontend': 'تطوير واجهة أمامية',
      'form.type.backend': 'تطوير نظام خلفي',
      'form.type.database': 'تصميم قاعدة بيانات',
      'form.type.fix': 'إصلاح أو تطوير موقع قائم',
      'form.type.other': 'مشروع آخر',
      'form.budget': 'الميزانية التقريبية (اختياري)',
      'form.budgetPlaceholder': 'مثال: 500 دولار',
      'form.timeline': 'المدة المرغوبة (اختياري)',
      'form.timelinePlaceholder': 'مثال: خلال شهر واحد',
      'form.message': 'تفاصيل مشروعك',
      'form.messagePlaceholder': 'اكتب فكرة المشروع، والجمهور المستهدف، وأهم الميزات التي تحتاجها، والموعد الذي تتمنى الإطلاق فيه...',
      'form.submit': 'أرسل طلبك واحصل على عرض مجاني',
      'form.sending': 'جارٍ إرسال رسالتك...',
      'form.success': 'شكراً {name}، وصلتني رسالتك بنجاح. سأرد عليك شخصياً خلال 24 ساعة.',
      'form.rateLimit': 'لقد أرسلت رسالة قبل قليل. انتظر دقيقة واحدة قبل إرسال رسالة أخرى.',
      'form.validation': 'يرجى تصحيح الحقول المُعلَّمة بالأحمر ثم إعادة الإرسال.',
      'form.error': 'تعذّر إرسال الرسالة. حاول مجدداً، أو راسلني مباشرة على areejoukal@gmail.com.',
      'form.notConfigured': 'نموذج التواصل غير مفعّل حالياً. راسلني مباشرة على areejoukal@gmail.com وسأرد خلال 24 ساعة.',
      'form.err.name': 'من فضلك أدخل اسمك',
      'form.err.email': 'تأكد من صيغة البريد الإلكتروني',
      'form.err.subject': 'اختر نوع المشروع حتى أجهّز لك العرض المناسب',
      'form.err.message': 'أضف تفاصيل أكثر عن مشروعك (10 أحرف على الأقل)',
      'footer.about': 'أريج عوكل، مطوّرة Full Stack أطوّر تطبيقات ويب ولوحات تحكم وصفحات هبوط بـ Laravel وReact، من الواجهة الأمامية إلى قاعدة البيانات، لعملاء حول العالم.',
      'footer.trust1': '✓ عرض سعر مجاني دون التزام',
      'footer.trust2': '✓ نموذج أولي قبل دفع المبلغ كاملاً',
      'footer.trust3': '✓ دعم ومتابعة بعد الإطلاق',
      'footer.navTitle': 'روابط الموقع',
      'footer.servicesTitle': 'خدمات تطوير الويب',
      'footer.contactTitle': 'تواصل معي',
      'footer.copyright': '© {year} أريج عوكل — مطوّرة Full Stack. جميع الحقوق محفوظة.',
      'footer.faqLink': 'الأسئلة الشائعة',
      'filters.all': 'كل المشاريع',
      'meta.title': 'أريج عوكل | مطوّرة Full Stack — تطبيقات ويب بـ Laravel وReact',
      'meta.description': 'أريج عوكل، مطوّرة Full Stack من فلسطين بخبرة أكثر من 3 سنوات. أطوّر تطبيقات ويب ولوحات تحكم وصفحات هبوط بـ Laravel وReact. اطلب عرض سعر مجاني دون أي التزام.'
    },

    en: {
      'lang.label': 'AR',
      'lang.switchTo': 'Switch to Arabic',
      'brand.name': 'Areej Oukal',
      'brand.role': 'Full Stack Developer',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.why': 'Why Me',
      'nav.dev': 'My Work',
      'nav.services': 'Services',
      'nav.process': 'Process',
      'nav.contact': 'Contact',
      'nav.skills': 'My Skills',
      'nav.platforms': 'Freelance Platforms',
      'nav.ariaMain': 'Main navigation on Areej Oukal\'s website',
      'nav.burger': 'Open menu',
      'nav.close': 'Close menu',
      'nav.footTitle': 'Quick contact',
      'a11y.skip': 'Skip to main content',
      'newWindow': ' (opens in a new tab)',
      'toTop': 'Back to top of page',
      'whatsapp': 'Chat with Areej Oukal on WhatsApp (opens in a new tab)',
      'cta.freeQuote': 'Get a free quote',
      'cta.browseWork': 'See my work',
      'cta.startProject': 'Start your project',
      'cta.downloadCv': 'Download my CV',
      'theme.toggle': 'Switch to dark mode',
      'theme.toggleTitle': 'Toggle light and dark mode',
      'hero.available': 'Available now for new projects',
      'hero.title': 'I build complete web apps, <em>from interface to database</em>',
      'hero.lead': 'I\'m Areej Oukal, a Full Stack Developer with 3+ years of experience. I build web apps, dashboards, and landing pages with Laravel and React — fast, secure, and responsive on every screen — so your project earns trust and turns visitors into clients.',
      'hero.promise1': 'A free written quote, with zero obligation',
      'hero.promise2': 'A first prototype you review before paying in full',
      'hero.promise3': 'A personal reply from me within 24 hours',
      'hero.meta.hours': '24 hrs',
      'hero.meta.hoursLabel': 'Maximum reply time',
      'hero.meta.free': 'Free',
      'hero.meta.freeLabel': 'First quote',
      'hero.meta.remote': 'Remote',
      'hero.meta.remoteLabel': 'Working with clients worldwide',
      'hero.portraitAlt': 'Areej Oukal — Full Stack Developer building web apps with Laravel and React',
      'hero.card.name': 'Areej Oukal',
      'hero.card.role': 'Full Stack Developer — Laravel & React',
      'hero.card.badge': 'Available for your project',
      'hero.edu.label': 'Education',
      'hero.edu.university': 'Islamic University of Gaza',
      'hero.edu.major': 'BSc in Information Technology — Multimedia & Web Development',
      'hero.edu.gpaLabel': 'GPA',
      'about.eyebrow': '01 — About Me',
      'about.title': 'One developer for your whole project, <em>no team juggling</em>',
      'about.lead': 'I\'m <strong>Areej Oukal</strong>, a Palestinian <strong>Full Stack Developer</strong> with a BSc in Information Technology (Multimedia & Web Development) from the Islamic University of Gaza and 3+ years of hands-on web development experience. I own your project from the first line of the front-end to the last table in the database.',
      'about.p2': 'I build fast, clear interfaces in Arabic and English with <span>React</span> and <span>JavaScript</span>, back-end systems and <span>REST APIs</span> with <span>Laravel</span> and <span>PHP</span>, and organized <span>MySQL</span> databases that grow with your project. The result: one complete product, and one person you talk to directly from idea to launch and support.',
      'about.h1.title': 'Front-end development with React',
      'about.h1.desc': 'Responsive, fast interfaces in Arabic (RTL) and English that feel effortless on phone and desktop.',
      'about.h2.title': 'Back-end development with Laravel',
      'about.h2.desc': 'Secure login, user roles, dashboards, and REST APIs that connect everything together.',
      'about.h3.title': 'MySQL database design',
      'about.h3.desc': 'Thoughtful data structures with clean tables and relationships — fast today, scalable tomorrow.',
      'about.skills': 'Technologies and tools I work with',
      'skills.eyebrow': '02 — My Skills',
      'skills.title': 'My Skills — <em>a complete Full Stack toolkit</em>',
      'skills.sub': 'The technologies I actually build with: an interface your clients see, a back-end that runs your business, and a database that keeps your data safe.',
      'skills.frontend.desc': 'Responsive, fast front-ends with HTML5, CSS3, JavaScript, and React.js, in Arabic and English on every screen size.',
      'skills.backend.desc': 'Organized back-ends with PHP and Laravel, plus secure REST APIs that connect the interface to your data without the headache.',
      'skills.database.desc': 'MySQL database design with well-planned relationships and fast queries that stay clean as your project grows.',
      'skills.tools.desc': 'Version control with Git and GitHub, so you can follow your project\'s progress step by step, in full transparency.',
      'soft.title': 'Soft Skills — <em>what working with me feels like</em>',
      'soft.sub': 'Technology alone is not enough. These are the working habits that keep your project calm from first message to delivery.',
      'soft.s1.title': 'Problem solving',
      'soft.s1.desc': 'I turn complex requirements into small, clear, measurable steps.',
      'soft.s2.title': 'Clear communication',
      'soft.s2.desc': 'I explain technical options in plain words and update you proactively — you never have to chase me.',
      'soft.s3.title': 'Time management',
      'soft.s3.desc': 'I split the project into stages with realistic dates, so you always know where we are and what is next.',
      'soft.s4.title': 'Continuous learning',
      'soft.s4.desc': 'I keep up with modern web tools and put them to work in real projects, not just demos.',
      'soft.s5.title': 'Organized remote work',
      'soft.s5.desc': 'Documented communication and clear staged deliveries, wherever you are in the world.',
      'soft.s6.title': 'Attention to detail',
      'soft.s6.desc': 'I review the interface, code, and performance before delivery, so small bugs never surprise you after launch.',
      'soft.s7.title': 'Your goal first',
      'soft.s7.desc': 'I start from the outcome you want, then choose the technology that serves it — not the other way around.',
      'soft.s8.title': 'Deadline commitment',
      'soft.s8.desc': 'The scope and timeline in your quote are exactly what you receive. No surprises.',
      'why.eyebrow': '03 — Why Me?',
      'why.title': 'Four reasons starting your project with me <em>feels safe</em>',
      'why.sub': 'Plenty of websites work; few truly serve the business behind them. Here is what one Full Stack Developer owning everything changes for you.',
      'why.c1.title': 'See a prototype before paying in full',
      'why.c1.desc': 'I show you a first prototype of the interface or system to review and refine. If it fits, we continue; if not, you owe nothing. The first risk is on me, not you.',
      'why.c2.title': 'You talk to the person actually building it',
      'why.c2.desc': 'No middlemen and no sales team promising what it does not understand. I hear your idea, I develop it, and I support you after launch.',
      'why.c3.title': 'Front-end, back-end, and database from one person',
      'why.c3.desc': 'No hunting for a front-end developer, a back-end developer, and someone to coordinate them. As a Full Stack Developer, I build every layer in sync from day one.',
      'why.c4.title': 'Built for results, not just looks',
      'why.c4.desc': 'A beautiful design is the starting point, not the finish line. Every interface and code decision aims to help visitors understand your offer fast, trust you, and reach out.',
      'project.visit': 'Visit live site',
      'project.visitPlatform': 'Visit live platform',
      'project.visitApp': 'Try the app',
      'project.code': 'View code',
      'project.githubAria': 'View project code on GitHub (opens in a new tab)',
      'project.codeMenuAria': 'Choose front-end or back-end code to view on GitHub (opens in a new tab)',
      'project.frontend': 'Front-end code',
      'project.backend': 'Back-end code',
      'dev.eyebrow': '04 — My Work',
      'dev.title': 'Web projects <em>I built from scratch</em>',
      'dev.sub': 'Three real projects you can visit right now: an Arabic restaurant website, an adaptive assessment platform, and a Full Stack task management app with a dashboard.',
      'dev.filterAria': 'Filter web development projects by type',
      'dev.cta.text': 'Want a project at this level for your business? Let\'s build it together.',
      'dev.loqma.cat': 'Frontend Development',
      'dev.loqma.title': 'LOQMA — Modern Arabic Restaurant Website',
      'dev.loqma.desc': 'A complete Arabic restaurant website with an interactive front-end: instantly searchable menu, shopping cart, and wishlist, in Arabic and English with light and dark modes and a fully responsive experience.',
      'dev.next.cat': 'Frontend + Progressive Web App (PWA)',
      'dev.next.title': 'NEXT — Arabic Adaptive Assessment Platform',
      'dev.next.desc': 'A full RTL Arabic platform with adaptive assessment that helps users understand their situation and define their next step. It works as an offline-capable PWA, from account creation to the dashboard.',
      'dev.mihwar.cat': 'Full Stack — Front-end & Back-end',
      'dev.mihwar.title': 'Mihwar — Task Management App with Dashboard',
      'dev.mihwar.desc': 'A Full Stack task management app with an elegant Arabic interface and a complete back-end: secure login, task organization and progress tracking, and an interactive dashboard that gives users a clear picture of their day and goals.',
      'services.eyebrow': '05 — Services',
      'services.title': 'Web development services <em>covering your whole project</em>',
      'services.sub': 'Whether you need a complete web app, just a front-end, or a back-end with a database, you will find the right starting point for your stage here.',
      'services.s1.title': 'Frontend Development',
      'services.s1.pain': 'You have an idea or a ready design and need a fast front-end your clients understand at first glance?',
      'services.s1.desc': 'I develop responsive front-ends with React, JavaScript, HTML5, and CSS3, in Arabic and English — fast-loading and easy to use on phone and desktop, including landing pages that turn visitors into clients.',
      'services.s1.cta': 'Get a frontend development quote',
      'services.s2.title': 'Backend Development',
      'services.s2.pain': 'Your interface is ready and you need someone to build what sits behind it: user accounts, data, and business logic?',
      'services.s2.desc': 'I develop back-ends with Laravel and PHP, including secure login, user roles and permissions, and dashboards, plus REST APIs that connect your site or app to data and external services with confidence.',
      'services.s2.cta': 'Get a backend development quote',
      'services.s4.title': 'Database Design',
      'services.s4.pain': 'Your project data is scattered and needs an organized structure that grows with you, without chaos or slowdowns?',
      'services.s4.desc': 'I design MySQL databases with well-planned tables and relationships and fast queries, in a clean structure that stays easy to extend and maintain as your users and data grow.',
      'services.s4.cta': 'Get a database design quote',
      'services.s3.title': 'Web App & Website Development',
      'services.s3.pain': 'You need a complete website or web app from scratch, or your current site is slow and brings no clients?',
      'services.s3.desc': 'As a Full Stack Developer, I build your project end to end: a clear front-end, a Laravel back-end, and a MySQL database, in one fast, secure, responsive product ready to grow with your business.',
      'services.s3.cta': 'Get a web app development quote',
      'platforms.eyebrow': '06 — Freelance Platforms',
      'platforms.title': 'Prefer hiring through <em>a trusted freelance platform?</em>',
      'platforms.sub': 'You will also find me on Mostaql and Khamsat, where scope and payment are agreed inside the platform with full transparency.',
      'platforms.mostaql.name': 'Mostaql',
      'platforms.mostaql.desc': 'My Mostaql profile for web app, system, and dashboard development projects, with scope and timeline agreed clearly inside the platform.',
      'platforms.mostaql.cta': 'Visit Areej Oukal on Mostaql',
      'platforms.khamsat.name': 'Khamsat',
      'platforms.khamsat.desc': 'Fixed-scope services on Khamsat you can order directly, such as landing page development and website checks and fixes.',
      'platforms.khamsat.cta': 'Visit Areej Oukal on Khamsat',
      'process.eyebrow': '07 — Process',
      'process.title': 'From first message to launch, <em>clear steps</em>',
      'process.sub': 'No mystery and no long waits. This is how your project moves with me from idea to delivery and support.',
      'process.s1.title': 'You send your project idea',
      'process.s1.desc': 'A few lines about the idea, your target audience, and an approximate budget if you have one, via the form or WhatsApp.',
      'process.s2.title': 'I reply within 24 hours',
      'process.s2.desc': 'With a clarifying question or a short call where we understand your needs and set the right direction.',
      'process.s3.title': 'You receive a written quote',
      'process.s3.desc': 'Scope, price, timeline, and deliverables in full clarity, with zero obligation to accept.',
      'process.s4.title': 'We build and review together',
      'process.s4.desc': 'A prototype you review first, then staged development with regular updates through launch and support.',
      'faq.eyebrow': '08 — FAQ',
      'faq.title': 'Questions clients ask <em>before we start</em>',
      'faq.sub': 'Here are the questions I receive most about cost, timeline, and payment. If yours is not here, ask me directly and I will reply within 24 hours.',
      'faq.q1': 'How much does developing a website or web app cost?',
      'faq.a1': 'It depends on the project size, number of pages, and features you need, such as dashboards or user accounts. Once I understand your idea, I send a free written quote with no obligation — and if it does not fit, the quote and plan remain yours.',
      'faq.q2': 'How long does development and delivery take?',
      'faq.a2': 'A landing page is faster than a complete web app with a dashboard and database. After our discovery chat, I give you a realistic timeline with clear stages — no promises I cannot keep.',
      'faq.q3': 'My idea is not clear yet. Where do I start?',
      'faq.a3': 'That is completely normal; many clients start with one sentence about their business. We talk it through, I ask the right questions, and we define what your project truly needs — even if you decide not to continue.',
      'faq.q4': 'What happens after delivery? Who fixes issues?',
      'faq.a4': 'During the first period after launch, I personally handle small adjustments and any fixes. After that, we agree on a clear support and maintenance arrangement, monthly or as needed, based on your project.',
      'faq.q5': 'Do you work with clients outside Palestine?',
      'faq.a5': 'Yes, I work remotely with clients across the Arab world and worldwide. We communicate by email, WhatsApp, or video calls, whichever suits you and your time zone.',
      'faq.q6': 'How does payment work?',
      'faq.a6': 'A 30% deposit starts the work, and the remaining balance is paid after you review and approve the final result. We agree on a payment method that suits you before we begin.',
      'contact.eyebrow': '09 — Contact Me',
      'contact.title': 'Have a web project? <em>Start with a free step</em>',
      'contact.sub': 'Send your project idea, even in two sentences, and you will receive an initial plan and a rough quote with zero obligation. I reply personally within 24 hours.',
      'contact.available': 'Available now for new web development projects',
      'contact.email': 'Email',
      'contact.phone': 'Phone',
      'contact.whatsapp': 'WhatsApp',
      'contact.cv': 'Curriculum Vitae',
      'contact.location': 'Location',
      'contact.locationValue': 'Palestine — working remotely with clients worldwide',
      'contact.promise': 'A personal reply from me — <strong>within 24 hours</strong>',
      'form.name': 'Your name',
      'form.namePlaceholder': 'e.g. John Smith',
      'form.email': 'Your email address',
      'form.subject': 'Project type',
      'form.type.placeholder': 'Choose the project type you need',
      'form.type.landing': 'Landing page',
      'form.type.website': 'Website',
      'form.type.webapp': 'Web app / dashboard',
      'form.type.frontend': 'Frontend development',
      'form.type.backend': 'Backend development',
      'form.type.database': 'Database design',
      'form.type.fix': 'Fix or improve an existing site',
      'form.type.other': 'Another project',
      'form.budget': 'Approximate budget (optional)',
      'form.budgetPlaceholder': 'e.g. $500',
      'form.timeline': 'Preferred timeline (optional)',
      'form.timelinePlaceholder': 'e.g. within one month',
      'form.message': 'Your project details',
      'form.messagePlaceholder': 'Describe your project idea, target audience, the key features you need, and when you would like to launch...',
      'form.submit': 'Send and get a free quote',
      'form.sending': 'Sending your message...',
      'form.success': 'Thank you {name}, your message arrived successfully. I will reply personally within 24 hours.',
      'form.rateLimit': 'You just sent a message. Please wait one minute before sending another.',
      'form.validation': 'Please correct the fields marked in red, then send again.',
      'form.error': 'Your message could not be sent. Try again, or email me directly at areejoukal@gmail.com.',
      'form.notConfigured': 'The contact form is currently inactive. Email me directly at areejoukal@gmail.com and I will reply within 24 hours.',
      'form.err.name': 'Please enter your name',
      'form.err.email': 'Please check your email address format',
      'form.err.subject': 'Choose a project type so I can prepare the right quote',
      'form.err.message': 'Add more detail about your project (at least 10 characters)',
      'footer.about': 'Areej Oukal, a Full Stack Developer building web apps, dashboards, and landing pages with Laravel and React, from front-end to database, for clients worldwide.',
      'footer.trust1': '✓ Free quote, zero obligation',
      'footer.trust2': '✓ Prototype before paying in full',
      'footer.trust3': '✓ Support and follow-up after launch',
      'footer.navTitle': 'Site links',
      'footer.servicesTitle': 'Web development services',
      'footer.contactTitle': 'Contact me',
      'footer.copyright': '© {year} Areej Oukal — Full Stack Developer. All rights reserved.',
      'footer.faqLink': 'FAQ',
      'filters.all': 'All projects',
      'meta.title': 'Areej Oukal | Full Stack Developer — Web Apps with Laravel & React',
      'meta.description': 'Areej Oukal, Palestinian Full Stack Developer with 3+ years of experience. I build web apps, dashboards and landing pages with Laravel & React. Free quote.'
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
