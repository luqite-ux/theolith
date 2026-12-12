import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  intro?: string
  id?: string
  className?: string
  titleClassName?: string
  introClassName?: string
  titleStyle?: CSSProperties
  introStyle?: CSSProperties
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  className,
  titleClassName,
  introClassName,
  titleStyle,
  introStyle,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-ink">{eyebrow}</p>
      <h2
        id={id}
        style={titleStyle}
        className={cn('mt-3 text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl', titleClassName)}
      >
        {title}
      </h2>
      {intro && (
        <p style={introStyle} className={cn('mt-4 text-pretty leading-relaxed text-muted-foreground', introClassName)}>
          {intro}
        </p>
      )}
    </div>
  )
}
