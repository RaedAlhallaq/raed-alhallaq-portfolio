import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { certifications, experience, trainings } from '@/data'
import { Section, SectionIntro } from './section'

const copy = {
  en: { title: 'Experience & training', work: 'Experience', training: 'Training', certificates: 'Certificates', more: 'More training', source: 'Program details' },
  ar: { title: 'الخبرة والتدريب', work: 'الخبرة', training: 'التدريب', certificates: 'الشهادات', more: 'تدريبات أخرى', source: 'تفاصيل البرنامج' },
}

const featured = ['mrdt', 'codemap', 'netloopers']

export function Journey() {
  const { language } = useLanguage()
  const text = copy[language]

  return (
    <Section id="journey">
      <div className="container-page">
        <SectionIntro id="journey-heading" title={text.title} />
        <div className="journey-layout">
          <div>
            <h3>{text.work}</h3>
            <ul className="journey-list">
              {experience.map((entry) => (
                <li key={entry.id}>
                  <h4>{entry.role[language]}</h4>
                  <p className="journey-meta">{entry.organization[language]}{entry.period && ' · ' + entry.period[language]}</p>
                  {entry.summary && <p>{entry.summary[language]}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{text.training}</h3>
            <ul className="journey-list">
              {trainings.filter((entry) => featured.includes(entry.id)).map((entry) => (
                <li key={entry.id}>
                  <h4>{entry.name[language]}</h4>
                  <p className="journey-meta">{entry.provider[language]}{entry.period && ' · ' + entry.period[language]}</p>
                  {entry.note && <p>{entry.note[language]}</p>}
                  {entry.url && (
                    <a href={entry.url} target="_blank" rel="noopener noreferrer" className="text-link">
                      {text.source}<ArrowUpRight className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <details className="journey-disclosure">
              <summary>{text.more}<ChevronDown className="size-4" aria-hidden="true" /></summary>
              <ul className="journey-list">
                {trainings.filter((entry) => !featured.includes(entry.id)).map((entry) => (
                  <li key={entry.id}>
                    <h4>{entry.name[language]}</h4>
                    <p className="journey-meta">{entry.provider[language]}{entry.period && ' · ' + entry.period[language]}</p>
                    {entry.note && <p>{entry.note[language]}</p>}
                  </li>
                ))}
              </ul>
            </details>
            <details className="journey-disclosure">
              <summary>{text.certificates}<ChevronDown className="size-4" aria-hidden="true" /></summary>
              <ul className="journey-list">
                {certifications.map((entry) => (
                  <li key={entry.id}>
                    <h4>{entry.name[language]}</h4>
                    <p className="journey-meta">{entry.issuer[language]} · {entry.year}</p>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </Section>
  )
}
