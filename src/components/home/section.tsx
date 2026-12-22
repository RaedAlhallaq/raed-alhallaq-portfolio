import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  id: string
  className?: string
  children: ReactNode
}

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn('section-shell', className)} aria-labelledby={id + '-heading'}>
      {children}
    </section>
  )
}

interface SectionIntroProps {
  id: string
  title: string
  description?: string
}

export function SectionIntro({ id, title, description }: SectionIntroProps) {
  return (
    <header className="section-intro">
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  )
}
