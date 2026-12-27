import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { projects } from '@/data'
import type { Project } from '@/types'
import { ProjectCard } from './project-card'
import { CATEGORY_LABELS } from './project-labels'

const selectedSlugs = ['volungate-iug', 'echogrow', 'reusable-data-table', 'reusable-stepper']
const selected = selectedSlugs.flatMap((slug) => projects.find((project) => project.slug === slug) ?? [])
const inProgress = projects.filter((project) => project.progress)
const archive = projects.filter((project) => !project.progress && !selectedSlugs.includes(project.slug))

function ProjectRows({ entries }: { entries: Project[] }) {
  const { language } = useLanguage()

  return (
    <ul className="project-list">
      {entries.map((project) => (
        <li key={project.slug}>
          <Link to={'/projects/' + project.slug}>
            <h4>{project.title[language]}</h4>
            <p>{project.progress?.label[language] ?? (project.category ? CATEGORY_LABELS[project.category][language] : project.summary[language])}</p>
            <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ProjectsGrid() {
  const { language } = useLanguage()
  const english = language === 'en'

  return (
    <>
      <ul className="project-grid" aria-label={english ? 'Selected projects' : 'المشاريع المختارة'}>
        {selected.map((project) => <li key={project.slug}><ProjectCard project={project} /></li>)}
      </ul>
      <div className="work-index">
        <section aria-labelledby="in-progress-heading">
          <h3 id="in-progress-heading">{english ? 'In progress' : 'قيد التطوير'}</h3>
          <ProjectRows entries={inProgress} />
        </section>
        <details className="work-archive">
          <summary>{english ? 'Project archive' : 'أرشيف المشاريع'}<Plus size={18} aria-hidden="true" /></summary>
          <ProjectRows entries={archive} />
        </details>
      </div>
    </>
  )
}
