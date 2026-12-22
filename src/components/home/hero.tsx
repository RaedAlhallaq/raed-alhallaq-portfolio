import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { profile } from '@/data'

const copy = {
  en: {
    role: 'Front-End Developer',
    intro: 'I build responsive web interfaces with React and TypeScript, with a focus on accessibility and reusable components.',
    location: 'Gaza, Palestine',
    work: 'View projects',
    contact: 'Get in touch',
    portrait: 'Raed Alhallaq',
  },
  ar: {
    role: 'مطوّر واجهات أمامية',
    intro: 'أطوّر واجهات ويب متجاوبة باستخدام React وTypeScript، وأهتم بإمكانية الوصول وبناء مكوّنات قابلة لإعادة الاستخدام.',
    location: 'غزة، فلسطين',
    work: 'شاهد المشاريع',
    contact: 'تواصل معي',
    portrait: 'رائد الحلاق',
  },
}

export function Hero() {
  const { language } = useLanguage()
  const text = copy[language]

  return (
    <section id="home" className="container-page hero-layout" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-location"><MapPin size={16} aria-hidden="true" />{text.location}</p>
        <h1 id="hero-title">{profile.name[language]}</h1>
        <p className="hero-role">{text.role}</p>
        <p className="hero-intro">{text.intro}</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/#projects" className="btn btn-primary">
            {text.work}<ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link to="/#contact" className="btn btn-outline">{text.contact}</Link>
        </div>
      </div>
      {profile.avatarSrc && (
        <img
          className="hero-portrait"
          src={profile.avatarSrc}
          alt={text.portrait}
          width={460}
          height={460}
          fetchPriority="high"
        />
      )}
    </section>
  )
}
