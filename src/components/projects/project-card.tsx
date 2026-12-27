import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import type { Project } from '@/types'
import { ProjectVisual } from './project-visual'
import { CATEGORY_LABELS } from './project-labels'

export function ProjectCard({ project }: { project: Project }) {
  const { language } = useLanguage()
  const role = project.ownership.kind === 'team' ? project.ownership.role?.[language] : undefined
  const category = project.category ? CATEGORY_LABELS[project.category][language] : null

  return (
    <article className="project-card">
      <Link to={'/projects/' + project.slug} className="project-card-link">
        <ProjectVisual project={project} className="project-card-media" />
        <div className="project-card-body">
          {category && <p className="eyebrow">{category}</p>}
          <h3>{project.title[language]}</h3>
          <ArrowUpRight className="project-card-arrow size-5 rtl:-scale-x-100" aria-hidden="true" />
          <p className="project-summary">{project.summary[language]}</p>
          {role && <p className="project-role">{role}</p>}
        </div>
      </Link>
    </article>
  )
}
