import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { contact, socials } from '@/data'
import { Section } from './section'

export function Contact() {
  const { language } = useLanguage()
  const english = language === 'en'

  return (
    <Section id="contact" className="contact-section">
      <div className="container-page contact-layout">
        <div>
          <h2 id="contact-heading">{english ? 'Get in touch' : 'تواصل معي'}</h2>
          <a href={'mailto:' + contact.email} className="contact-email">
            <bdi dir="ltr">{contact.email}</bdi>
            <ArrowUpRight className="size-5 rtl:-scale-x-100" aria-hidden="true" />
          </a>
        </div>
        <ul className="contact-links">
          {socials.map((social) => (
            <li key={social.platform}>
              <a className="text-link" href={social.url} target="_blank" rel="noopener noreferrer">
                {social.platform === 'whatsapp' && !english ? 'واتساب' : social.label}
                <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
