import { useLanguage } from '@/providers/language'
import { skills } from '@/data'
import type { SkillCategory } from '@/types'
import { Section, SectionIntro } from './section'

const groups: { id: SkillCategory; en: string; ar: string }[] = [
  { id: 'frontend', en: 'Front end', ar: 'الواجهات الأمامية' },
  { id: 'backend', en: 'Back end & data', ar: 'الخلفية والبيانات' },
  { id: 'languages', en: 'Languages & fundamentals', ar: 'اللغات والأساسيات' },
  { id: 'tools', en: 'Workflow', ar: 'أدوات وسير العمل' },
]

export function Skills() {
  const { language } = useLanguage()

  return (
    <Section id="skills">
      <div className="container-page">
        <SectionIntro id="skills-heading" title={language === 'en' ? 'Skills' : 'المهارات'} />
        <div className="skill-grid">
          {groups.map((group) => (
            <div key={group.id}>
              <h3>{group[language]}</h3>
              <ul className="tag-list">
                {skills.filter((skill) => skill.category === group.id).map((skill) => (
                  <li key={skill.id} dir="auto">{skill.name[language]}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
