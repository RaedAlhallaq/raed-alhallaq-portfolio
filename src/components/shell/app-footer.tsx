import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/providers/language'
import { profile } from '@/data'

export function AppFooter() {
  const { language } = useLanguage()

  return (
    <footer className="border-t border-line">
      <div className="container-page footer-layout">
        <p>© {new Date().getFullYear()} {profile.name[language]}</p>
        <Link to="/#home" className="text-link">
          <ArrowUp size={15} aria-hidden="true" />
          {language === 'en' ? 'Back to top' : 'العودة إلى الأعلى'}
        </Link>
      </div>
    </footer>
  )
}
