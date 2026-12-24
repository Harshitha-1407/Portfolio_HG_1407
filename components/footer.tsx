import { ArrowUp } from 'lucide-react'
import { footer, profile } from '@/lib/content'

type FooterProps = {
  // Case-study and note pages point back to the homepage top.
  homeHref?: string
}

export function Footer({ homeHref = '#top' }: FooterProps) {
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-baseline gap-4">
          <span className="font-serif text-xl leading-none" aria-hidden="true">
            {profile.monogram}
            <span className="text-highlight">.</span>
          </span>
          <p className="text-sm leading-relaxed text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. {footer.note}
          </p>
        </div>

        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="hidden sm:inline">{footer.setIn}</span>
          <a
            href={homeHref}
            className="group inline-flex items-center gap-2 text-foreground/80 transition-colors duration-300 hover:text-highlight"
          >
            {footer.backToTop}
            <ArrowUp
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
