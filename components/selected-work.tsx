import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { selectedWork } from '@/lib/content'
import { projects } from '@/lib/projects'
import { cn } from '@/lib/utils'
import { ProjectVisual } from '@/components/project-visual'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const plateAspect = ['aspect-[16/11]', 'aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]', 'aspect-[16/10]']

export function SelectedWork() {
  const { headline } = selectedWork

  return (
    <section id="projects" className="relative border-t border-foreground/10 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="03">{selectedWork.label}</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <h2 className="font-serif text-balance text-4xl leading-[1.08] sm:text-5xl">
              {headline.lead} <span className="italic text-highlight">{headline.emphasis}</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {selectedWork.note}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-20 lg:mt-20 lg:gap-28">
          {projects.map((project, index) => {
            const flipped = index % 2 === 1

            return (
              <Reveal key={project.slug}>
                <article className="group grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
                  <div
                    className={cn(
                      'relative lg:col-span-7',
                      flipped && 'lg:order-2 lg:col-span-6 lg:col-start-7',
                    )}
                  >
                    <div
                      className={cn(
                        'relative overflow-hidden rounded-[3px] border border-foreground/12 bg-surface',
                        plateAspect[index % plateAspect.length],
                      )}
                    >
                      <div className="absolute inset-0 transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.02]">
                        <ProjectVisual variant={project.visual} />
                      </div>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-background/15"
                      />
                      <span className="absolute left-4 top-4 rounded-[2px] border border-foreground/20 bg-background/60 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-foreground/80 backdrop-blur-sm">
                        {project.visualLabel}
                      </span>
                    </div>
                  </div>

                  <div className={cn('lg:col-span-5', flipped && 'lg:order-1 lg:col-span-6')}>
                    <p className="eyebrow text-highlight">
                      {selectedWork.entryLabel} {project.number}
                    </p>
                    <h3 className="mt-3 font-serif text-balance text-3xl leading-tight sm:text-4xl">
                      {project.title}
                    </h3>
                    {project.tagline && (
                      <p className="mt-2 font-serif text-lg italic text-highlight/90">
                        {project.tagline}
                      </p>
                    )}
                    <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <p className="mt-5 max-w-md text-[11px] uppercase leading-relaxed tracking-[0.18em] text-muted-foreground/90">
                      {project.categoryLine}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Verified technologies">
                      {project.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-[2px] border border-foreground/12 px-2 py-0.5 text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-highlight/80" />
                      {project.status}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/link inline-flex items-center gap-1.5 border-b border-highlight/40 pb-1 text-sm text-highlight transition-colors duration-300 hover:border-highlight"
                      >
                        {selectedWork.linkLabel}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                        <span className="sr-only"> — {project.title}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
