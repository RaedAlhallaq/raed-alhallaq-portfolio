import type { LocalizedString } from '@/types/localized'

interface NavItem {
  id: string
  href: string
  label: LocalizedString
}

export const navItems: NavItem[] = [
  { id: 'projects', href: '/#projects', label: { en: 'Work', ar: 'الأعمال' } },
  { id: 'about', href: '/#about', label: { en: 'Profile', ar: 'الملف الشخصي' } },
  { id: 'contact', href: '/#contact', label: { en: 'Contact', ar: 'تواصل' } },
]

export const siteSectionIds = [...navItems.map((item) => item.id), 'skills', 'journey']
