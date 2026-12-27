import type { Project } from '@/types/project'

export const projects: Project[] = [
  {
    slug: 'echogrow',
    title: {
      en: 'EchoGrow',
      ar: 'EchoGrow',
    },
    category: 'full-stack',
    summary: {
      en: 'A hiring tool that reviews interview transcripts against résumés and connects assessments to evidence.',
      ar: 'أداة لتقييم المقابلات التقنية تربط التقييم بأدلة من المقابلة وتقارنها بالسيرة الذاتية.',
    },
    details: {
      en: 'EchoGrow analyzes interview transcripts, evaluates candidates across four dimensions with verbatim evidence, detects contradictions between spoken claims and résumé data, and generates personalized upskilling roadmaps. I contributed to the upload flow, visual consistency across the interface, and system documentation. We built and presented EchoGrow as our final Gaza Sky Geeks MRDT project for a challenge associated with Simera.',
      ar: 'يحلّل EchoGrow نصوص المقابلات، ويقيّم المرشحين عبر أربعة أبعاد باستخدام أدلة نصية، ويكشف التناقضات بين ما يُقال وبين بيانات السيرة الذاتية، ثم يولّد مسارات تطوير مخصّصة. ساهمت في تطوير صفحة رفع الملفات، وتوحيد عناصر الواجهة، وتوثيق النظام. قدّمنا EchoGrow مشروعا ختاميا لبرنامج Gaza Sky Geeks، ضمن تحدٍّ مرتبط بشركة Simera.',
    },
    ownership: {
      kind: 'team',
      role: {
        en: 'Full-Stack Contributor',
        ar: 'مساهم في تطوير التطبيق المتكامل',
      },
      note: {
        en: 'Completed MRDT team project.',
        ar: 'مشروع جماعي ختامي لبرنامج MRDT.',
      },
    },
    stack: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Gemini'],
    featured: true,
    images: [{ src: '/echogrow-upload.png', alt: { en: 'EchoGrow interview and résumé upload screen', ar: 'واجهة رفع نص المقابلة والسيرة الذاتية في EchoGrow' } }],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/EchoGrow/echogrow-core',
      },
      { type: 'live-demo', url: 'https://echogrow-ai.vercel.app/' },
    ],
    date: { status: 'unavailable', display: { en: '2026', ar: '2026' } },
  },
  {
    slug: 'roomora',
    progress: {
      label: { en: 'In development', ar: 'قيد التطوير' },
      next: { en: 'Connect the hotel management screen to the existing development API and verify onboarding and permissions end to end.', ar: 'ربط شاشة إدارة الفنادق بواجهة التطوير البرمجية، ثم اختبار التسجيل والصلاحيات على المسار كاملاً.' },
    },
    title: {
      en: 'Roomora',
      ar: 'Roomora',
    },
    category: 'full-stack',
    summary: {
      en: 'Team-built hotel platform with a React and Vite front end and a NestJS API, covering RBAC, onboarding, and email verification.',
      ar: 'منصة فندقية بُنيت كفريق، بواجهة React وVite وواجهة برمجية NestJS، وتشمل التحكم بالصلاحيات والتأهيل والتحقق من البريد الإلكتروني.',
    },
    details: {
      en: 'Roomora is a hotel platform developed by a team. The web application is built with React, Vite, TypeScript, and Tailwind CSS, and the API with NestJS. My contributions include role-based access control, onboarding flows, and email verification.',
      ar: 'Roomora منصة فندقية يطوّرها فريق. بُنيت واجهة الويب بـ React وVite وTypeScript وTailwind CSS، وبُنيت الواجهة البرمجية بـ NestJS. تشمل مساهماتي التحكم بالصلاحيات حسب الدور ومسارات التأهيل والتحقق من البريد الإلكتروني.',
    },
    ownership: {
      kind: 'team',
      role: {
        en: 'Front-End / Full-Stack Contributor',
        ar: 'مساهم في الواجهات والخدمات الخلفية',
      },
      note: {
        en: 'Ongoing team project.',
        ar: 'مشروع جماعي قيد العمل.',
      },
    },
    stack: ['React', 'Vite', 'TypeScript', 'NestJS', 'Tailwind CSS'],
    featured: true,
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/roomora-org/roomora-web',
      },
      {
        type: 'repository',
        url: 'https://github.com/roomora-org/roomora-api',
        label: { en: 'API repository', ar: 'مستودع الواجهة البرمجية' },
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'volungate-iug',
    title: {
      en: 'VolunGate IUG',
      ar: 'بوابة التطوع - الجامعة الإسلامية',
    },
    category: 'frontend',
    summary: {
      en: 'A student volunteering platform with interfaces for students, supervisors, and administrators.',
      ar: 'منصة للتطوع في الجامعة الإسلامية بغزة، تضم واجهات للطلبة والمشرفين والإدارة.',
    },
    details: {
      en: 'VolunGate is the Islamic University of Gaza volunteering platform. I shared technical leadership for the first release and helped build the React interface and component structure, including the student experience for finding and joining volunteering opportunities.',
      ar: 'VolunGate هي منصة التطوع في الجامعة الإسلامية بغزة. شاركت في القيادة التقنية للمرحلة الأولى، وساهمت في بناء الواجهة ومكوّناتها وتجربة الطلبة في الوصول إلى فرص التطوع.',
    },
    ownership: {
      kind: 'team',
      role: {
        en: 'Front-End Team Lead',
        ar: 'قائد فريق الواجهات الأمامية',
      },
      isLead: true,
    },
    stack: ['React', 'Vite', 'TypeScript', 'Wouter'],
    featured: true,
    images: [{ src: '/volungate.jpg', alt: { en: 'VolunGate sign-in screen', ar: 'واجهة تسجيل الدخول في منصة التطوع' } }],
    links: [
      {
        type: 'live-demo',
        url: 'https://volun-gate-iug-4hkb.vercel.app/',
      },
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/VolunGate-IUG',
      },
    ],
    date: { status: 'to-be-confirmed' },
  },
  {
    slug: 'store-pos-management-system',
    title: {
      en: 'Store POS Management System',
      ar: 'نظام إدارة نقاط البيع',
    },
    category: 'full-stack',
    summary: {
      en: 'Offline-first, Arabic-first point-of-sale and store management system built with React 19, Laravel, and MySQL.',
      ar: 'نظام نقاط بيع وإدارة متجر يعمل دون اتصال وبواجهة عربية أولاً، مبني بـ React 19 و Laravel و MySQL.',
    },
    details: {
      en: 'A full-stack, offline-first point-of-sale system with an Arabic RTL interface. The front end is built with React 19 and the API with Laravel and MySQL, using Sanctum for token authentication and backend-authoritative decimal calculations.',
      ar: 'نظام نقاط بيع متكامل يعمل دون اتصال، بواجهة عربية من اليمين إلى اليسار. الواجهة الأمامية مبنية بـ React 19، والـ API بـ Laravel و MySQL مع Sanctum لمصادقة الرموز وحسابات عشرية موثوقة من الخادم.',
    },
    ownership: { kind: 'individual' },
    stack: ['React 19', 'Laravel', 'MySQL', 'Tailwind CSS', 'Sanctum'],
    featured: true,
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/store-pos-management-system',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'reusable-data-table',
    title: {
      en: 'Reusable Data Table',
      ar: 'جدول بيانات قابل لإعادة الاستخدام',
    },
    category: 'frontend',
    summary: {
      en: 'A reusable React data table with filtering, sorting, pagination, URL state, RTL support, and server-side data handling.',
      ar: 'جدول بيانات React قابل لإعادة الاستخدام مع التصفية والترتيب والتقسيم وحالة الرابط ودعم RTL ومعالجة البيانات من الخادم.',
    },
    details: {
      en: 'A production-minded table component built with React, TypeScript, TanStack Table, and Tailwind CSS. It supports filtering, sorting, pagination, URL-synced state, RTL layouts, and server-side data sources.',
      ar: 'مكوّن جدول بيانات موجّه للإنتاج، مبني بـ React و TypeScript و TanStack Table و Tailwind CSS. يدعم التصفية والترتيب والتقسيم ومزامنة الحالة مع الرابط وتخطيطات RTL ومصادر البيانات من الخادم.',
    },
    ownership: { kind: 'individual' },
    stack: ['React', 'TypeScript', 'TanStack Table', 'Tailwind CSS'],
    featured: true,
    images: [{ src: '/reusable-data-table.jpg', alt: { en: 'Arabic demo of the reusable data table with filters and pagination', ar: 'عرض جدول البيانات القابل لإعادة الاستخدام مع التصفية وتقسيم الصفحات' } }],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/reusable-data-table',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'ai-learning-platform',
    progress: {
      label: { en: 'Integration to verify', ar: 'التكامل قيد التحقق' },
      next: { en: 'Reconcile the setup instructions with the checked-in code and verify upload, retrieval, and cited answers in one clean run.', ar: 'تحديث تعليمات التشغيل لتطابق الكود، ثم اختبار رفع الملفات واسترجاع المحتوى والإجابات الموثّقة ضمن تشغيل متكامل.' },
    },
    title: {
      en: 'AI Learning Platform',
      ar: 'منصة التعلم بالذكاء الاصطناعي',
    },
    category: 'full-stack',
    summary: {
      en: 'A team-built study platform with document uploads, AI-assisted study tools, and retrieval-augmented generation.',
      ar: 'منصة تعليمية جماعية لرفع الملفات والدراسة بأدوات الذكاء الاصطناعي وتوليد الإجابات بالاسترجاع.',
    },
    details: {
      en: 'The Docker Compose configuration uses a React and Vite front end, a NestJS API, and a FastAPI service with Qdrant for document retrieval. The repository also contains a Laravel API.',
      ar: 'يستخدم إعداد Docker Compose واجهة React وVite وواجهة برمجية بـ NestJS وخدمة FastAPI مع Qdrant لاسترجاع المستندات. يضم المستودع أيضاً واجهة برمجية بـ Laravel.',
    },
    ownership: {
      kind: 'team',
      note: {
        en: 'Team project — individual role not verified.',
        ar: 'مشروع جماعي — الدور الفردي غير موثّق.',
      },
    },
    stack: ['React', 'Vite', 'NestJS', 'FastAPI', 'Qdrant'],
    featured: true,
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/ai-learning-platform',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'reusable-stepper',
    title: {
      en: 'Reusable Stepper',
      ar: 'مكوّن خطوات قابل لإعادة الاستخدام',
    },
    category: 'frontend',
    summary: {
      en: 'Controlled multi-step component for React with linear and non-linear flows, error states, RTL, and accessibility.',
      ar: 'مكوّن خطوات متعددة مُتحكَّم به في React، يدعم المسارات الخطية وغير الخطية وحالات الخطأ وRTL وإمكانية الوصول.',
    },
    details: {
      en: 'A presentational, developer-controlled stepper built with React, TypeScript, and Tailwind CSS. It renders progress, connecting rails, and navigation actions while the parent application keeps full control of state and validation.',
      ar: 'مكوّن خطوات عرضي يُدار بالكامل من المطوّر، مبني بـ React و TypeScript و Tailwind CSS. يعرض التقدّم وخطوط الربط وأزرار التنقل، بينما يحتفظ التطبيق الأب بالتحكم الكامل في الحالة والتحقق.',
    },
    ownership: { kind: 'individual' },
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    featured: true,
    images: [{ src: '/reusable-stepper.jpg', alt: { en: 'Demo of the linear stepper on its second step', ar: 'عرض مكوّن الخطوات في المرحلة الثانية من المسار' } }],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/reusable-stepper',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'clinicdesk',
    title: {
      en: 'ClinicDesk',
      ar: 'ClinicDesk',
    },
    category: 'backend',
    summary: {
      en: 'Clinic management system built with PHP and MySQL as part of university coursework.',
      ar: 'نظام إدارة عيادة مبني بـ PHP و MySQL ضمن متطلبات الجامعة.',
    },
    ownership: { kind: 'individual' },
    stack: ['PHP', 'MySQL'],
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/ClinicDesk',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'smart-circle',
    title: {
      en: 'Smart Circle',
      ar: 'Smart Circle',
    },
    category: 'frontend',
    summary: {
      en: 'Small interactive web project built with JavaScript and HTML, with a live demo on GitHub Pages.',
      ar: 'مشروع ويب تفاعلي صغير مبني بـ JavaScript و HTML، مع عرض مباشر على GitHub Pages.',
    },
    ownership: { kind: 'individual' },
    stack: ['JavaScript', 'HTML', 'CSS'],
    images: [],
    links: [
      {
        type: 'live-demo',
        url: 'https://raedalhallaq.github.io/Smart-Circle/',
      },
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/Smart-Circle',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'autogate',
    title: {
      en: 'AutoGate',
      ar: 'AutoGate',
    },
    category: 'frontend',
    summary: {
      en: 'Marketing website for automatic doors and gates, built with HTML, CSS, and JavaScript.',
      ar: 'موقع تعريفي للأبواب والبوابات الأوتوماتيكية، مبني بـ HTML و CSS و JavaScript.',
    },
    ownership: { kind: 'individual' },
    stack: ['HTML', 'CSS', 'JavaScript'],
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/AutoGate-',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'php-book-library',
    title: {
      en: 'PHP Book Library',
      ar: 'مكتبة كتب بـ PHP',
    },
    category: 'backend',
    summary: {
      en: 'A PHP book library application — repository only.',
      ar: 'تطبيق مكتبة كتب بـ PHP — مستودع فقط.',
    },
    ownership: { kind: 'individual' },
    secondary: true,
    stack: ['PHP'],
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/php-book-library',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'arkan-dashboard-template',
    title: {
      en: 'Arkan Dashboard Template',
      ar: 'قالب لوحة تحكم Arkan',
    },
    category: 'frontend',
    summary: {
      en: 'Responsive multi-page dashboard template built with HTML and CSS, including projects, courses, profile, and settings pages.',
      ar: 'قالب لوحة تحكم متجاوب متعدد الصفحات، مبني بـ HTML وCSS، ويشمل صفحات المشاريع والدورات والملف الشخصي والإعدادات.',
    },
    details: {
      en: 'A dashboard template with dashboard, settings, profile, projects, courses, friends, files, and plans pages. Built with semantic HTML5, CSS3 layouts using Flexbox, Grid, and custom properties, plus Font Awesome icons.',
      ar: 'قالب لوحة تحكم يضم صفحات الرئيسية والإعدادات والملف الشخصي والمشاريع والدورات والأصدقاء والملفات والخطط. مبني بـ HTML5 الدلالي وتخطيطات CSS3 باستخدام Flexbox وGrid وخصائص CSS المخصّصة، مع أيقونات Font Awesome.',
    },
    ownership: { kind: 'individual' },
    stack: ['HTML', 'CSS'],
    secondary: true,
    featured: false,
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/Arkan-Dashboard-Template',
      },
    ],
    date: { status: 'unavailable' },
    note: {
      en: 'Built as part of the Elzero Web School template challenges.',
      ar: 'بُني ضمن تحديات قوالب Elzero Web School.',
    },
  },
  {
    slug: 'elzero-template-three',
    title: {
      en: 'Elzero Template Three',
      ar: 'قالب Elzero الثالث',
    },
    category: 'frontend',
    summary: {
      en: 'Responsive landing page with a mega menu, gallery, pricing, testimonials, and scroll animations, built with HTML and CSS.',
      ar: 'صفحة هبوط متجاوبة بقائمة ضخمة ومعرض وأسعار وآراء وحركات عند التمرير، مبنية بـ HTML وCSS.',
    },
    details: {
      en: 'A multi-section landing page featuring a mega menu, articles, an interactive gallery, feature highlights, testimonials, team profiles, services, progress bars, an event countdown, pricing plans, and a video preview. Built with semantic HTML5 and CSS3 using custom properties, Flexbox, Grid, and keyframe animations.',
      ar: 'صفحة هبوط متعددة الأقسام تضم قائمة ضخمة ومقالات ومعرضاً تفاعلياً وإبرازات ومزايا وآراء وأعضاء فريق وخدمات وأشرطة تقدّم وعدّاً تنازلياً لحدث وخطط أسعار ومعاينة فيديو. مبنية بـ HTML5 الدلالي وCSS3 باستخدام خصائص مخصّصة وFlexbox وGrid وحركات keyframe.',
    },
    ownership: { kind: 'individual' },
    stack: ['HTML', 'CSS'],
    secondary: true,
    featured: false,
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/Elzero-Template-Three',
      },
    ],
    date: { status: 'unavailable' },
    note: {
      en: 'Built as part of the Elzero Web School template challenges.',
      ar: 'بُني ضمن تحديات قوالب Elzero Web School.',
    },
  },
  {
    slug: 'kasper-creative-agency-template',
    title: {
      en: 'Kasper Creative Agency Template',
      ar: 'قالب Kasper لوكالة إبداعية',
    },
    category: 'frontend',
    summary: {
      en: 'Responsive creative agency landing page with a filterable portfolio, services, pricing plans, and a contact section.',
      ar: 'صفحة هبوط متجاوبة لوكالة إبداعية، تضم معرض أعمال قابلاً للتصفية وخدمات وخطط أسعار وقسم تواصل.',
    },
    details: {
      en: 'A creative agency landing page template built with HTML5 and CSS3. It includes a filterable portfolio, service and pricing sections, a contact section, Font Awesome icons, and a responsive layout using Flexbox.',
      ar: 'قالب صفحة هبوط لوكالة إبداعية مبني بـ HTML5 وCSS3. يضم معرض أعمال قابلاً للتصفية وأقسام خدمات وأسعار وقسم تواصل وأيقونات Font Awesome وتخطيطاً متجاوباً باستخدام Flexbox.',
    },
    ownership: { kind: 'individual' },
    stack: ['HTML', 'CSS'],
    secondary: true,
    featured: false,
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/Kasper-Creative-Agency-Template',
      },
    ],
    date: { status: 'unavailable' },
    note: {
      en: 'Built as part of the Elzero Web School template challenges.',
      ar: 'بُني ضمن تحديات قوالب Elzero Web School.',
    },
  },
  {
    slug: 'personal-portfolio',
    title: {
      en: 'Personal Portfolio',
      ar: 'البورتفوليو الشخصي',
    },
    category: 'frontend',
    summary: {
      en: 'This bilingual portfolio: React, TypeScript, Vite, and Tailwind CSS with RTL support and dark mode.',
      ar: 'هذا البورتفوليو ثنائي اللغة: React و TypeScript و Vite و Tailwind CSS مع دعم RTL والوضع الداكن.',
    },
    ownership: { kind: 'individual' },
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    images: [],
    links: [
      {
        type: 'live-demo',
        url: 'https://raed-alhallaq-portfolio.vercel.app/',
      },
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/raed-alhallaq-portfolio',
      },
    ],
    date: { status: 'unavailable' },
  },
  {
    slug: 'taskflow',
    title: {
      en: 'TaskFlow',
      ar: 'TaskFlow',
    },
    category: 'full-stack',
    summary: {
      en: 'Dockerized full-stack task manager with a Laravel + Livewire web app and a Go REST API.',
      ar: 'مدير مهام متكامل يعمل داخل حاويات، بواجهة Laravel و Livewire وواجهة برمجية بـ Go.',
    },
    details: {
      en: 'TaskFlow has two parts: a Laravel + Livewire task manager for creating, editing, deleting, searching, and filtering tasks without page reloads, and a books module backed by a Go REST API. It runs through Docker Compose with multi-stage builds and health checks, with GitHub Actions for CI. Built as an OS Lab assignment.',
      ar: 'يتكوّن TaskFlow من جزأين: مدير مهام بـ Laravel و Livewire لإنشاء المهام وتعديلها وحذفها والبحث فيها وتصفيتها دون إعادة تحميل الصفحة، ووحدة كتب تعتمد على واجهة برمجية بـ Go. يعمل عبر Docker Compose ببناء متعدد المراحل وفحوصات جاهزية، مع GitHub Actions للتكامل المستمر. بُني ضمن واجب مختبر نظم التشغيل.',
    },
    ownership: { kind: 'individual' },
    secondary: true,
    stack: ['Laravel', 'PHP', 'Livewire', 'Go', 'Docker'],
    images: [],
    links: [
      {
        type: 'repository',
        url: 'https://github.com/RaedAlhallaq/TaskFlow',
      },
    ],
    date: { status: 'unavailable' },
    note: {
      en: 'Built for OS Lab — Assignment #2 (Docker & GitHub).',
      ar: 'بُني ضمن مختبر نظم التشغيل — الواجب الثاني (Docker و GitHub).',
    },
  },
  {
    slug: 'wekicode',
    progress: {
      label: { en: 'Graduation project', ar: 'مشروع تخرّج' },
      next: { en: 'Validate a complete learner flow, from signing in to opening and completing the first lesson.', ar: 'اختبار مسار المتعلّم كاملاً، بدءاً من تسجيل الدخول ووصولاً إلى فتح الدرس الأول وإكماله.' },
    },
    title: { en: 'WekiCode', ar: 'WekiCode' },
    category: 'frontend',
    summary: {
      en: 'A graduation project for Palestinian developers, bringing learning, Q&A, professional profiles, and freelance opportunities into one platform.',
      ar: 'مشروع تخرّج للمبرمج الفلسطيني يجمع التعلّم والأسئلة والأجوبة والهوية المهنية وفرص العمل الحر ضمن منصة واحدة.',
    },
    details: {
      en: 'I am responsible for front-end development. Our team is working across product planning, UI/UX, frontend, and backend development.',
      ar: 'أتولى تطوير الواجهات الأمامية ضمن فريق يعمل على تخطيط المنتج وتصميم تجربة المستخدم وتطوير الواجهات والخدمات الخلفية.',
    },
    ownership: { kind: 'team', role: { en: 'Front-End Developer', ar: 'مطوّر الواجهات الأمامية' } },
    images: [],
    links: [{ type: 'article', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7522213990140227584/' }],
    date: { status: 'unavailable' },
    featured: true,
  },
  {
    slug: 'mihak',
    progress: {
      label: { en: 'Prototype', ar: 'نموذج أولي' },
      next: { en: 'Connect real model providers and validate the same cases against the same rubric, with measured cost and latency.', ar: 'ربط مزوّدي نماذج فعليين واختبار الحالات نفسها بمعايير تقييم موحّدة، مع قياس التكلفة وزمن الاستجابة.' },
    },
    title: { en: 'Mihak', ar: 'محكّ' },
    category: 'full-stack',
    summary: {
      en: 'An experimental benchmark for comparing language models across response quality, cost, and latency.',
      ar: 'مشروع تجريبي لمقارنة نماذج اللغة من حيث جودة الإجابات والتكلفة وزمن الاستجابة على حالات موحّدة.',
    },
    ownership: { kind: 'individual' },
    images: [],
    details: {
      en: 'The prototype includes a comparison interface, an evaluation endpoint, and tests for the runner and scoring logic. The default scoring uses local heuristics.',
      ar: 'يتضمّن النموذج الأولي واجهة للمقارنة ومساراً برمجياً للتقييم واختبارات للتشغيل ومنطق حساب الدرجات. يعتمد التقييم الافتراضي على قواعد محلية.',
    },
    links: [{ type: 'repository', url: 'https://github.com/RaedAlhallaq/mihak-' }],
    date: { status: 'unavailable' },
  },
]
