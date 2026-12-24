import type { ReactNode } from 'react'

type SectionLabelProps = {
  index: string
  children: ReactNode
}

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-serif text-sm italic text-highlight" aria-hidden="true">
        {index}
      </span>
      <span className="eyebrow whitespace-nowrap text-muted-foreground">{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-foreground/10" />
    </div>
  )
}
