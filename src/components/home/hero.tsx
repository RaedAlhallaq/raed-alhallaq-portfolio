import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { contact, profile } from '@/data'

const copy = {
  en: {
    role: 'Front-End Developer',
    intro: 'I build accessible web interfaces with React and TypeScript, from reusable components to full product experiences.',
    location: 'Gaza, Palestine',
    work: 'Explore my work',
    contact: 'Email me',
  },
  ar: {
    role: 'مطوّر واجهات أمامية',
    intro: 'أطوّر واجهات ويب سهلة الاستخدام باستخدام React وTypeScript، من المكوّنات القابلة لإعادة الاستخدام إلى واجهات المنتجات المتكاملة.',
    location: 'غزة، فلسطين',
    work: 'تصفّح أعمالي',
    contact: 'راسلني',
  },
}

export function Hero() {
  const { language } = useLanguage()
  const text = copy[language]

  return (
    <section id="home" className="container-page hero-layout" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{text.role}</p>
        <h1 id="hero-title">{profile.name[language]}</h1>
        <p className="hero-intro">{text.intro}</p>
        <div className="hero-actions">
          <Link to="/#projects" className="btn btn-primary">
            {text.work}<ArrowDown size={16} aria-hidden="true" />
          </Link>
          <a href={'mailto:' + contact.email} className="text-link">
            {text.contact}<ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </a>
        </div>
      </div>
      {profile.avatarSrc && (
        <figure className="portrait-frame">
          <img
            className="hero-portrait"
            src={profile.avatarSrc}
            alt={profile.name[language]}
            width={460}
            height={460}
            fetchPriority="high"
          />
          <figcaption>{text.location}</figcaption>
        </figure>
      )}
    </section>
  )
}
