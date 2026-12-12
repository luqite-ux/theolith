import Image from 'next/image'
import type { GalleryPhoto } from '@/lib/site-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

interface FacilityGalleryGridProps {
  id: string
  eyebrow: string
  title: string
  intro: string
  photos: GalleryPhoto[]
  columns?: 2 | 3 | 4
}

export function FacilityGalleryGrid({
  id,
  eyebrow,
  title,
  intro,
  photos,
  columns = 3,
}: FacilityGalleryGridProps) {
  const gridCols =
    columns === 4
      ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4'
      : columns === 2
        ? 'grid gap-5 md:grid-cols-2'
        : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <section aria-labelledby={id} className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <ul className={`mt-10 ${gridCols}`}>
          {photos.map((photo, idx) => (
            <li key={photo.id} className="h-full">
              <Reveal delay={(idx % columns) * 60} className="h-full">
                <figure className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading="lazy"
                      sizes={columns === 4 ? '(min-width:1024px) 290px, 90vw' : '(min-width:1024px) 380px, 90vw'}
                      data-seo-id={`gallery-${photo.id}`}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="flex flex-1 items-center justify-between gap-2 border-t border-border px-4 py-3 text-xs">
                    <span className="font-semibold text-foreground">{photo.caption}</span>
                    <span className="shrink-0 rounded border border-border bg-muted px-2 py-0.5 font-mono text-[10px] uppercase text-accent-ink">
                      {photo.tag}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
