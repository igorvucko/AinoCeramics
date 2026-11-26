"use client"

import { useState } from "react"

interface ProductGalleryProps {
  images: any[]
  title: string
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  if (!images || images.length === 0) return null

  return (
    <>
      <div className="space-y-4">
        {/* Glavna slika - sada ima cursor-zoom-in i onClick */}
        <div 
          className="aspect-3/4 overflow-hidden bg-beige cursor-zoom-in"
          onClick={() => setSelectedImage(images[0].node.url)}
        >
          <img
            src={images[0].node.url}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        
        {/* Ostale slike */}
        {images.length > 1 && (
          <div className="grid grid-cols-2 gap-4">
            {images.slice(1, 5).map((img: any, i: number) => (
              <div 
                key={i} 
                className="aspect-square overflow-hidden bg-beige cursor-zoom-in"
                onClick={() => setSelectedImage(img.node.url)}
              >
                <img
                  src={img.node.url}
                  alt={`${title} - ${i + 2}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* LIGHTBOX MODAL - prikazuje se samo ako je selectedImage postavljen */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          {/* Gumb za zatvaranje */}
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white text-4xl leading-none transition"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          
          {/* Uvećana slika */}
          <img
            src={selectedImage}
            alt={title}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()} // Sprječava zatvaranje ako klikneš direktno na sliku
          />
        </div>
      )}
    </>
  )
}