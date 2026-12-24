import type { NoteVisualVariant } from '@/lib/field-notes'

type NoteVisualProps = { variant: NoteVisualVariant }

export function NoteVisual({ variant }: NoteVisualProps) {
  if (variant === 'collaborator') return <CollaboratorVisual />
  if (variant === 'friction') return <FrictionVisual />
  if (variant === 'building') return <BuildingVisual />
  return <IntersectionsVisual />
}

function CollaboratorVisual() {
  return (
    <div aria-hidden="true" className="@container absolute inset-0">
      <div className="warm-glow-top absolute inset-0" />
      <span className="absolute right-[6%] top-[9%] text-[9px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
        A loop, not a pipeline
      </span>

      <div className="absolute inset-x-[6%] bottom-[7%] top-[15%] flex items-center">
        <div className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 @sm:gap-6">
          <div className="flex flex-col items-center gap-2">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-highlight/70 bg-highlight/10 text-[9px] font-medium uppercase tracking-[0.16em] text-foreground @sm:h-20 @sm:w-20 @sm:text-[10px] @2xl:h-24 @2xl:w-24">
              Human
            </span>
            <span className="whitespace-nowrap text-[8px] uppercase tracking-[0.14em] text-muted-foreground @sm:text-[9px]">
              Judgement · intent
            </span>
          </div>

          <div className="relative h-full max-h-[170px] min-h-[88px] w-full">
            <svg
              viewBox="0 0 100 60"
              preserveAspectRatio="none"
              fill="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M2 16 C 30 2, 70 2, 98 16"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                className="text-highlight/70"
              />
              <path
                d="M98 44 C 70 58, 30 58, 2 44"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                className="text-foreground/25"
              />
            </svg>
            <span className="absolute left-1/2 top-[1%] -translate-x-1/2 text-[8px] font-medium uppercase tracking-[0.2em] text-highlight @sm:text-[9px]">
              suggests
            </span>
            <span className="absolute bottom-[1%] left-1/2 -translate-x-1/2 text-[8px] font-medium uppercase tracking-[0.2em] text-muted-foreground @sm:text-[9px]">
              decides
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-foreground/25 bg-background/50 text-[9px] font-medium uppercase tracking-[0.16em] text-foreground @sm:h-20 @sm:w-20 @sm:text-[10px] @2xl:h-24 @2xl:w-24">
              AI
            </span>
            <span className="whitespace-nowrap text-[8px] uppercase tracking-[0.14em] text-muted-foreground @sm:text-[9px]">
              Possibilities
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function FrictionVisual() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <span className="absolute left-[8%] top-[14%] text-[9px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
        The routine path
      </span>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M8 62 H 53"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          className="text-foreground/25"
        />
        <path
          d="M65 62 H 92"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          className="text-foreground/25"
        />
        <path
          d="M53 62 C 54.5 34, 63.5 34, 65 62"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
          vectorEffect="non-scaling-stroke"
          className="text-highlight/80"
        />
      </svg>

      {[14, 26, 38, 48, 72, 84].map((x) => (
        <span
          key={x}
          className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/35"
          style={{ left: `${x}%`, top: '62%' }}
        />
      ))}

      <span className="absolute left-[59%] top-[62%] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-highlight/80 @sm:h-10 @sm:w-10" />
      <span className="absolute left-[59%] top-[62%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight" />

      <span className="absolute left-[59%] top-[22%] -translate-x-1/2 whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.2em] text-highlight">
        The workaround
      </span>
      <span className="absolute left-[59%] top-[72%] -translate-x-1/2 whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        Friction
      </span>

      <span className="absolute bottom-[10%] left-[8%] max-w-[70%] text-[9px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground/80">
        People rarely report the detour — they just take it
      </span>
    </div>
  )
}

function BuildingVisual() {
  return (
    <div aria-hidden="true" className="@container absolute inset-0">
      <div className="warm-glow-top absolute inset-0 opacity-70" />
      <div className="absolute inset-0 flex items-center justify-center p-[6%]">
        <div className="grid w-full max-w-[840px] grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-1.5 @sm:gap-3">
          <div className="flex min-h-[118px] flex-col border border-foreground/15 bg-background/45 p-2.5 @sm:p-3.5 @lg:min-h-[190px]">
            <span className="text-[8px] font-medium uppercase tracking-[0.18em] text-highlight @sm:text-[9px]">
              01 — Idea
            </span>
            <div className="flex flex-1 items-center justify-center py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-highlight/70 @sm:h-12 @sm:w-12">
                <span className="block h-2 w-2 rounded-full bg-highlight" />
              </span>
            </div>
            <span className="text-[8px] uppercase tracking-[0.14em] text-muted-foreground @sm:text-[9px]">
              A sentence
            </span>
          </div>

          <span className="flex items-center text-xs text-highlight/60 @sm:text-sm">→</span>

          <div className="flex min-h-[118px] flex-col border border-foreground/15 bg-background/45 p-2.5 @sm:p-3.5 @lg:min-h-[190px]">
            <span className="text-[8px] font-medium uppercase tracking-[0.18em] text-highlight @sm:text-[9px]">
              02 — Sketch
            </span>
            <div className="flex flex-1 flex-col justify-center gap-1.5 py-3">
              <span className="block h-2 w-1/2 border border-dashed border-foreground/25" />
              <span className="grid grid-cols-3 gap-1.5">
                <span className="col-span-2 block h-9 border border-dashed border-foreground/25 bg-surface/60 @lg:h-14" />
                <span className="flex flex-col gap-1.5">
                  <span className="block h-3.5 border border-dashed border-foreground/25 @lg:h-6" />
                  <span className="block h-3.5 border border-dashed border-foreground/25 @lg:h-6" />
                </span>
              </span>
              <span className="block h-2 w-1/3 border border-dashed border-foreground/20" />
            </div>
            <span className="text-[8px] uppercase tracking-[0.14em] text-muted-foreground @sm:text-[9px]">
              Boxes on paper
            </span>
          </div>

          <span className="flex items-center text-xs text-highlight/60 @sm:text-sm">→</span>

          <div className="flex min-h-[118px] flex-col border border-foreground/15 bg-background/55 p-2.5 @sm:p-3.5 @lg:min-h-[190px]">
            <span className="text-[8px] font-medium uppercase tracking-[0.18em] text-highlight @sm:text-[9px]">
              03 — Application
            </span>
            <span className="my-3 flex flex-1 flex-col overflow-hidden rounded-[2px] border border-foreground/20 bg-surface">
              <span className="flex items-center gap-1 border-b border-foreground/15 bg-background/50 px-2 py-1.5">
                <span className="block h-1.5 w-1.5 rounded-full bg-foreground/30" />
                <span className="block h-1.5 w-1.5 rounded-full bg-foreground/20" />
                <span className="block h-1.5 w-1.5 rounded-full bg-highlight/70" />
              </span>
              <span className="flex flex-1 flex-col gap-1.5 p-2">
                <span className="block h-2 w-2/3 rounded-[1px] bg-foreground/25" />
                <span className="block h-9 w-full rounded-[1px] border border-foreground/15 bg-background/50 @lg:h-16" />
                <span className="block h-2.5 w-2/5 rounded-[1px] bg-highlight/70" />
              </span>
            </span>
            <span className="text-[8px] uppercase tracking-[0.14em] text-muted-foreground @sm:text-[9px]">
              A hundred decisions
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function IntersectionsVisual() {
  return (
    <div aria-hidden="true" className="absolute inset-0 [container-type:size]">
      <div className="warm-glow-top absolute inset-0 opacity-80" />
      <div className="absolute inset-0 flex items-center justify-center p-[5%]">
        <div className="relative aspect-[16/10] w-[min(100%,128cqh)]">
          <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" fill="none">
            <circle
              cx="214"
              cy="128"
              r="50"
              fill="currentColor"
              fillOpacity="0.05"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className="text-foreground"
            />
            <circle
              cx="130"
              cy="128"
              r="50"
              fill="currentColor"
              fillOpacity="0.06"
              stroke="currentColor"
              strokeOpacity="0.6"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className="text-muted-foreground"
            />
            <circle
              cx="202"
              cy="78"
              r="50"
              fill="currentColor"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeOpacity="0.75"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className="text-accent"
            />
            <circle
              cx="118"
              cy="78"
              r="50"
              fill="currentColor"
              fillOpacity="0.07"
              stroke="currentColor"
              strokeOpacity="0.7"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className="text-highlight"
            />
          </svg>

          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.16em] text-foreground/80 @sm:text-[9px]"
            style={{ left: '36.9%', top: '39%' }}
          >
            Technology
          </span>
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.16em] text-foreground/80 @sm:text-[9px]"
            style={{ left: '63.1%', top: '39%' }}
          >
            People
          </span>
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.16em] text-foreground/80 @sm:text-[9px]"
            style={{ left: '40.6%', top: '64%' }}
          >
            Data
          </span>
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.16em] text-foreground/80 @sm:text-[9px]"
            style={{ left: '66.9%', top: '64%' }}
          >
            Business
          </span>

          <span className="absolute left-[51.9%] top-[51.5%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight ring-4 ring-highlight/20" />
        </div>
      </div>
    </div>
  )
}
