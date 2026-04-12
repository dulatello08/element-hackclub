import { useEffect, useState } from 'react'

type NavKey = 'board' | 'docs' | 'contribution' | 'demo'
type Theme = 'light' | 'dark'

type SiteNavProps = {
  active?: NavKey
}

const navItems: Array<{ key: NavKey; href: string; label: string }> = [
  { key: 'board', href: '/board', label: 'Board' },
  { key: 'docs', href: '/detail', label: 'Docs' },
  { key: 'contribution', href: '/contribution', label: 'Contributions' },
  { key: 'demo', href: '/demo', label: 'Demo' },
]

function getDocumentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

function resolveInitialTheme(): Theme {
  const saved = window.localStorage.getItem('element-theme')
  if (saved === 'light' || saved === 'dark') {
    return saved
  }

  return getDocumentTheme()
}

export function SiteNav({ active }: SiteNavProps) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const initialTheme = resolveInitialTheme()
    applyTheme(initialTheme)
    setTheme(initialTheme)
  }, [])

  function toggleTheme() {
    const currentTheme = getDocumentTheme()
    const nextTheme: Theme = currentTheme === 'dark' ? 'light' : 'dark'
    applyTheme(nextTheme)
    window.localStorage.setItem('element-theme', nextTheme)
    setTheme(nextTheme)
  }

  return (
    <nav className="sticky top-0 z-50 flex w-full max-w-none items-center justify-between border-b-4 border-black bg-surface-container-low px-8 py-4 text-on-surface">
      <a href="/" className="flex items-center gap-3 font-headline text-2xl font-black tracking-tighter uppercase">
        <img
          alt="Element logo"
          className="h-9 w-9 border-2 border-black bg-white object-contain p-0.5"
          src="/favicon.svg"
        />
        <span>Element</span>
      </a>
      <div className="hidden items-center gap-8 md:flex">
        {navItems.map((item) => (
          <a
            key={item.key}
            className={[
              'px-2 py-1 font-headline font-bold tracking-tighter uppercase transition-none',
              active === item.key
                ? 'border-b-4 border-primary-container text-primary-container'
                : 'text-on-surface hover:bg-primary-container hover:text-white',
            ].join(' ')}
            href={item.href}
          >
            {item.label}
          </a>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <button
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="heavy-border flex h-10 w-10 items-center justify-center bg-surface-container-lowest text-on-surface hover:bg-primary-container hover:text-white"
          onClick={toggleTheme}
          type="button"
        >
          <span className="material-symbols-outlined text-xl">{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
        </button>
        <span className="material-symbols-outlined text-3xl">account_circle</span>
      </div>
    </nav>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="flex w-full flex-col gap-4 border-t-4 border-black bg-surface-container-low px-8 py-6 text-on-surface md:flex-row md:items-center md:justify-between md:gap-8">
      <div className="flex items-center gap-2 font-headline text-lg font-black uppercase">
        <img
          alt="Element logo"
          className="h-7 w-7 border-2 border-black bg-white object-contain p-0.5"
          src="/favicon.svg"
        />
        <span>Element</span>
      </div>
      <p className="font-label text-xs tracking-wider uppercase">Ship one component of a real computing system.</p>
      <div className="flex items-center gap-6">
        <a className="font-label text-xs tracking-widest uppercase hover:text-primary-container" href="#">
          Privacy
        </a>
        <a className="font-label text-xs tracking-widest uppercase hover:text-primary-container" href="#">
          Terms
        </a>
        <span className="font-label text-xs tracking-widest uppercase">© {year}</span>
      </div>
    </footer>
  )
}
