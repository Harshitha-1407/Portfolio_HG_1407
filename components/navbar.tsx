'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '@/lib/content'
import { cn } from '@/lib/utils'

const sectionIds = nav.map((item) => item.href.replace('#', ''))

export function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [activeId, setActiveId] = useState('')
  const [scrolled, setScrolled] = useState(!isHome)
  const [menuOpen, setMenuOpen] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false })
  const listRef = useRef<HTMLUListElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Homepage: track which section is in view. Subpages: highlight their parent section.
  useEffect(() => {
    const update = () => {
      setScrolled(!isHome || window.scrollY > 16)

      if (!isHome) {
        const base = pathname.split('/')[1]
        setActiveId(base === 'field-notes' ? 'field-notes' : 'projects')
        return
      }

      const marker = window.innerHeight * 0.35
      let current = ''

      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top - marker <= 0) {
          current = id
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = sectionIds[sectionIds.length - 1]

      setActiveId(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [isHome, pathname])

  // Slide the pill to whichever link is active.
  useEffect(() => {
    const measure = () => {
      const list = listRef.current
      const link = linkRefs.current[activeId]
      if (!list || !link) {
        setPill((previous) => (previous.visible ? { ...previous, visible: false } : previous))
        return
      }
      const listRect = list.getBoundingClientRect()
      const linkRect = link.getBoundingClientRect()
      setPill({ left: linkRect.left - listRect.left, width: linkRect.width, visible: true })
    }

    measure()
    const observer = new ResizeObserver(measure)
    if (listRef.current) observer.observe(listRef.current)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [activeId])

  // Mobile menu: close on Escape, close when resizing up to desktop, lock background scroll.
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [menuOpen])

  const hrefFor = (hash: string) => (isHome ? hash : `/${hash}`)

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500',
          scrolled || menuOpen
            ? 'border-b border-foreground/10 bg-background/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:h-[72px]">
          <a
            href={hrefFor('#top')}
            aria-label={`${profile.name} — back to top`}
            className="group relative z-10 font-serif text-[22px] leading-none tracking-tight"
          >
            {profile.monogram}
            <span className="text-highlight transition-colors duration-300 group-hover:text-foreground">
              .
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul ref={listRef} className="relative flex items-center gap-1">
              <li
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-y-1 left-0 rounded-full bg-surface transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  pill.visible ? 'opacity-100' : 'opacity-0',
                )}
                style={{ width: pill.width, transform: `translateX(${pill.left}px)` }}
              />
              {nav.map((item) => {
                const id = item.href.replace('#', '')
                const isActive = id === activeId
                return (
                  <li key={item.href} className="relative z-10">
                    <a
                      ref={(node) => {
                        linkRefs.current[id] = node
                      }}
                      href={hrefFor(item.href)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'block rounded-full px-4 py-2 text-[13px] tracking-wide transition-colors duration-300',
                        isActive
                          ? 'text-foreground'
                          : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors duration-300 hover:bg-surface lg:hidden"
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-foreground/10 bg-background/95 backdrop-blur-lg lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex min-h-full max-w-6xl flex-col px-5 pb-10 pt-4 sm:px-8"
          >
            <ul className="flex flex-col">
              {nav.map((item, index) => {
                const id = item.href.replace('#', '')
                const isActive = id === activeId
                return (
                  <li key={item.href} className="border-b border-foreground/10">
                    <a
                      href={hrefFor(item.href)}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'flex items-baseline gap-4 py-4 font-serif text-3xl leading-none transition-colors duration-300',
                        isActive ? 'text-highlight' : 'text-foreground hover:text-highlight',
                      )}
                    >
                      <span className="font-sans text-[11px] tracking-[0.22em] text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
            <p className="mt-auto pt-10 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
              {profile.role} — {profile.institution}
            </p>
          </nav>
        </div>
      )}
    </>
  )
}
