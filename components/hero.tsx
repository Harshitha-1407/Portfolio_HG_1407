import Image from 'next/image'
import { ArrowDownRight } from 'lucide-react'
import { hero, profile } from '@/lib/content'
import { Magnetic } from '@/components/magnetic'
import { Reveal } from '@/components/reveal'

export function Hero() {
  const { headline, intro, support, actions, annotations, caption, placeholderLabel } = hero

  return (
    <section className="relative pb-20 pt-32 sm:pt-40 lg:pb-28 lg:pt-44">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-highlight"
                />
                <p className="eyebrow leading-[1.75] text-highlight">
                  <span className="block">{profile.name}</span>
                  <span className="block text-muted-foreground">
                    {profile.role} — {profile.institution}
                  </span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-7 font-serif text-balance text-[clamp(2.85rem,6.4vw,5.25rem)] leading-[1.02] tracking-[-0.02em]">
                {headline.lead}
                <span className="mt-2 block italic text-highlight">{headline.emphasis}</span>
              </h1>
            </Reveal>

            <Reveal delay={170}>
              <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-foreground/90">
                {intro}
              </p>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                {support}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                {actions.map((action) =>
                  action.kind === 'primary' ? (
                    <Magnetic key={action.href} className="inline-flex">
                      <a
                        href={action.href}
                        className="group inline-flex items-center gap-2.5 rounded-full bg-highlight px-6 py-3 text-sm font-medium text-background transition-colors duration-300 hover:bg-foreground"
                      >
                        {action.label}
                        <ArrowDownRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        />
                      </a>
                    </Magnetic>
                  ) : (
                    <a
                      key={action.href}
                      href={action.href}
                      className="group inline-flex items-center gap-3 rounded-full border border-foreground/20 px-6 py-3 text-sm text-foreground transition-colors duration-300 hover:border-highlight/70 hover:text-highlight"
                    >
                      {action.label}
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-current transition-[width] duration-300 group-hover:w-6"
                      />
                    </a>
                  ),
                )}
              </div>
              <p className="mt-10 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                {profile.location}
                <span className="mx-2 text-highlight/80">·</span>
                {profile.coordinates}
              </p>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:col-span-5">
            <figure className="relative mx-auto w-full max-w-[330px] pt-12 sm:max-w-[380px] lg:max-w-[400px]">
              {/* Abstract connection lines — purely technical marginalia */}
              <svg
                aria-hidden="true"
                viewBox="0 0 460 560"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[130%] w-[170%] max-w-none -translate-x-1/2 -translate-y-1/2 text-foreground/15 sm:block"
              >
                <path d="M95 150 H 10" stroke="currentColor" />
                <path d="M102 268 C 70 280, 44 300, 20 344" stroke="currentColor" />
                <path d="M98 430 C 74 436, 52 452, 34 484" stroke="currentColor" />
                <path d="M365 128 C 392 110, 414 96, 446 82" stroke="currentColor" />
                <path d="M362 320 C 392 336, 416 356, 442 398" stroke="currentColor" />
                <path
                  d="M20 84 C 110 20, 300 8, 440 40"
                  stroke="currentColor"
                  strokeDasharray="2 6"
                />
                <g fill="currentColor" className="text-highlight/80">
                  <circle cx="10" cy="150" r="2.5" />
                  <circle cx="20" cy="344" r="2" />
                  <circle cx="34" cy="484" r="2.5" />
                  <circle cx="446" cy="82" r="2.5" />
                  <circle cx="442" cy="398" r="2" />
                  <circle cx="20" cy="84" r="2" />
                  <circle cx="440" cy="40" r="2" />
                </g>
              </svg>

              <p
                aria-hidden="true"
                className="absolute right-0 top-0 max-w-[60%] -rotate-6 text-right font-serif text-xl italic leading-tight text-highlight sm:text-2xl"
              >
                {annotations.top}
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 64 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute right-[7.5rem] top-5 hidden h-9 w-14 text-highlight/70 sm:block"
              >
                <path d="M60 4 C 44 8, 30 16, 8 30" />
                <path d="M18 29 L 8 30 L 12 20" />
              </svg>

              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -left-3 -top-3 h-full w-full rounded-b-[3px] rounded-t-[999px] border border-accent"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-b-[3px] rounded-t-[999px] border border-foreground/15 bg-surface">
                  {profile.portrait.image ? (
                    <Image
                      src={profile.portrait.image}
                      alt={profile.portrait.alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 380px, 300px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="portrait-glow flex h-full flex-col items-center justify-center gap-5 px-8 text-center">
                      <span
                        aria-hidden="true"
                        className="font-serif text-6xl italic leading-none text-highlight/85"
                      >
                        {profile.monogram}.
                      </span>
                      <span className="eyebrow text-muted-foreground">{placeholderLabel}</span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-b-[2px] rounded-t-[999px] border border-foreground/10"
                  />
                </div>
                <span aria-hidden="true" className="corner-mark -left-6 -top-6" />
                <span aria-hidden="true" className="corner-mark -right-6 -top-6" />
                <span aria-hidden="true" className="corner-mark -bottom-6 -left-6" />
                <span aria-hidden="true" className="corner-mark -bottom-6 -right-6" />
              </div>

              <p
                aria-hidden="true"
                className="relative mt-7 inline-block -rotate-2 font-serif text-lg italic text-highlight"
              >
                {annotations.bottom}
              </p>

              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-foreground/10 pt-3 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                <span>{caption.fig}</span>
                <span className="text-highlight">{caption.place}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
