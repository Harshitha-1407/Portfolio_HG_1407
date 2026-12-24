import type { Project } from '@/lib/projects'
import { cn } from '@/lib/utils'

type ProjectVisualProps = { variant: Project['visual'] }

export function ProjectVisual({ variant }: ProjectVisualProps) {
  if (variant === 'talechemy') return <TalechemyVisual />
  if (variant === 'lost-found') return <LostFoundVisual />
  return <VanderVisual />
}

function TalechemyVisual() {
  return (
    <div aria-hidden="true" className="@container absolute inset-0">
      <div className="warm-glow-top absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 top-11 flex items-center justify-center p-[6%]">
        <div className="grid h-full w-full -rotate-1 grid-cols-12 grid-rows-12 gap-1.5 @sm:gap-2.5">
          <div className="relative col-span-7 row-span-5 overflow-hidden border border-foreground/15 bg-background/45 p-3">
            <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-highlight">
              Panel 01 — Idea
            </span>
            <div className="mt-3 space-y-1.5">
              <span className="block h-[3px] w-4/5 rounded-full bg-foreground/25" />
              <span className="block h-[3px] w-3/5 rounded-full bg-foreground/15" />
              <span className="block h-[3px] w-2/3 rounded-full bg-foreground/10" />
            </div>
            <span className="absolute -bottom-3 right-2 font-serif text-5xl italic text-highlight/25">
              01
            </span>
          </div>

          <div className="relative col-span-5 row-span-5 overflow-hidden border border-foreground/15 bg-accent/40">
            <div className="halftone absolute inset-0 opacity-40" />
            <span className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-highlight/50 bg-highlight/20" />
            <span className="absolute bottom-2 left-3 text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/70">
              Illustration
            </span>
          </div>

          <div className="relative col-span-5 row-span-7 overflow-hidden border border-foreground/15 bg-surface p-3">
            <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Characters
            </span>
            <div className="mt-3 flex gap-2">
              <span className="h-10 w-8 rounded-[2px] border border-dashed border-foreground/25 bg-background/40" />
              <span className="h-10 w-8 rounded-[2px] border border-dashed border-foreground/25 bg-background/40" />
            </div>
            <div className="mt-4 space-y-1.5">
              <span className="block h-[3px] w-4/5 rounded-full bg-foreground/15" />
              <span className="block h-[3px] w-1/2 rounded-full bg-foreground/10" />
            </div>
          </div>

          <div className="relative col-span-7 row-span-7 flex flex-col justify-between gap-1.5 overflow-hidden border border-foreground/15 bg-background/60 p-3 @sm:p-4">
            <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-highlight">
              Caption
            </span>
            <p className="text-balance font-serif text-[12px] italic leading-snug text-foreground/90 @sm:text-[15px] @lg:text-base @2xl:text-xl">
              “AI should support creativity, not replace the creator.”
            </p>
            <span className="hidden text-[9px] uppercase tracking-[0.2em] text-muted-foreground @sm:block">
              Human approval built in
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

const lostFoundCategories = [
  'Electronics',
  'Books & Notes',
  'Keys',
  'Wallets',
  'Bags',
  'Accessories',
  'Watches',
  'Others',
]

function LostFoundVisual() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-surface">
      <div className="blueprint-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/20" />

      <div className="absolute inset-x-0 bottom-0 top-11">
        <span className="absolute left-[8%] top-[5%] text-[9px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          Campus portal · Categories
        </span>

        <div className="absolute inset-0 flex items-center justify-center px-[8%] pb-[12%] pt-[15%]">
          <div className="grid w-full grid-cols-2 gap-2">
            {lostFoundCategories.map((category) => (
              <span
                key={category}
                className={cn(
                  'flex items-center gap-1.5 rounded-[2px] border px-2 py-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground',
                  category === 'Keys'
                    ? 'border-highlight/60 bg-highlight/15 text-foreground'
                    : 'border-foreground/15 bg-background/55',
                )}
              >
                <span
                  className={cn(
                    'h-1 w-1 shrink-0 rounded-full',
                    category === 'Keys' ? 'bg-highlight' : 'bg-foreground/30',
                  )}
                />
                {category}
              </span>
            ))}
          </div>
        </div>

        <span className="absolute bottom-[8%] right-[7%] rotate-[5deg] border border-highlight/70 bg-background/85 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.22em] text-highlight shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)]">
          Lost · Found
        </span>
      </div>
    </div>
  )
}

const vanderEdges: { from: [number, number]; to: [number, number]; dashed?: boolean }[] = [
  { from: [18, 54], to: [38, 27] },
  { from: [18, 54], to: [40, 77] },
  { from: [18, 54], to: [10, 24], dashed: true },
  { from: [38, 27], to: [58, 46] },
  { from: [38, 27], to: [82, 22] },
  { from: [58, 46], to: [40, 77] },
  { from: [58, 46], to: [80, 58] },
  { from: [58, 46], to: [82, 22], dashed: true },
  { from: [40, 77], to: [76, 84] },
  { from: [80, 58], to: [76, 84] },
]

const vanderMainNodes: { x: number; y: number }[] = [
  { x: 18, y: 54 },
  { x: 38, y: 27 },
  { x: 58, y: 46 },
  { x: 40, y: 77 },
  { x: 80, y: 58 },
]

const vanderMinorNodes: { x: number; y: number }[] = [
  { x: 82, y: 22 },
  { x: 76, y: 84 },
  { x: 10, y: 24 },
]

const vanderLabels: { text: string; x: number; y: number; above?: boolean }[] = [
  { text: 'Discovery', x: 18, y: 54 },
  { text: 'Quests', x: 38, y: 27, above: true },
  { text: 'Places', x: 58, y: 46, above: true },
  { text: 'Projects', x: 40, y: 77 },
  { text: 'Connections', x: 80, y: 58 },
]

function VanderVisual() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="warm-glow-top absolute inset-0 opacity-80" />

      <div className="@container absolute inset-x-0 bottom-0 top-11 overflow-hidden">
        <span className="absolute left-[58%] top-[46%] aspect-square w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-foreground/10" />
        <span className="absolute left-[58%] top-[46%] aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-foreground/[0.07]" />

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-0 h-full w-full"
        >
          {vanderEdges.map((edge, index) => (
            <line
              key={index}
              x1={edge.from[0]}
              y1={edge.from[1]}
              x2={edge.to[0]}
              y2={edge.to[1]}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray={edge.dashed ? '3 6' : undefined}
              vectorEffect="non-scaling-stroke"
              className={edge.dashed ? 'text-foreground/15' : 'text-foreground/25'}
            />
          ))}
        </svg>

        {vanderMinorNodes.map((node) => (
          <span
            key={`${node.x}-${node.y}`}
            className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight/60"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          />
        ))}

        {vanderMainNodes.map((node) => (
          <span
            key={`${node.x}-${node.y}`}
            className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight ring-4 ring-highlight/10"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          />
        ))}

        {vanderLabels.map((label) => (
          <span
            key={label.text}
            className={cn(
              'absolute -translate-x-1/2 whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.18em] text-foreground/70 @sm:text-[10px]',
              label.above ? '-translate-y-6' : 'translate-y-3',
            )}
            style={{ left: `${label.x}%`, top: `${label.y}%` }}
          >
            {label.text}
          </span>
        ))}
      </div>
    </div>
  )
}
