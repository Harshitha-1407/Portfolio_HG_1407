import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProjectVisual } from '@/components/project-visual'
import { CaseStudyBlock } from '@/components/case-study-section'
import { Reveal } from '@/components/reveal'
import { getNextProject, getProject, projects } from '@/lib/projects'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: 'Case study — Harshitha Golla' }

  return {
    title: `${project.title} — Case study — Harshitha Golla`,
    description: project.summary,
    openGraph: {
      title: project.fullTitle,
      description: project.summary,
      type: 'article',
    },
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const nextProject = getNextProject(slug)

  return (
    <>
      <Navbar />
      <main id="top" className="overflow-x-clip">
        <article className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-highlight"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Selected work
          </Link>

          <Reveal className="mt-10">
            <p className="eyebrow text-highlight">Case study — Project {project.number}</p>
            <h1 className="mt-5 max-w-4xl font-serif text-balance text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.04] tracking-[-0.015em]">
              {project.fullTitle}
            </h1>
            {project.tagline && (
              <p className="mt-4 font-serif text-2xl italic text-highlight">{project.tagline}</p>
            )}
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/90">
              {project.summary}
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] border border-foreground/12 bg-surface sm:aspect-[16/9] lg:aspect-[16/7]">
              <ProjectVisual variant={project.visual} />
              <span className="absolute left-4 top-4 rounded-[2px] border border-foreground/20 bg-background/60 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-foreground/80 backdrop-blur-sm">
                {project.visualLabel}
              </span>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4">
              <div className="flex flex-col gap-8 lg:sticky lg:top-28">
                <dl className="border-t border-foreground/12">
                  <div className="border-b border-foreground/12 py-4">
                    <dt className="eyebrow text-highlight">Categories</dt>
                    <dd className="mt-2.5 flex flex-wrap gap-2">
                      {project.categories.map((category) => (
                        <span
                          key={category}
                          className="rounded-[2px] border border-foreground/12 px-2 py-0.5 text-[11px] uppercase tracking-[0.1em] text-muted-foreground"
                        >
                          {category}
                        </span>
                      ))}
                    </dd>
                  </div>

                  <div className="border-b border-foreground/12 py-4">
                    <dt className="eyebrow text-highlight">Repository</dt>
                    <dd className="mt-2 break-words font-serif text-lg leading-snug">
                      {project.repository.name}
                    </dd>
                    <dd className="mt-1 text-sm text-muted-foreground">
                      Language — {project.repository.language}
                    </dd>
                    {project.repository.url ? (
                      <a
                        href={project.repository.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 border-b border-highlight/40 pb-0.5 text-sm text-highlight transition-colors duration-300 hover:border-highlight"
                      >
                        View repository
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground/70">
                        Repository link — to be added
                      </p>
                    )}
                  </div>

                  <div className="border-b border-foreground/12 py-4">
                    <dt className="eyebrow text-highlight">Status</dt>
                    <dd className="mt-2 font-serif text-lg italic text-muted-foreground">
                      {project.status}
                    </dd>
                  </div>
                </dl>

                <nav
                  aria-label="Case study contents"
                  className="hidden border-t border-foreground/12 pt-5 lg:block"
                >
                  <p className="eyebrow text-muted-foreground">Contents</p>
                  <ol className="mt-4 flex flex-col gap-1.5">
                    {project.caseStudy.map((section, sectionIndex) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex items-baseline gap-3 py-1 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                        >
                          <span className="font-serif text-xs italic text-highlight/80">
                            {String(sectionIndex + 1).padStart(2, '0')}
                          </span>
                          {section.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <div className="flex flex-col gap-12 lg:col-span-8">
              {project.caseStudy.map((section, sectionIndex) => (
                <Reveal key={section.id}>
                  <CaseStudyBlock
                    index={String(sectionIndex + 1).padStart(2, '0')}
                    section={section}
                  />
                </Reveal>
              ))}
            </div>
          </div>

          <nav
            aria-label="Project navigation"
            className="mt-20 flex flex-col gap-8 border-t border-foreground/10 pt-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-highlight"
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              />
              Back to selected work
            </Link>

            {nextProject && (
              <Link href={`/projects/${nextProject.slug}`} className="group flex flex-col gap-1 sm:items-end">
                <span className="eyebrow text-muted-foreground">Next project</span>
                <span className="inline-flex items-center gap-2 font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-highlight">
                  {nextProject.title}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            )}
          </nav>
        </article>
      </main>
      <Footer homeHref="/#top" />
    </>
  )
}
