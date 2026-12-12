'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { ProductImage } from '@/lib/catalog-data'
import { cn } from '@/lib/utils'

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [selected, setSelected] = useState(0)
  const current = images[selected] ?? images[0]
  if (!current) return null

  return (
    <div className="grid content-start gap-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-background">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(min-width:1024px) 440px, 100vw"
          data-seo-id="product-detail-main"
          className="object-contain p-3"
        />
      </div>
      {images.length > 1 && (
        <ul className="grid grid-cols-4 gap-2" aria-label="Product views">
          {images.map((img, i) => {
            const active = i === selected
            return (
              <li key={`${img.src}-${i}`}>
                <button
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-current={active}
                  aria-label={`View photo ${i + 1}`}
                  className={cn(
                    'relative block aspect-[4/3] w-full overflow-hidden rounded border bg-background transition-colors',
                    active ? 'border-accent ring-1 ring-accent' : 'border-border hover:border-primary/50',
                  )}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    loading="lazy"
                    sizes="120px"
                    data-seo-id={`product-thumb-${i + 1}`}
                    className="object-contain p-1"
                  />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
