import { beyondCode } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

export function BeyondTheCode() {
  const { education, involvement, interests, beyondAcademics } = beyondCode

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
            <div className="mt-6 max-w-md space-y-4 text-pretty leading-relaxed text-foreground/85">
              {beyondCode.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
            <Reveal delay={80}>
              <div className="border-t border-foreground/12 pt-5">
                <h3 className="eyebrow text-highlight">{education.label}</h3>
                <p className="mt-4 font-serif text-2xl leading-snug">{education.degree}</p>
                <p className="mt-1 text-muted-foreground">
                  {education.school} · {education.standing}
                </p>
                <dl className="mt-5 border-t border-foreground/12">
                  {education.rows.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1.5 border-b border-foreground/12 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
                    >
                      <dt className="eyebrow pt-1 text-highlight/90">{row.label}</dt>
                      <dd className="text-pretty font-serif text-lg leading-snug text-foreground/90">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={130}>
              <div className="border-t border-foreground/12 pt-5">
                <h3 className="eyebrow text-highlight">{involvement.label}</h3>
                <div className="mt-5 grid gap-6 sm:grid-cols-2 sm:gap-8">
                  {involvement.roles.map((role) => (
                    <div key={role.title}>
                      <h4 className="font-serif text-xl leading-snug">{role.title}</h4>
                      <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                        {role.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={170}>
              <div className="border-t border-foreground/12 pt-5">
                <h3 className="eyebrow text-highlight">{interests.label}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {interests.items.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-[2px] border border-foreground/12 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="border-t border-foreground/12 pt-5">
                <h3 className="eyebrow text-highlight">{beyondAcademics.label}</h3>
                <ul className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-2 font-serif text-lg leading-snug text-foreground/90">
                  {beyondAcademics.interests.map((interest, index) => (
                    <li key={interest} className="whitespace-nowrap">
                      {interest}
                      {index < beyondAcademics.interests.length - 1 && (
                        <span aria-hidden="true" className="ml-2.5 text-highlight/80">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
                  {beyondAcademics.note}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
