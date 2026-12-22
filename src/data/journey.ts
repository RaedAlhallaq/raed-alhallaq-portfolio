import type { ExperienceEntry } from '@/types/experience'
import type { Education, TrainingEntry } from '@/types/training'

export const education: Education = {
  institution: {
    en: 'Islamic University of Gaza (IUG)',
    ar: 'الجامعة الإسلامية - غزة',
  },
  degree: {
    en: 'B.Sc. in Computer Science',
    ar: 'بكالوريوس علوم الحاسوب',
  },
  field: {
    en: 'Computer Science',
    ar: 'علوم الحاسوب',
  },
  status: 'student',
  period: {
    en: '2022–2027 · Expected graduation',
    ar: '2022–2027 · التخرج المتوقع',
  },
  note: {
    en: 'In progress',
    ar: 'قيد الدراسة',
  },
}

export const experience: ExperienceEntry[] = [
  {
    id: 'khibra-cofounder',
    role: {
      en: 'Co-Founder & Technical/Training Supervisor',
      ar: 'شريك مؤسس ومشرف تقني وتدريبي',
    },
    organization: {
      en: 'Khibra Center for Training and Development',
      ar: 'مركز خبرة للتدريب والتطوير',
    },
    type: 'work',
    current: true,
    period: {
      en: 'Oct 2026 — Present',
      ar: 'أكتوبر 2026 — حتى الآن',
    },
    summary: {
      en: 'Co-founding Khibra, a center for training and digital-knowledge development, and supervising its technical and training work.',
      ar: 'المشاركة في تأسيس مركز خبرة للتدريب وتطوير المعرفة الرقمية، والإشراف على عمله التقني والتدريبي.',
    },
  },
  {
    id: 'hireland-cofounder',
    role: {
      en: 'Co-Founder & Front-End Developer',
      ar: 'شريك مؤسس ومطوّر واجهات أمامية',
    },
    organization: {
      en: 'Hireland',
      ar: 'Hireland',
    },
    type: 'work',
    current: true,
    period: {
      en: 'Sep 2026 — Present',
      ar: 'سبتمبر 2026 — حتى الآن',
    },
    summary: {
      en: 'Co-founded Hireland, an AI-powered platform that matches freelance opportunities with developers’ CVs and skills. Building scalable React and TypeScript interfaces with reusable, accessible RTL/LTR components in a cross-functional team.',
      ar: 'شاركت في تأسيس Hireland، منصة تعتمد على الذكاء الاصطناعي لمطابقة فرص العمل الحر مع سير المطوّرين ومهاراتهم. أبني واجهات React وTypeScript قابلة للتوسّع، ومكوّنات قابلة لإعادة الاستخدام تدعم RTL/LTR وإمكانية الوصول، ضمن فريق متعدد التخصصات.',
    },
  },
  {
    id: 'junior-frontend-freelance',
    role: {
      en: 'Junior Front-End Developer',
      ar: 'مطوّر واجهات أمامية',
    },
    organization: {
      en: 'Personal Projects · Freelance',
      ar: 'مشاريع شخصية · عمل حر',
    },
    type: 'work',
    current: true,
    period: {
      en: 'Sep 2024 — Present',
      ar: 'سبتمبر 2024 — حتى الآن',
    },
    summary: {
      en: 'Building personal projects to master front-end technologies and strengthen software-engineering foundations: responsive HTML/CSS interfaces, interactive ES6+ components, clean code, and UI/UX practice.',
      ar: 'أبني مشاريع شخصية لإتقان تقنيات الواجهات الأمامية وتقوية أساسيات هندسة البرمجيات: واجهات HTML/CSS متجاوبة، ومكوّنات تفاعلية بـ ES6+، وكود نظيف، وتطبيق لمبادئ UI/UX.',
    },
  },
  {
    id: 'volungate-lead',
    role: {
      en: 'Front-End Team Lead',
      ar: 'قائد فريق الواجهات الأمامية',
    },
    organization: {
      en: 'VolunGate — Islamic University of Gaza',
      ar: 'VolunGate — الجامعة الإسلامية بغزة',
    },
    type: 'leadership',
    period: {
      en: 'Project',
      ar: 'مشروع',
    },
    summary: {
      en: 'Shared technical leadership for the first release of the university volunteering platform, and contributed directly to its front end.',
      ar: 'شاركت في القيادة التقنية للمرحلة الأولى من منصة التطوّع الجامعي، وساهمت في تطوير واجهاتها.',
    },
  },
]

export const trainings: TrainingEntry[] = [
  {
    id: 'mrdt',
    name: { en: 'Market Ready Developer Training', ar: 'برنامج Market Ready Developer' },
    provider: { en: 'Gaza Sky Geeks', ar: 'Gaza Sky Geeks' },
    status: 'completed',
    period: { en: '4 months, 2026', ar: '4 أشهر، 2026' },
    note: {
      en: 'Software design, testing, Docker, and team workflows. EchoGrow was the final team project.',
      ar: 'تصميم البرمجيات، والاختبارات، وDocker، والعمل ضمن فريق. كان EchoGrow مشروعنا الختامي.',
    },
    topics: [],
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7530616584059654144/',
  },
  {
    id: 'codemap',
    name: { en: 'CodeMap 2026', ar: 'CodeMap 2026' },
    provider: { en: 'TAQAT Academy', ar: 'أكاديمية طاقات' },
    status: 'completed',
    period: { en: '144 hours', ar: '144 ساعة' },
    note: {
      en: 'Software architecture, code organization, and maintainability.',
      ar: 'معمارية البرمجيات، وتنظيم الكود، وتصميم تطبيقات قابلة للصيانة.',
    },
    topics: [],
  },
  {
    id: 'netloopers',
    name: { en: 'Modern Software Engineering with AI', ar: 'هندسة البرمجيات الحديثة باستخدام الذكاء الاصطناعي' },
    provider: { en: 'Netloopers and PDES', ar: 'Netloopers ومنظومة التمكين الرقمي الفلسطيني' },
    status: 'ongoing',
    period: { en: 'Joined in 2026', ar: 'التحقت به في 2026' },
    note: {
      en: 'AI-assisted requirements, architecture, code review, and testing.',
      ar: 'استخدام أدوات الذكاء الاصطناعي في صياغة المتطلبات وتصميم البرمجيات ومراجعة الكود واختباره.',
    },
    topics: [],
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7522585813327691777/',
  },
  {
    id: 'gsg-skillstack',
    name: { en: 'Problem Solving and Algorithmic Thinking', ar: 'حل المشكلات والتفكير الخوارزمي' },
    provider: { en: 'Gaza Sky Geeks · SkillStack', ar: 'Gaza Sky Geeks · SkillStack' },
    status: 'completed',
    period: { en: '60 hours, 2025', ar: '60 ساعة، 2025' },
    topics: [],
  },
  {
    id: 'go-digital-palestine',
    name: { en: 'Go Digital Palestine', ar: 'Go Digital Palestine' },
    provider: { en: 'International Trade Centre and BTI', ar: 'مركز التجارة الدولية وحاضنة الأعمال والتكنولوجيا' },
    status: 'completed',
    period: { en: 'Coaching phase', ar: 'مرحلة الإرشاد' },
    topics: [],
  },
  {
    id: 'freelance-marathon',
    name: { en: 'Freelance Marathon', ar: 'ماراثون العمل الحر' },
    provider: { en: 'Education For Employment – Palestine and partners', ar: 'مؤسسة التعليم لأجل التوظيف – فلسطين وشركاؤها' },
    status: 'completed',
    period: { en: '24 hours', ar: '24 ساعة' },
    topics: [],
  },
  {
    id: 'digiwork',
    name: { en: 'DigiWork Freelance Skills Training', ar: 'تدريب مهارات العمل الحر – DigiWork' },
    provider: { en: 'TAQAT, Leaders International and GIZ', ar: 'طاقات وLeaders International وGIZ' },
    status: 'completed',
    period: { en: '30 hours', ar: '30 ساعة' },
    topics: [],
  },
]
