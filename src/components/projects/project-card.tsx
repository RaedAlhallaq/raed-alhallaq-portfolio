import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import type { Project } from '@/types'
import { ProjectVisual } from './project-visual'
import { CATEGORY_LABELS } from './project-labels'

export function ProjectCard({ project }: { project: Project }) {
  const { language } = useLanguage()
  const role = project.ownership.kind === 'team' ? project.ownership.role?.[language] : null
  const category = project.category ? CATEGORY_LABELS[project.category][language] : null

  return (
    <article className="project-card">
      <Link to={'/projects/' + project.slug} className="project-card-link">
        {project.images.length > 0 && <ProjectVisual project={project} className="project-card-media" />}
        <div className="project-card-body">
          {category && <p className="project-category">{category}</p>}
          <h3>{project.title[language]}<ArrowUpRight className="size-5 rtl:-scale-x-100" aria-hidden="true" /></h3>
          <p className="project-summary">{project.summary[language]}</p>
          {role && <p className="project-role">{role}</p>}
          {project.stack && (
            <ul className="tag-list" aria-label={language === 'en' ? 'Technologies' : 'التقنيات'}>
              {project.stack.slice(0, 3).map((tech) => <li key={tech} dir="ltr">{tech}</li>)}
            </ul>
          )}
        </div>
      </Link>
    </article>
  )
}
