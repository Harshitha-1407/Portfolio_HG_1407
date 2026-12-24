import { beyondCode } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

export function BeyondTheCode() {
  return (
    <section
      id="experience"
      className="relative border-t border-foreground/10 bg-surface/35 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="04">{beyondCode.label}</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <h2 className="font-serif text-balance text-4xl leading-[1.08] sm:text-5xl">
              {beyondCode.headline}
            </h2>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-foreground/85">
              {beyondCode.lead}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {beyondCode.note}
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <dl className="border-t border-foreground/12">
              {beyondCode.entries.map((entry) => (
                <div
                  key={entry.label}
                  className="grid gap-2 border-b border-foreground/12 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6"
                >
                  <dt className="eyebrow pt-1.5 text-highlight">{entry.label}</dt>
                  <dd className="text-pretty font-serif text-xl leading-snug text-foreground/90 sm:text-[1.35rem]">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
