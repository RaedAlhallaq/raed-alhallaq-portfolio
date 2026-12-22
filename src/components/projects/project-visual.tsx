import { useLanguage } from '@/providers/language'
import { cn } from '@/lib/utils'
import type { Project } from '@/types/project'

export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const { language } = useLanguage()
  const image = project.images[0]
  if (!image) return null

  return (
    <figure className={cn('project-media', className)}>
      <img src={image.src} alt={image.alt[language]} loading="lazy" decoding="async" />
    </figure>
  )
}
