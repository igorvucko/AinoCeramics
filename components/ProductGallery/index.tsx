"use client"

import { useState } from "react"

interface ProductGalleryProps {
  images: { node: { url: string; altText?: string | null } }[]
  title: string
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(false)

  if (!images || images.length === 0) return null

  const current = images[selected]?.node

  return (
    <>
      <div className="space-y-3">
        <button
          type="button"
          className="relative aspect-[4/5] w-full cursor-zoom-in bg-[#F3EFE8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge ${title}`}
        >
          <img
            src={current.url}
            alt={current.altText || title}
            className="h-full w-full object-contain p-8 md:p-12"
          />
        </button>

        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {images.slice(0, 4).map((img, i) => (
              <button
                key={img.node.url}
                type="button"
                onClick={() => setSelected(i)}
                aria-label={`View image ${i + 1} of ${title}`}
                aria-current={selected === i}
                className={`aspect-square bg-[#F3EFE8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${selected === i ? "ring-1 ring-ink" : ""}`}
              >
                <img
                  src={img.node.url}
                  alt={img.node.altText || `${title}, view ${i + 1}`}
                  className="h-full w-full object-contain p-2"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 md:p-12"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-4xl leading-none text-white/70 transition hover:text-white"
            onClick={() => setOpen(false)}
            aria-label="Close image"
          >
            ×
          </button>
          <img
            src={current.url}
            alt={current.altText || title}
            className="max-h-full max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
