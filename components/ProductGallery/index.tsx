"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface ProductGalleryProps {
  images: { node: { url: string; altText?: string | null; width?: number | null; height?: number | null } }[]
  title: string
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  if (!images || images.length === 0) return null

  const current = images[selected]?.node
  const width = current.width || 1200
  const height = current.height || 1500

  return (
    <>
      <div className="space-y-3">
        <button
          type="button"
          className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge ${title}`}
        >
          <Image
            src={current.url}
            alt={current.altText || title}
            width={width}
            height={height}
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="h-auto w-full"
            style={{ width: "100%", height: "auto" }}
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
                className={`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${selected === i ? "ring-1 ring-ink" : ""}`}
              >
                <Image
                  src={img.node.url}
                  alt={img.node.altText || `${title}, view ${i + 1}`}
                  width={img.node.width || 400}
                  height={img.node.height || 400}
                  sizes="120px"
                  className="h-auto w-full"
                  style={{ width: "100%", height: "auto" }}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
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
