import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { NoteVisual } from '@/components/note-visual'
import { Reveal } from '@/components/reveal'
import {
  fieldNotes,
  getFieldNote,
  getReadingTime,
  isPublished,
  type NoteBlock,
} from '@/lib/field-notes'

type PageProps = {
  params: Promise<{ slug: string }>
}

function getPublishedNote(slug: string) {
  const note = getFieldNote(slug)
  return note && isPublished(note) ? note : undefined
}

export function generateStaticParams() {
  return fieldNotes.entries.filter(isPublished).map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const note = getPublishedNote(slug)
  if (!note) return { title: 'Field Notes — Harshitha Golla' }

  return {
    title: `${note.title} — Field Notes — Harshitha Golla`,
    description: note.excerpt,
    openGraph: {
      title: note.title,
      description: note.excerpt,
      type: 'article',
    },
  }
}

function renderBlock(block: NoteBlock, index: number) {
  switch (block.type) {
    case 'paragraph':
      return index === 0 ? (
        <p key={index} className="text-pretty text-xl leading-relaxed text-foreground/90">
          {block.text}
        </p>
      ) : (
        <p key={index} className="mt-5 text-pretty leading-relaxed text-foreground/85">
          {block.text}
        </p>
      )
    case 'heading':
      return (
        <h2 key={index} className="mt-12 font-serif text-2xl leading-tight sm:text-[1.85rem]">
          {block.text}
        </h2>
      )
    case 'quote':
      return (
        <blockquote
          key={index}
          className="my-10 border-y border-foreground/12 bg-surface/40 px-6 py-7 font-serif text-xl italic leading-snug text-foreground/95 sm:text-2xl"
        >
          “{block.text}”
        </blockquote>
      )
    case 'question':
      return (
        <aside
          key={index}
          className="my-10 border-y border-foreground/12 bg-surface/40 px-6 py-7"
        >
          <p className="eyebrow text-highlight">{block.label}</p>
          <p className="mt-4 font-serif text-balance text-2xl leading-snug sm:text-[1.75rem]">
            {block.text}
          </p>
        </aside>
      )
    case 'list':
      return (
        <ul key={index} className="my-7 grid gap-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-foreground/85">
              <span aria-hidden="true" className="text-highlight/80">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
  }
}

export default async function FieldNotePage({ params }: PageProps) {
  const { slug } = await params
  const note = getPublishedNote(slug)
  if (!note || !note.content) notFound()

  const related = fieldNotes.entries.filter(
    (entry) => entry.slug !== note.slug && isPublished(entry),
  )

  return (
    <>
      <Navbar />
      <main id="top" className="overflow-x-clip">
        <article className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
          <Link
            href="/#field-notes"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-highlight"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Field Notes
          </Link>

          <Reveal className="mt-10 max-w-3xl">
            <p className="eyebrow text-highlight">
              {note.category} — Sample article {note.index}
            </p>
            <h1 className="mt-5 font-serif text-balance text-[clamp(2.4rem,5.2vw,4rem)] leading-[1.05] tracking-[-0.015em]">
              {note.title}
            </h1>
            <p className="mt-5 max-w-2xl font-serif text-xl italic leading-snug text-highlight sm:text-2xl">
              {note.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <span>{note.date}</span>
              <span aria-hidden="true">·</span>
              <span>{getReadingTime(note)}</span>
              <span aria-hidden="true">·</span>
              <span className="text-highlight/80">Exploratory note</span>
            </div>
          </Reveal>

          <Reveal delay={100} className="mt-10">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] border border-foreground/12 bg-surface sm:aspect-[16/9] lg:aspect-[16/7]">
                <NoteVisual variant={note.visual} />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-6 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                <span>{note.visualCaption}</span>
                <span className="hidden whitespace-nowrap text-highlight sm:inline">
                  Field Notes — {note.index}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-14 max-w-2xl">
            {note.content.map(renderBlock)}

            <div className="mt-14 border-t border-foreground/12 pt-6">
              <p className="text-sm italic leading-relaxed text-muted-foreground">
                An exploratory note — written to think things through, not to report finished
                research or published findings.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.2em]">
                <span className="text-highlight">{note.category}</span>
                <Link
                  href="/#field-notes"
                  className="group inline-flex items-center gap-2 text-muted-foreground transition-colors duration-300 hover:text-highlight"
                >
                  <ArrowLeft
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                  />
                  Back to Field Notes
                </Link>
              </div>
            </div>
          </div>

          <aside aria-labelledby="related-heading" className="mt-20 border-t border-foreground/10 pt-10">
            <div className="flex items-center gap-4">
              <h2 id="related-heading" className="eyebrow whitespace-nowrap text-muted-foreground">
                Related articles
              </h2>
              <span aria-hidden="true" className="h-px flex-1 bg-foreground/10" />
            </div>

            <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-3">
              {related.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/field-notes/${entry.slug}`}
                    className="group flex h-full flex-col border-t border-foreground/12 pt-5"
                  >
                    <p className="flex items-baseline gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      <span className="font-serif text-sm italic tracking-normal text-highlight">
                        {entry.index}
                      </span>
                      {entry.category}
                    </p>
                    <h3 className="mt-3 font-serif text-xl leading-snug transition-colors duration-300 group-hover:text-highlight">
                      {entry.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {entry.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[11px] uppercase tracking-[0.2em] text-highlight">
                      {fieldNotes.readLabel} · {getReadingTime(entry)}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </article>
      </main>
      <Footer homeHref="/#top" />
    </>
  )
}
