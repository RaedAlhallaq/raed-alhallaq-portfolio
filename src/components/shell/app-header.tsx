import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '@/providers/language'
import { useTheme } from '@/providers/theme'
import { profile } from '@/data'
import { useActiveSection } from '@/hooks/use-active-section'
import { navItems, siteSectionIds } from './nav-items'

const copy = {
  en: { nav: 'Main navigation', menu: 'Open menu', close: 'Close menu', dark: 'Switch to dark mode', light: 'Switch to light mode', language: 'Switch to Arabic' },
  ar: { nav: 'التنقل الرئيسي', menu: 'فتح القائمة', close: 'إغلاق القائمة', dark: 'التبديل إلى الوضع الداكن', light: 'التبديل إلى الوضع الفاتح', language: 'Switch to English' },
}

export function AppHeader() {
  const { language, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const activeSection = useActiveSection(siteSectionIds, pathname === '/')
  const profileActive = activeSection === 'skills' || activeSection === 'journey'
  const currentSection = profileActive ? 'about' : activeSection
  const text = copy[language]

  useEffect(() => {
    if (!open) return
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open])

  const renderNav = () => (
    <ul>
      {navItems.map((item) => (
        <li key={item.id}>
          <Link to={item.href} onClick={() => setOpen(false)} aria-current={pathname === '/' && currentSection === item.id ? 'location' : undefined}>
            {item.label[language]}
          </Link>
        </li>
      ))}
    </ul>
  )

  return (
    <header className="site-header">
      <div className="container-page nav-layout">
        <Link className="nav-name" to="/#home" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="nav-mark">RA</span>
          {profile.name[language]}
        </Link>
        <nav aria-label={text.nav} className="desktop-nav">{renderNav()}</nav>
        <div className="nav-controls">
          <button type="button" className="icon-button" onClick={toggleLanguage} aria-label={text.language}>
            <span lang={language === 'ar' ? 'en' : 'ar'}>{language === 'ar' ? 'EN' : 'عربي'}</span>
          </button>
          <button type="button" className="icon-button" onClick={toggleTheme} aria-label={theme === 'dark' ? text.light : text.dark}>
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button type="button" ref={button} className="icon-button mobile-menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? text.close : text.menu}>
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className="container-page mobile-nav" aria-label={text.nav} hidden={!open}>
        {renderNav()}
      </nav>
    </header>
  )
}
