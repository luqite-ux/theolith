import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow: string
  title: string
  intro?: string
  id?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, intro, id, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-ink">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  )
}
