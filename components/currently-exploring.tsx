import { exploring } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

export function CurrentlyExploring() {
  return (
    <section id="about" className="relative border-t border-foreground/10 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="01">{exploring.label}</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <h2 className="max-w-md font-serif text-balance text-4xl leading-[1.08] sm:text-[2.75rem]">
              {exploring.headline}
            </h2>
            <p className="mt-5 max-w-sm text-pretty leading-relaxed text-muted-foreground">
              {exploring.intro}
            </p>
          </Reveal>

          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {exploring.items.map((item, index) => (
              <li key={item.number} className="border-t border-foreground/12">
                <Reveal delay={index * 80} className="py-6">
                  <span className="font-serif text-base italic text-highlight">
                    {item.number}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl leading-snug">{item.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal>
          <figure className="mt-16 border-y border-foreground/12 bg-surface/40 px-6 py-12 sm:px-12 lg:mt-20 lg:px-16 lg:py-16">
            <figcaption className="eyebrow text-highlight">{exploring.questionLabel}</figcaption>
            <blockquote className="mt-5 max-w-4xl font-serif text-balance text-2xl leading-[1.3] sm:text-3xl lg:text-[2.15rem]">
              <span aria-hidden="true" className="text-accent">
                “
              </span>
              {exploring.question}
              <span aria-hidden="true" className="text-accent">
                ”
              </span>
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
