import { useLanguage } from '@/providers/language'
import type { ProjectCategory } from '@/types'
import { ALL_CATEGORIES_LABEL, CATEGORY_LABELS } from './project-labels'

interface CategoryFilterProps {
  categories: ProjectCategory[]
  active: ProjectCategory | null
  onSelect: (category: ProjectCategory | null) => void
}

export function CategoryFilter({ categories, active, onSelect }: CategoryFilterProps) {
  const { language } = useLanguage()

  return (
    <div className="category-filter" role="group" aria-label={language === 'en' ? 'Filter projects by category' : 'تصفية المشاريع حسب الفئة'}>
      {[null, ...categories].map((category) => (
        <button key={category ?? 'all'} type="button" aria-pressed={category === active} onClick={() => onSelect(category)}>
          {category ? CATEGORY_LABELS[category][language] : ALL_CATEGORIES_LABEL[language]}
        </button>
      ))}
    </div>
  )
}
