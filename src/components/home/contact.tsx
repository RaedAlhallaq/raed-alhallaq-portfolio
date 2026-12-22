import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { contact, socials } from '@/data'
import { Section } from './section'

export function Contact() {
  const { language } = useLanguage()
  const english = language === 'en'

  return (
    <Section id="contact" className="contact-section">
      <div className="container-page">
        <div className="contact-panel">
          <div>
            <h2 id="contact-heading">{english ? 'Get in touch' : 'تواصل معي'}</h2>
            <a href={'mailto:' + contact.email} className="contact-email" dir="ltr">{contact.email}</a>
          </div>
          <ul className="contact-links">
            <li>
              <a className="btn btn-primary" href={'mailto:' + contact.email}>
                <Mail size={17} aria-hidden="true" />{english ? 'Email me' : 'راسلني'}
              </a>
            </li>
            {socials.filter((social) => social.platform !== 'whatsapp').map((social) => (
              <li key={social.platform}>
                <a className="btn btn-outline" href={social.url} target="_blank" rel="noopener noreferrer">
                  {social.label}<ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <a className="btn btn-outline" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} aria-hidden="true" />{english ? 'WhatsApp' : 'واتساب'}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
