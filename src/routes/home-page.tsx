import { useLanguage } from '@/providers/language'
import { useDocumentMeta } from '@/hooks/use-document-meta'
import { siteContext } from '@/data'
import { About } from '@/components/home/about'
import { Contact } from '@/components/home/contact'
import { Hero } from '@/components/home/hero'
import { Journey } from '@/components/home/journey'
import { ProjectsPreview } from '@/components/home/projects-preview'
import { Skills } from '@/components/home/skills'

const TITLE = {
  en: 'Raed Alhallaq — Front-End Developer (React & TypeScript)',
  ar: 'رائد الحلاق — مطوّر واجهات أمامية (React وTypeScript)',
}

const DESCRIPTION = {
  en: 'Front-end developer in Gaza building React and TypeScript interfaces. Explore my projects, experience, and training.',
  ar: 'مطوّر واجهات أمامية من غزة باستخدام React وTypeScript. تعرّف على مشاريعي وخبرتي وتدريباتي.',
}

export function HomePage() {
  const { language } = useLanguage()

  useDocumentMeta({
    title: TITLE[language],
    description: DESCRIPTION[language],
    ogUrl: siteContext.baseUrl,
  })

  return (
    <>
      <Hero />
      <ProjectsPreview />
      <div className="profile-section">
        <About />
        <Skills />
        <Journey />
      </div>
      <Contact />
    </>
  )
}
