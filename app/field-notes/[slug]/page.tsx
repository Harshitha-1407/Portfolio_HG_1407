import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { fieldNotes } from '@/lib/content'

type PageProps = {
  params: Promise<{ slug: string }>
}

function getPublishedNote(slug: string) {
  return fieldNotes.entries.find(
    (entry) => entry.slug === slug && entry.content && entry.content.length > 0,
  )
}

export function generateStaticParams() {
  return fieldNotes.entries
    .filter((entry) => entry.content && entry.content.length > 0)
    .map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const note = getPublishedNote(slug)
  if (!note) return { title: 'Field Notes — Harshitha Golla' }

  return {
    title: `${note.title} — Field Notes — Harshitha Golla`,
    description: note.excerpt,
  }
}

export default async function FieldNotePage({ params }: PageProps) {
  const { slug } = await params
  const note = getPublishedNote(slug)
  if (!note || !note.content) notFound()

  return (
    <>
      <Navbar />
      <main id="top" className="overflow-x-clip">
        <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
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

          <p className="eyebrow mt-10 text-highlight">{note.category}</p>
          <h1 className="mt-5 font-serif text-balance text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] tracking-[-0.015em]">
            {note.title}
          </h1>
          <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {note.date} · {note.readingTime}
          </p>
          <p className="mt-8 max-w-2xl text-pretty text-lg italic leading-relaxed text-muted-foreground">
            {note.excerpt}
          </p>

          <div className="mt-10 flex flex-col gap-6 border-t border-foreground/10 pt-10 text-pretty text-lg leading-relaxed text-foreground/90">
            {note.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>
      </main>
      <Footer homeHref="/#top" />
    </>
  )
}
