import type { CaseStudySection } from '@/lib/projects'
import { cn } from '@/lib/utils'

type CaseStudyBlockProps = {
  index: string
  section: CaseStudySection
}

export function CaseStudyBlock({ index, section }: CaseStudyBlockProps) {
  return (
    <section className="border-t border-foreground/12 pt-8">
      <div className="flex items-center gap-4">
        <span className="font-serif text-sm italic text-highlight" aria-hidden="true">
          {index}
        </span>
        <span className="eyebrow text-muted-foreground">{section.label}</span>
      </div>
      <h2 className="mt-3 max-w-2xl font-serif text-balance text-3xl leading-tight sm:text-[2.1rem]">
        {section.title}
      </h2>

      {section.paragraphs?.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-4 max-w-2xl text-pretty leading-relaxed text-foreground/85"
        >
          {paragraph}
        </p>
      ))}

      {section.quote && (
        <blockquote className="mt-6 max-w-2xl border-y border-foreground/12 bg-surface/40 px-6 py-6 font-serif text-xl italic leading-snug text-foreground/95 sm:text-2xl">
          “{section.quote}”
        </blockquote>
      )}

      {section.items && (
        <ol className="mt-6 border-t border-foreground/12">
          {section.items.map((item, itemIndex) => (
            <li
              key={item.title ?? item.text ?? itemIndex}
              className={cn(
                'grid gap-2 border-b border-foreground/12 py-5',
                item.marker && 'sm:grid-cols-[2.5rem_1fr] sm:gap-4',
              )}
            >
              {item.marker && (
                <span className="font-serif text-lg italic text-highlight" aria-hidden="true">
                  {item.marker}
                </span>
              )}
              <div>
                {item.title && (
                  <h3 className="font-serif text-xl leading-snug">{item.title}</h3>
                )}
                {item.text && (
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {item.text}
                  </p>
                )}
                {item.detail && (
                  <ul className="mt-3 grid gap-1.5">
                    {item.detail.map((line) => (
                      <li
                        key={line}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden="true" className="text-highlight/70">
                          —
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {section.groups?.map((group) => (
        <div key={group.label} className="mt-8">
          <h3 className="eyebrow text-highlight">{group.label}</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-x-8">
            {group.items.map((line) => (
              <li key={line} className="text-sm leading-relaxed text-muted-foreground">
                <span aria-hidden="true" className="mr-2 text-highlight/70">
                  —
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {section.chips?.map((group) => (
        <div key={group.label} className="mt-7">
          <h3 className="eyebrow text-highlight">{group.label}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-[2px] border border-foreground/12 px-2 py-0.5 text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {section.note && (
        <p className="mt-5 max-w-2xl text-sm italic leading-relaxed text-muted-foreground">
          {section.note}
        </p>
      )}

      {section.placeholder && (
        <p className="mt-5 inline-flex border border-dashed border-foreground/25 px-3 py-2 text-sm italic leading-relaxed text-muted-foreground">
          {section.placeholder}
        </p>
      )}
    </section>
  )
}
