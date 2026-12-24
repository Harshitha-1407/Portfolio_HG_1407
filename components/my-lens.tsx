import { ArrowRight } from 'lucide-react'
import { lens } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

export function MyLens() {
  return (
    <section id="my-lens" className="relative border-t border-foreground/10 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="02">{lens.label}</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 className="font-serif text-balance text-4xl leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
              {lens.headline.lead}{' '}
              <span className="italic text-highlight">{lens.headline.emphasis}</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4 lg:self-end">
            <p className="text-pretty leading-relaxed text-muted-foreground">{lens.intro}</p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {lens.principles.map((principle, index) => (
            <li
              key={principle.number}
              className="group relative border-t border-foreground/15 pt-7"
            >
              <span
                aria-hidden="true"
                className="absolute -top-[3.5px] left-0 h-[7px] w-[7px] rounded-full border border-highlight/70 bg-background transition-colors duration-300 group-hover:bg-highlight"
              />
              <Reveal delay={index * 70}>
                <span className="font-serif text-xl italic text-highlight">
                  {principle.number}
                </span>
                <h3 className="mt-2 font-serif text-2xl uppercase leading-tight tracking-[0.08em]">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
                  {principle.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <p className="mt-12 max-w-xl font-serif text-lg italic leading-snug text-muted-foreground">
            {lens.footnote}
          </p>
          <a
            href={lens.link.href}
            className="group mt-10 inline-flex items-center gap-2.5 text-sm text-highlight underline decoration-highlight/40 underline-offset-[6px] transition-colors duration-300 hover:decoration-highlight"
          >
            {lens.link.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
