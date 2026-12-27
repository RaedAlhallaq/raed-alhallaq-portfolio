import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { useDocumentMeta } from '@/hooks/use-document-meta'
import { projects, siteContext } from '@/data'
import type { Project } from '@/types'
import { ProjectVisual } from '@/components/projects/project-visual'
import { ProjectLinks } from '@/components/projects/project-links'
import { CATEGORY_LABELS, ownershipEvidenceLabel } from '@/components/projects/project-labels'
import { NotFoundPage } from './not-found-page'

const copy = {
  en: { back: 'All work', overview: 'Overview', technical: 'Technologies', role: 'My role', status: 'Project status', next: 'Next milestone', related: 'Related work' },
  ar: { back: 'كل الأعمال', overview: 'عن المشروع', technical: 'التقنيات', role: 'دوري', status: 'حالة المشروع', next: 'الخطوة التالية', related: 'أعمال مرتبطة' },
}

function ProjectDetail({ project }: { project: Project }) {
  const { language } = useLanguage()
  const text = copy[language]
  const title = project.title[language]
  const category = project.category ? CATEGORY_LABELS[project.category][language] : null
  const role = project.ownership.kind === 'team' ? project.ownership.role?.[language] : null
  const related = projects.filter((entry) => entry.slug !== project.slug && entry.category === project.category && !entry.progress).slice(0, 3)

  useDocumentMeta({ title: title + ' — Raed Alhallaq', description: project.summary[language], ogUrl: siteContext.baseUrl ? siteContext.baseUrl + 'projects/' + project.slug : null })

  return (
    <article className="container-page project-detail">
      <Link to="/#projects" className="text-link"><ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />{text.back}</Link>
      <header className="detail-intro">
        {category && <p className="eyebrow">{category}</p>}
        <h1>{title}</h1>
        <p className="hero-intro">{project.summary[language]}</p>
        <ProjectLinks project={project} />
      </header>
      <div className="detail-layout">
        <div>
          {project.details && (
            <div>
              <h2>{text.overview}</h2>
              <div className="body-copy">
                {project.details[language].split('\n').filter((line) => line.trim()).map((line) => <p key={line}>{line}</p>)}
                {project.note && <p>{project.note[language]}</p>}
              </div>
            </div>
          )}
          {project.progress && (
            <div className={project.details ? 'mt-6' : undefined}>
              <h2>{text.next}</h2>
              <p className="body-copy">{project.progress.next[language]}</p>
            </div>
          )}
        </div>
        <dl>
          <div>
            <dt>{text.role}</dt>
            <dd>{role ?? ownershipEvidenceLabel(project, language)}</dd>
          </div>
          {project.progress && <div><dt>{text.status}</dt><dd>{project.progress.label[language]}</dd></div>}
          {project.stack && (
            <div>
              <dt>{text.technical}</dt>
              <dd><ul className="tag-list">{project.stack.map((tech) => <li key={tech} dir="ltr">{tech}</li>)}</ul></dd>
            </div>
          )}
        </dl>
      </div>
      <ProjectVisual project={project} className="detail-media" />
      {related.length > 0 && (
        <section className="detail-related" aria-labelledby="related-heading">
          <h2 id="related-heading">{text.related}</h2>
          <ul className="project-list">
            {related.map((entry) => (
              <li key={entry.slug}>
                <Link to={'/projects/' + entry.slug}>
                  <div><h3>{entry.title[language]}</h3><p>{entry.summary[language]}</p></div>
                  <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((entry) => entry.slug === slug)
  return project ? <ProjectDetail project={project} /> : <NotFoundPage />
}
