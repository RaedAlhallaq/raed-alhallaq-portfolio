import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '@/components/shared/brand-icons'
import { useLanguage } from '@/providers/language'
import { localize } from '@/lib/localize'
import type { Project } from '@/types/project'
import { LINK_TYPE_LABELS } from './project-labels'

interface ProjectLinksProps {
  project: Project
}

/** Real, always-visible project links with an explicit external marker. */
export function ProjectLinks({ project }: ProjectLinksProps) {
  const { language } = useLanguage()

  if (project.links.length === 0) return null

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {project.links.map((link) => {
        const isExternal = link.type !== 'repository'
        const label = localize(link.label ?? LINK_TYPE_LABELS[link.type], language)

        return (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              aria-label={`${label}: ${localize(project.title, language)}`}
              className="btn btn-outline"
            >
              {isExternal ? (
                <ArrowUpRight
                  className="size-4 shrink-0 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              ) : (
                <GithubIcon
                  className="size-4 shrink-0"
                  aria-hidden="true"
                />
              )}
              {label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
