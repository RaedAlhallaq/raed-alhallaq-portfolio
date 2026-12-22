import { useLanguage } from '@/providers/language'
import { ProjectsGrid } from '@/components/projects/projects-grid'
import { Section, SectionIntro } from './section'

export function ProjectsPreview() {
  const { language } = useLanguage()

  return (
    <Section id="projects" className="work-section">
      <div className="container-page">
        <SectionIntro
          id="projects-heading"
          title={language === 'en' ? 'Selected projects' : 'مشاريع مختارة'}
          description={language === 'en'
            ? 'Product work, reusable components, and academic projects.'
            : 'تطبيقات عملت عليها، ومكوّنات قابلة لإعادة الاستخدام، ومشاريع جامعية.'}
        />
        <ProjectsGrid />
      </div>
    </Section>
  )
}
