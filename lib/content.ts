export type Locale = "en" | "ar";

export type Service = {
  title: string;
  text: string;
};

export type Copy = {
  dir: "ltr" | "rtl";
  languageName: string;
  nav: Record<string, string>;
  labels: Record<string, string>;
  hero: { eyebrow: string; title: string; text: string; primary: string; secondary: string };
  why: { eyebrow: string; title: string; paragraphs: string[]; pillars: { title: string; text: string }[] };
  who: { eyebrow: string; title: string; paragraphs: string[]; facts: string[] };
  vision: { vision: string; mission: string };
  services: Service[];
  security: { title: string; text: string; assessment: string[]; protection: string[] };
  software: { applications: string; custom: string };
  marketing: { marketing: string; branding: string };
  ai: { title: string; text: string; items: string[] };
  hardware: { text: string; items: string[] };
  strategy: { title: string; text: string; steps: { n: string; title: string; text: string }[] };
  sectors: { text: string; items: string[] };
  clients: { intro: string; government: string[]; private: string[] };
  values: { title: string; text: string }[];
  leaders: { name: string; role: string; bio: string }[];
  locations: { title: string; address: string }[];
  contact: { title: string; text: string; email: string; phone: string; web: string; linkedin: string };
};

export const content: Record<Locale, Copy> = {
  en: {
    dir: "ltr",
    languageName: "العربية",
    nav: { home: "Home", about: "About", services: "Services", security: "Security", solutions: "Solutions", industries: "Industries", clients: "Clients", contact: "Contact" },
    labels: {
      explore: "Explore our services", readMore: "Read more", about: "About ATM Group", whatWeDo: "What we do",
      servicesTitle: "Scalable technology services, one accountable team", experience: "Years of experience",
      projects: "Successful projects", security: "Security & compliance", assessment: "Assessment & integration",
      protection: "Infrastructure protection", applications: "Applications", customSoftware: "Custom software",
      marketing: "Marketing", branding: "Branding", ai: "AI-powered vision & safety", hardware: "Hardware, sourced and supported",
      strategy: "How we get to a strategy", sectors: "Who we serve", partners: "Our technology partners",
      clients: "Our clients", publicSector: "Government & public sector", privateSector: "Private sector",
      leadership: "The people behind it", values: "What we won’t compromise on", locations: "Where we work",
      getInTouch: "Let’s talk", menu: "Menu", close: "Close", home: "Home", page: "Page", emailUs: "Email us",
      callUs: "Call us", allServices: "View all services", egyptSaudi: "Egypt & Saudi Arabia",
    },
    hero: {
      eyebrow: "Technology Solutions Partner",
      title: "The trusted technology partner clients call first.",
      text: "Infrastructure, security, software, data, web, hardware, and marketing — delivered by one accountable team.",
      primary: "Explore our services",
      secondary: "Talk to our team",
    },
    why: {
      eyebrow: "Why ATM Group Exists",
      title: "Technology that is built to grow with the organization behind it.",
      paragraphs: [
        "Most organizations don't fail at technology because they lack ambition. They fail because the infrastructure, security, and software decisions made early on were never built to grow with them.",
        "ATM Group closes that gap. We audit what an organization already runs, build what it's missing, and stay accountable for how the technology performs once it's live.",
        "Since 2010, that has meant working across infrastructure, digital consulting, information security, application development, data management, and web development, plus custom software, hardware procurement, and marketing execution, delivered by one accountable team instead of five disconnected vendors.",
      ],
      pillars: [
        { title: "One Team", text: "A single point of contact across every discipline, not a different vendor for each one." },
        { title: "Public and Private", text: "Delivery experience across government and commercial clients." },
        { title: "Built to Last", text: "The same team stays responsible after go-live as before it." },
      ],
    },
    who: {
      eyebrow: "Who We Are",
      title: "Enterprise-grade IT solutions across Egypt and Saudi Arabia.",
      paragraphs: [
        "ATM Group is an Egyptian technology company, established in 2010 to bring enterprise-grade IT solutions to government and private sector organizations in Egypt, a mandate that has since extended into Saudi Arabia.",
        "The company was never built around a single product. It was built around a simpler idea: understand what an organization actually needs before recommending what to buy, and remain accountable for how that decision performs long after the contract is signed.",
      ],
      facts: ["Founded: 2010, in Egypt", "Headquarters: 6th of October City, Giza", "Branch Office: Olaya District, Riyadh, Saudi Arabia", "Sectors Served: Government and private sector"],
    },
    vision: {
      vision: "To be the most effective, most reliable ICT partner in the Middle East and North Africa — not the biggest name in the market, but the one clients call first when something has to work.",
      mission: "Every project is carried from planning through execution by the same team. Our engineers train continuously, so the technology we recommend today still makes sense three years from now.",
    },
    services: [
      { title: "Infrastructure", text: "Automating manual processes and securing the networks underneath them." },
      { title: "Digital Consulting", text: "Auditing what's already running and building the roadmap to fix what's holding it back." },
      { title: "Information Security", text: "Independent risk assessment, identity and access control, encryption, and firewalls." },
      { title: "Application Development", text: "iOS, Android, and web applications, including e-commerce platforms." },
      { title: "Data Management", text: "Archiving, cataloging, and master data management, with data privacy built in." },
      { title: "Web Development", text: "CMS-driven websites with an admin panel that non-technical teams can actually use." },
    ],
    security: {
      title: "Security & Compliance, Built In",
      text: "Government and enterprise buyers don't ask whether a vendor does security. They ask how. ATM Group starts with an independent risk assessment of what's already in place, then integrates identity and access control, encryption, and firewall protection around it. That same discipline carries through to infrastructure, where compliance, threat protection, and disaster recovery are designed into a network from the start.",
      assessment: ["Independent risk assessment", "Identity & access authentication", "Encryption & firewall integration", "Data normalizing & cleansing", "Legacy data mapping & transformation"],
      protection: ["Compliance management", "Threat protection", "Governance & rights management", "Backup & disaster recovery", "Network security & multi-device management"],
    },
    software: {
      applications: "iOS, Android, and web applications including e-commerce platforms built around what a business is actually trying to solve, not a generic template. Every corporate website runs on a custom CMS with an admin panel built for non-technical teams to manage.",
      custom: "Software built to a client's specific requirements, integrated into the systems already in place, and supported long after launch, including a cloud platform deployed into healthcare institutions and private-sector HR functions such as payroll.",
    },
    marketing: {
      marketing: "SEO, websites, social, and email campaigns, measured against what actually moves the needle and reported back in a way that shapes the next campaign.",
      branding: "Brand identity, social media design, and the brand loyalty and engagement work that keeps a brand recognizable long after a single campaign ends.",
    },
    ai: {
      title: "AI-Powered Vision & Safety",
      text: "Not every capability needs to be built from scratch; some need the right partner. ATM Group brings the video analytics and computer vision technology of Incoresoft, a European company founded in 2015, into the region under the VEZHA product line. The underlying AI models are Incoresoft's; ATM Group manages deployment, integration, and local support across retail, industry, education, transportation, and private property.",
      items: ["License Plate Recognition", "Face Recognition", "Object Detection", "Hard Hat Detection", "Traffic Analytics", "Crowd Monitoring", "Queue Detection", "Heatmap Analysis"],
    },
    hardware: {
      text: "ATM Group supplies computing hardware — laptops, servers, monitors, printers, and networking equipment — for organizations that would rather work with one accountable partner than manage five separate vendor relationships.",
      items: ["Laptops & Notebooks", "Servers & Data Center Equipment", "Monitors & Displays", "Printers & Scanners", "Networking Equipment", "Computing Supplies"],
    },
    strategy: {
      title: "How We Get to a Strategy",
      text: "We listen before we recommend. Every digital consulting engagement moves through the same four steps.",
      steps: [
        { n: "01", title: "Discovery", text: "Who the client actually is, beyond the org chart." },
        { n: "02", title: "Competitor Analysis", text: "Sizing up what rivals are doing, and doing well." },
        { n: "03", title: "Audience Research", text: "Defining the people the client is really building for." },
        { n: "04", title: "Building a Strategy", text: "Turning that insight into a plan someone can execute." },
      ],
    },
    sectors: {
      text: "ATM Group works with government bodies and private sector organizations, with delivery experience spanning education and healthcare. Our AI vision and safety technology extends that reach further into retail, industrial facilities, transportation hubs, and residential communities — anywhere identifying a person, vehicle, or object in real time matters.",
      items: ["Government", "Private Enterprise", "Education", "Healthcare", "Retail & Industry", "Transportation & Public Safety"],
    },
    clients: {
      intro: "ATM Group has delivered technology and infrastructure work for government bodies and private sector organizations across Egypt and Saudi Arabia. A representative sample:",
      government: ["Ministry of Health, Kingdom of Saudi Arabia", "Ministry of National Guard, Kingdom of Saudi Arabia", "Saudi Arabian Military Industries", "Ministry of Defense, Kingdom of Saudi Arabia", "Ministry of Human and Social Development, Kingdom of Saudi Arabia"],
      private: ["2XL Furniture & Home Decor", "Eye Catcher", "Dar Elkamar", "Melook Al Mashawi Restaurant", "Yalla Dealz", "The Mountain", "Alshamsi Consult", "Daman Businessmen Services", "iResolve", "Event", "Interiors Square", "Marwa Rabah Couture", "Galore Sport Club", "Lolita Ladies Salon", "Mist Beauty Lounge", "FutureLifeStyle", "Incoresoft", "VEZHA"],
    },
    values: [
      { title: "Integrity", text: "High ethical standards in everything we do, and no cutting corners to close a deal faster." },
      { title: "Customer Focus", text: "Becoming the partner our clients choose again, not just the one they hire once." },
      { title: "Passion for Winning", text: "A genuine desire to succeed in the market, built by a skilled and diverse team." },
      { title: "Teamwork", text: "An environment where success is shared and individual excellence is recognized." },
      { title: "Stakeholder Success", text: "Operating profitably and lawfully, with steady attention to the value we create for investors and suppliers alike." },
    ],
    leaders: [
      { name: "Tamer Ismail", role: "Co-Founder & CEO", bio: "A P&L-focused executive with a long track record across the IT and electronics distribution sector, spanning sales, marketing, product management, and channel business. He has led sales and consumer segments through several cycles of the market, and holds an MBA." },
      { name: "Mohamed Sayed", role: "Co-Founder & COO", bio: "Leads technology and solutions strategy across the group, with a focus on mission-critical support — the reactive and proactive services that keep an IT organization's people, processes, and systems working together. Holds an MBA." },
    ],
    locations: [
      { title: "Egypt — Headquarters", address: "October Trade Center, Main Axis, 6th of October City, Giza, Egypt" },
      { title: "Saudi Arabia — Branch", address: "Olaya District, Riyadh, Kingdom of Saudi Arabia" },
    ],
    contact: { title: "Get in touch to talk through what your project needs.", text: "We'll tell you plainly whether we're the right fit.", email: "info@atmmgroup.com", phone: "02 3836 0888", web: "www.atmmgroup.com", linkedin: "linkedin.com/in/atm-group" },
  },
  ar: {
    dir: "rtl",
    languageName: "English",
    nav: { home: "الرئيسية", about: "عن الشركة", services: "خدماتنا", security: "الأمن السيبراني", solutions: "الحلول", industries: "القطاعات", clients: "عملاؤنا", contact: "تواصل معنا" },
    labels: {
      explore: "استكشف خدماتنا", readMore: "اعرف المزيد", about: "عن ATM Group", whatWeDo: "ماذا نقدم؟",
      servicesTitle: "حلول تقنية قابلة للتوسع، وفريق واحد مسؤول عن التنفيذ", experience: "سنة من الخبرة",
      projects: "مشروعًا ناجحًا", security: "الأمن والامتثال", assessment: "التقييم والتكامل",
      protection: "حماية البنية التحتية", applications: "التطبيقات", customSoftware: "البرمجيات المخصصة",
      marketing: "التسويق", branding: "الهوية التجارية", ai: "الرؤية الحاسوبية والسلامة بالذكاء الاصطناعي", hardware: "توريد الأجهزة والدعم الفني",
      strategy: "كيف نبني الاستراتيجية؟", sectors: "القطاعات التي نخدمها", partners: "شركاؤنا التقنيون",
      clients: "عملاؤنا", publicSector: "الجهات الحكومية والقطاع العام", privateSector: "القطاع الخاص",
      leadership: "القيادة التي تقف وراء نجاحنا", values: "قيم لا نساوم عليها", locations: "مواقعنا",
      getInTouch: "تواصل معنا", menu: "القائمة", close: "إغلاق", home: "الرئيسية", page: "صفحة", emailUs: "راسلنا",
      callUs: "اتصل بنا", allServices: "عرض كل الخدمات", egyptSaudi: "مصر والمملكة العربية السعودية",
    },
    hero: {
      eyebrow: "شريكك الموثوق في الحلول التقنية",
      title: "الشريك التقني الموثوق الذي يلجأ إليه العملاء أولًا.",
      text: "البنية التحتية، والأمن السيبراني، والبرمجيات، والبيانات، والمواقع، والأجهزة، والتسويق — يقدمها فريق واحد يتحمل مسؤولية التنفيذ بالكامل.",
      primary: "استكشف خدماتنا",
      secondary: "تحدث مع فريقنا",
    },
    why: {
      eyebrow: "لماذا تأسست ATM Group؟",
      title: "تقنية مصممة للنمو مع المؤسسة التي تعتمد عليها.",
      paragraphs: [
        "غالبًا لا تفشل المؤسسات في مشاريعها التقنية بسبب ضعف الطموح، بل لأن القرارات المبكرة المتعلقة بالبنية التحتية، والأمن السيبراني، والبرمجيات لم تُصمم منذ البداية لتواكب نمو المؤسسة وتطور احتياجاتها.",
        "تعمل ATM Group على معالجة هذه الفجوة من خلال تقييم الأنظمة والحلول التقنية الحالية داخل المؤسسة، وتطوير ما تحتاج إليه، ثم الاستمرار في متابعة أداء التكنولوجيا بعد تشغيلها وتحمل مسؤولية نتائجها.",
        "منذ عام 2010، قدمت الشركة حلولًا في البنية التحتية، والاستشارات الرقمية، وأمن المعلومات، وتطوير التطبيقات، وإدارة البيانات، وتطوير المواقع الإلكترونية، بالإضافة إلى البرمجيات المخصصة، وتوريد الأجهزة، وتنفيذ الأنشطة التسويقية، من خلال فريق واحد متكامل بدلًا من الاعتماد على عدة موردين منفصلين.",
      ],
      pillars: [
        { title: "فريق واحد", text: "نقطة اتصال واحدة تغطي جميع التخصصات، بدلًا من التعامل مع مورد مختلف لكل مجال." },
        { title: "القطاعان الحكومي والخاص", text: "خبرة في تنفيذ المشروعات للجهات الحكومية ومؤسسات القطاع الخاص." },
        { title: "حلول مستدامة", text: "الفريق نفسه يظل مسؤولًا عن الحل قبل التشغيل وبعده." },
      ],
    },
    who: {
      eyebrow: "من نحن؟",
      title: "حلول تقنية بمعايير المؤسسات في مصر والمملكة العربية السعودية.",
      paragraphs: [
        "ATM Group شركة تكنولوجيا مصرية تأسست عام 2010 بهدف تقديم حلول تقنية بمعايير المؤسسات الكبرى للجهات الحكومية ومؤسسات القطاع الخاص في مصر، وقد توسع نطاق أعمالها لاحقًا ليشمل المملكة العربية السعودية.",
        "لم تُبنَ الشركة حول منتج واحد، بل تأسست على فكرة بسيطة: فهم ما تحتاج إليه المؤسسة فعليًا قبل التوصية بما يجب شراؤه، والاستمرار في تحمل مسؤولية أداء هذا القرار بعد توقيع العقد بوقت طويل.",
      ],
      facts: ["تاريخ التأسيس: 2010 – جمهورية مصر العربية", "المقر الرئيسي: مدينة السادس من أكتوبر، الجيزة", "الفرع: حي العليا، الرياض، المملكة العربية السعودية", "القطاعات المستهدفة: الجهات الحكومية ومؤسسات القطاع الخاص"],
    },
    vision: {
      vision: "أن نكون الشريك الأكثر كفاءة وموثوقية في مجال تقنيات المعلومات والاتصالات في منطقة الشرق الأوسط وشمال أفريقيا، ليس لأننا الأكبر في السوق، بل لأننا الشريك الذي يلجأ إليه العملاء أولًا عندما تكون جودة التنفيذ ونجاح الأعمال أمرًا لا يحتمل المخاطرة.",
      mission: "نحرص على أن يتولى الفريق نفسه جميع مراحل المشروع، بدءًا من التخطيط وحتى التنفيذ. كما نلتزم بالتطوير المستمر لمهارات مهندسينا، لضمان أن تظل الحلول التقنية التي نوصي بها اليوم مناسبة وفعالة حتى بعد ثلاث سنوات من الآن.",
    },
    services: [
      { title: "البنية التحتية", text: "تصميم وتطوير البنية التحتية التقنية، مع أتمتة العمليات اليدوية وتعزيز أمن الشبكات التي تعتمد عليها المؤسسة." },
      { title: "الاستشارات الرقمية", text: "تقييم الأنظمة والحلول التقنية الحالية، ووضع خارطة طريق لمعالجة التحديات وتحسين الأداء." },
      { title: "الأمن السيبراني", text: "تقييم المخاطر، وإدارة الهوية والتحكم في الوصول، وتشفير البيانات، وحماية الشبكات باستخدام جدران الحماية." },
      { title: "تطوير التطبيقات", text: "تطوير تطبيقات iOS وAndroid وتطبيقات الويب، بما في ذلك منصات التجارة الإلكترونية." },
      { title: "إدارة البيانات", text: "تنظيم البيانات وأرشفتها وفهرستها، وإدارة البيانات الرئيسية، مع ضمان حماية الخصوصية." },
      { title: "تطوير المواقع الإلكترونية", text: "مواقع تعتمد على أنظمة إدارة المحتوى، مزودة بلوحة تحكم سهلة الاستخدام للفرق غير التقنية." },
    ],
    security: {
      title: "الأمن والامتثال... جزء أساسي من كل حل",
      text: "لا تسأل الجهات الحكومية والمؤسسات الكبرى عما إذا كان المورّد يقدم حلولًا أمنية، بل تهتم بمعرفة كيفية تطبيقها عمليًا. ولهذا تبدأ ATM Group بإجراء تقييم مستقل للمخاطر لتحديد الوضع الأمني الحالي، ثم تعمل على دمج حلول إدارة الهوية والتحكم في الوصول، وتشفير البيانات، وحماية الشبكات باستخدام جدران الحماية. وتمتد هذه المنهجية إلى تصميم البنية التحتية، بحيث تكون متطلبات الامتثال، والحماية من التهديدات، وخطط التعافي من الكوارث جزءًا أساسيًا من الشبكة منذ البداية.",
      assessment: ["تقييم مستقل للمخاطر", "إدارة الهوية والمصادقة والتحكم في الوصول", "دمج حلول التشفير وجدران الحماية", "توحيد البيانات وتنقيتها", "ربط البيانات القديمة وتحويلها إلى الأنظمة الجديدة"],
      protection: ["إدارة الامتثال للمعايير", "الحماية من التهديدات الأمنية", "حوكمة البيانات وإدارة صلاحيات الوصول", "النسخ الاحتياطي والتعافي من الكوارث", "أمن الشبكات وإدارة الأجهزة المتعددة"],
    },
    software: {
      applications: "نطوّر تطبيقات iOS وAndroid وتطبيقات الويب، بما في ذلك منصات التجارة الإلكترونية، بما يتوافق مع احتياجات كل نشاط تجاري، وليس بالاعتماد على قوالب جاهزة. كما نطوّر مواقع إلكترونية للشركات تعتمد على نظام إدارة محتوى مخصص، مزود بلوحة تحكم سهلة الاستخدام.",
      custom: "نطوّر حلولًا برمجية مخصصة وفقًا لمتطلبات كل عميل، مع ضمان تكاملها مع الأنظمة القائمة واستمرار دعمها بعد الإطلاق. وتشمل هذه الحلول منصة سحابية تم تطبيقها في مؤسسات صحية، بالإضافة إلى حلول مخصصة لإدارة الموارد البشرية مثل أنظمة الرواتب.",
    },
    marketing: {
      marketing: "نقدم خدمات تحسين محركات البحث، وتطوير المواقع الإلكترونية، وإدارة منصات التواصل الاجتماعي، وتنفيذ حملات التسويق عبر البريد الإلكتروني، مع قياس النتائج وفقًا لمؤشرات الأداء الفعلية.",
      branding: "نطوّر هوية العلامة التجارية، ونصمم محتوى منصات التواصل الاجتماعي، ونعمل على تعزيز ولاء العملاء وتفاعلهم مع العلامة التجارية، بما يحافظ على حضورها وتميزها حتى بعد انتهاء الحملات التسويقية.",
    },
    ai: {
      title: "حلول الرؤية الحاسوبية والسلامة المدعومة بالذكاء الاصطناعي",
      text: "ليست كل الإمكانيات التقنية بحاجة إلى البناء من الصفر، فبعضها يحتاج فقط إلى الشريك المناسب. تقدم ATM Group تقنيات تحليلات الفيديو والرؤية الحاسوبية الخاصة بشركة Incoresoft الأوروبية، التي تأسست عام 2015، إلى المنطقة من خلال مجموعة منتجات VEZHA. تعتمد حلول VEZHA على نماذج الذكاء الاصطناعي التي طورتها Incoresoft، بينما تتولى ATM Group عمليات التنفيذ، والتكامل مع الأنظمة، والدعم المحلي.",
      items: ["التعرف على لوحات المركبات", "التعرف على الوجوه", "اكتشاف الأجسام", "اكتشاف ارتداء خوذات السلامة", "تحليل حركة المرور", "مراقبة الحشود", "اكتشاف طوابير الانتظار", "تحليل الخرائط الحرارية"],
    },
    hardware: {
      text: "توفر ATM Group مجموعة متكاملة من أجهزة الحاسب والمعدات التقنية، بما في ذلك أجهزة الكمبيوتر المحمولة، والخوادم، والشاشات، والطابعات، ومعدات الشبكات، لمساعدة المؤسسات على التعامل مع شريك واحد مسؤول عن التوريد والدعم.",
      items: ["أجهزة الكمبيوتر المحمولة", "الخوادم ومعدات مراكز البيانات", "الشاشات ووحدات العرض", "الطابعات وأجهزة المسح الضوئي", "معدات الشبكات", "مستلزمات الحاسب وتقنية المعلومات"],
    },
    strategy: {
      title: "كيف نبني الاستراتيجية؟",
      text: "نؤمن بأن أفضل الحلول تبدأ بالاستماع الجيد قبل تقديم أي توصية. لذلك، تمر كل عملية استشارات رقمية لدينا بأربع مراحل أساسية:",
      steps: [
        { n: "01", title: "الاكتشاف", text: "فهم طبيعة العميل، وأهدافه، واحتياجاته الحقيقية، بما يتجاوز الهيكل التنظيمي للمؤسسة." },
        { n: "02", title: "تحليل المنافسين", text: "دراسة المنافسين، وتحليل ما يقومون به بشكل جيد، وتحديد الفرص المتاحة للتميز." },
        { n: "03", title: "دراسة الجمهور المستهدف", text: "تحديد الأشخاص الذين يبني العميل حلوله من أجلهم، وفهم احتياجاتهم وسلوكياتهم." },
        { n: "04", title: "بناء الاستراتيجية", text: "تحويل الرؤى والنتائج التي تم التوصل إليها إلى خطة استراتيجية عملية قابلة للتنفيذ." },
      ],
    },
    sectors: {
      text: "تعمل ATM Group مع الجهات الحكومية ومؤسسات القطاع الخاص، مع خبرة تمتد إلى قطاعي التعليم والرعاية الصحية. كما توسّع حلول الرؤية الذكية والسلامة المدعومة بالذكاء الاصطناعي نطاق خدماتنا ليشمل قطاعات التجزئة، والمنشآت الصناعية، ومراكز النقل، والمجمعات السكنية، وكل بيئة تحتاج إلى تحديد الأشخاص أو المركبات أو الأجسام وتحليلها في الوقت الفعلي.",
      items: ["الجهات الحكومية", "مؤسسات القطاع الخاص", "قطاع التعليم", "قطاع الرعاية الصحية", "قطاعا التجزئة والصناعة", "النقل والسلامة العامة"],
    },
    clients: {
      intro: "نفذت ATM Group مشاريع في مجالات التكنولوجيا والبنية التحتية لصالح جهات حكومية ومؤسسات من القطاع الخاص في كلٍ من مصر والمملكة العربية السعودية. وفيما يلي مجموعة مختارة من أبرز عملائنا:",
      government: ["وزارة الصحة – المملكة العربية السعودية", "وزارة الحرس الوطني – المملكة العربية السعودية", "الشركة السعودية للصناعات العسكرية (SAMI)", "وزارة الدفاع – المملكة العربية السعودية", "وزارة الموارد البشرية والتنمية الاجتماعية – المملكة العربية السعودية"],
      private: ["2XL Furniture & Home Decor", "Eye Catcher", "Dar Elkamar", "Melook Al Mashawi Restaurant", "Yalla Dealz", "The Mountain", "Alshamsi Consult", "Daman Businessmen Services", "iResolve", "Event", "Interiors Square", "Marwa Rabah Couture", "Galore Sport Club", "Lolita Ladies Salon", "Mist Beauty Lounge", "FutureLifeStyle", "Incoresoft", "VEZHA"],
    },
    values: [
      { title: "النزاهة", text: "نلتزم بأعلى المعايير الأخلاقية في جميع أعمالنا، ولا نقدم تنازلات أو نختصر الطرق من أجل إتمام صفقة بشكل أسرع." },
      { title: "التركيز على العميل", text: "نسعى لأن نكون الشريك الذي يختاره عملاؤنا مرة بعد أخرى، وليس مجرد جهة يتم التعامل معها لمرة واحدة." },
      { title: "الشغف بالنجاح", text: "نمتلك رغبة حقيقية في تحقيق النجاح والتميز في السوق، من خلال فريق عمل يتمتع بالكفاءة والتنوع والخبرة." },
      { title: "العمل الجماعي", text: "نوفر بيئة عمل قائمة على التعاون، حيث يُعد النجاح إنجازًا مشتركًا، ويتم تقدير التميز الفردي." },
      { title: "نجاح أصحاب المصلحة", text: "نعمل بأسلوب يحقق الربحية والاستدامة وفقًا للقوانين والأنظمة، مع التركيز المستمر على القيمة التي نقدمها للمستثمرين والموردين." },
    ],
    leaders: [
      { name: "تامر إسماعيل", role: "الشريك المؤسس والرئيس التنفيذي", bio: "يمتلك خبرة واسعة في قطاع تكنولوجيا المعلومات وتوزيع الأجهزة الإلكترونية، مع خبرة في إدارة الأرباح والخسائر. وقد تولى أدوارًا قيادية في المبيعات والتسويق وإدارة المنتجات وقنوات التوزيع، ويحمل درجة الماجستير في إدارة الأعمال." },
      { name: "محمد سيد", role: "الشريك المؤسس والرئيس التنفيذي للعمليات", bio: "يقود استراتيجية التكنولوجيا والحلول التقنية داخل المجموعة، مع التركيز على خدمات الدعم للأنظمة الحيوية، بما يضمن تكامل الأفراد والعمليات والأنظمة داخل بيئة تقنية المعلومات. ويحمل درجة الماجستير في إدارة الأعمال." },
    ],
    locations: [
      { title: "مصر – المقر الرئيسي", address: "October Trade Center، المحور الرئيسي، مدينة السادس من أكتوبر، الجيزة، مصر" },
      { title: "المملكة العربية السعودية – الفرع", address: "حي العليا، الرياض، المملكة العربية السعودية" },
    ],
    contact: { title: "تواصل معنا لمناقشة احتياجات مشروعك.", text: "سنوضح لك بكل شفافية ما إذا كنا الشريك التقني المناسب لتنفيذ متطلباتك.", email: "info@atmmgroup.com", phone: "02 3836 0888", web: "www.atmmgroup.com", linkedin: "linkedin.com/in/atm-group" },
  },
};

export const pageNames = ["home", "about", "services", "security", "industries", "contact"] as const;
export type PageName = (typeof pageNames)[number];
