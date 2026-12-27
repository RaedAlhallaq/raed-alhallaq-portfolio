import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { useDocumentMeta } from '@/hooks/use-document-meta'

const copy = {
  en: { title: 'Page not found', home: 'Back home' },
  ar: { title: 'الصفحة غير موجودة', home: 'العودة للرئيسية' },
}

export function NotFoundPage() {
  const { language } = useLanguage()
  const text = copy[language]

  useDocumentMeta({ title: text.title })

  return (
    <section className="container-page error-page">
      <p className="eyebrow">404</p>
      <h1>{text.title}</h1>
      <div className="hero-actions">
        <Link to="/" className="btn btn-primary">
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
          {text.home}
        </Link>
      </div>
    </section>
  )
}
