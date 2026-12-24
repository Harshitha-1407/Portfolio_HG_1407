import { ArrowUpRight } from 'lucide-react'
import { contact } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

export function Contact() {
  const { headline } = contact

  return (
    <section id="contact" className="relative border-t border-foreground/10 py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="06">{contact.label}</SectionLabel>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif text-balance text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[1.03] tracking-[-0.015em]">
              {headline.lead} <span className="italic text-highlight">{headline.emphasis}</span>
            </h2>
            <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              {contact.intro}
            </p>
            <p className="mt-12 font-serif text-2xl italic text-foreground/80">
              {contact.signoff}
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 lg:self-end">
            <ul className="border-t border-foreground/12">
              {contact.links.map((link) => (
                <li key={link.label} className="border-b border-foreground/12">
                  {link.href ? (
                    <a
                      href={link.href}
                      className="group flex items-center justify-between gap-4 py-4 transition-colors duration-300 hover:text-highlight"
                    >
                      <span className="flex flex-col gap-1">
                        <span className="eyebrow text-highlight">{link.label}</span>
                        <span className="font-serif text-lg">{link.value}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-highlight"
                      />
                    </a>
                  ) : (
                    <div className="flex items-center justify-between gap-4 py-4">
                      <span className="flex flex-col gap-1">
                        <span className="eyebrow text-highlight">{link.label}</span>
                        <span className="font-serif text-lg text-muted-foreground">
                          {link.value}
                        </span>
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
                        {contact.addLinkLabel}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
