import Link from 'next/link'
import { fieldNotes, getReadingTime, isPublished } from '@/lib/field-notes'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

export function FieldNotes() {
  const { headline } = fieldNotes

  return (
    <section
      id="field-notes"
      className="relative border-t border-foreground/10 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="05">{fieldNotes.label}</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif text-balance text-4xl leading-[1.08] sm:text-5xl">
              {headline.lead} <span className="italic text-highlight">{headline.emphasis}</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {fieldNotes.intro}
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {fieldNotes.categories.map((category, index) => (
            <li key={category.number} className="border-t border-foreground/12 pt-5">
              <Reveal delay={index * 70}>
                <h3 className="font-serif text-xl leading-snug">
                  <span className="mr-3 font-serif text-base italic text-highlight">
                    {category.number}
                  </span>
                  {category.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h3 className="eyebrow text-highlight">{fieldNotes.entriesLabel}</h3>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground/80">
            {fieldNotes.entriesNote}
          </p>
        </div>

        <ol className="mt-5 border-t border-foreground/12">
          {fieldNotes.entries.map((note, index) => {
            const published = isPublished(note)

            return (
              <li key={note.slug} className="border-b border-foreground/12">
                <Reveal delay={index * 80}>
                  <article className="grid gap-4 py-8 sm:grid-cols-[3rem_1fr] sm:gap-6 lg:grid-cols-12 lg:gap-8">
                    <span
                      aria-hidden="true"
                      className="font-serif text-xl italic text-highlight lg:col-span-1"
                    >
                      {note.index}
                    </span>

                    <div className="lg:col-span-8">
                      <p className="eyebrow text-muted-foreground">{note.category}</p>
                      <h4 className="mt-2 font-serif text-2xl leading-snug sm:text-3xl">
                        {note.title}
                      </h4>
                      <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
                        {note.excerpt}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground lg:col-span-3 lg:flex-col lg:items-end lg:justify-between lg:gap-2">
                      <span className="flex flex-col gap-1 lg:items-end">
                        <span>{note.date}</span>
                        <span>{getReadingTime(note)}</span>
                      </span>
                      {published ? (
                        <Link
                          href={`/field-notes/${note.slug}`}
                          className="border-b border-highlight/40 pb-0.5 text-highlight transition-colors duration-300 hover:border-highlight"
                        >
                          {fieldNotes.readLabel}
                          <span className="sr-only"> — {note.title}</span>
                        </Link>
                      ) : (
                        <span className="text-highlight/80">{fieldNotes.forthcomingLabel}</span>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
