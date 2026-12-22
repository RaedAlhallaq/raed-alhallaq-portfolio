import { MapPin } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { education } from '@/data'
import { Section, SectionIntro } from './section'

const copy = {
  en: {
    title: 'About me',
    text: 'I’m a front-end developer from Gaza and a Computer Science student at the Islamic University of Gaza. My work ranges from reusable interface components to full web applications built with a team.',
    center: 'I also co-founded Khibra Center, where I help organize training and support learners as they build their own projects.',
    education: 'Education',
    location: 'Gaza, Palestine',
  },
  ar: {
    title: 'نبذة عني',
    text: 'أنا مطوّر واجهات أمامية من غزة وطالب علوم حاسوب في الجامعة الإسلامية بغزة. أعمل على مشاريع تبدأ من مكوّنات الواجهات القابلة لإعادة الاستخدام وتمتد إلى تطبيقات ويب متكاملة بالتعاون مع فريق.',
    center: 'شاركت في تأسيس مركز خِبرة، حيث أساهم في تنظيم التدريب ودعم المتدربين أثناء تنفيذ مشاريعهم.',
    education: 'التعليم',
    location: 'غزة، فلسطين',
  },
}

export function About() {
  const { language } = useLanguage()
  const text = copy[language]

  return (
    <Section id="about">
      <div className="container-page about-layout">
        <div>
          <SectionIntro id="about-heading" title={text.title} />
          <div className="body-copy">
            <p>{text.text}</p>
            <p>{text.center}</p>
          </div>
        </div>
        <div className="education-card">
          <h3>{text.education}</h3>
          <p className="font-semibold">{education.degree[language]}</p>
          <p>{education.institution[language]}</p>
          {education.period && <p>{education.period[language]}</p>}
          <p className="mt-4 flex items-center gap-2 border-t border-line pt-4">
            <MapPin className="size-4" aria-hidden="true" />{text.location}
          </p>
        </div>
      </div>
    </Section>
  )
}
