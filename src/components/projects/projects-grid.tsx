import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { projects } from '@/data'
import type { ProjectCategory } from '@/types'
import { CategoryFilter } from './category-filter'
import { ProjectCard } from './project-card'
import { CATEGORY_LABELS, EMPTY_CATEGORY_TEXT } from './project-labels'

const categories: ProjectCategory[] = ['frontend', 'full-stack', 'backend']
const selectedSlugs = ['echogrow', 'volungate-iug', 'reusable-data-table', 'wekicode']
const selectedProjects = selectedSlugs.flatMap((slug) => projects.find((project) => project.slug === slug) ?? [])

export function ProjectsGrid() {
  const { language } = useLanguage()
  const [category, setCategory] = useState<ProjectCategory | null>(null)
  const [expanded, setExpanded] = useState(false)
  const visible = category ? projects.filter((project) => project.category === category) : selectedProjects
  const other = projects.filter((project) => !selectedSlugs.includes(project.slug))
  const libraryId = 'other-projects'

  return (
    <>
      <CategoryFilter categories={categories} active={category} onSelect={setCategory} />
      {visible.length ? (
        <ul className="project-grid" aria-label={language === 'en' ? 'Projects' : 'المشاريع'}>
          {visible.map((project) => <li key={project.slug}><ProjectCard project={project} /></li>)}
        </ul>
      ) : (
        <p className="mt-6 text-muted-foreground" role="status">{EMPTY_CATEGORY_TEXT[language]}</p>
      )}
      {!category && other.length > 0 && (
        <div className="mt-8">
          <button
            className="btn btn-outline"
            type="button"
            aria-expanded={expanded}
            aria-controls={libraryId}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded
              ? (language === 'en' ? 'Hide other projects' : 'أخفِ المشاريع الأخرى')
              : (language === 'en' ? 'Browse all projects' : 'تصفّح جميع المشاريع')}
            <ArrowDown className={expanded ? 'size-4 rotate-180' : 'size-4'} aria-hidden="true" />
          </button>
          <ul id={libraryId} hidden={!expanded} className="project-list">
            {other.map((project) => (
              <li key={project.slug}>
                <Link to={'/projects/' + project.slug}>
                  <div>
                    <h3>{project.title[language]}</h3>
                    <p>{project.summary[language]}</p>
                  </div>
                  {project.category && <span>{CATEGORY_LABELS[project.category][language]}</span>}
                  <ArrowUpRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
