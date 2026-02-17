"use client"

import { useState } from "react"
import { OrnamentDivider } from "./art-nouveau-ornament"

const galleryImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Luxury%20paper%20clip.jpg-YndycVIDF1C3V961lOclJjenCH8Je5.png",
    alt: "Le Bon Tronc luxury paper clip in elegant vintage packaging on a castle table",
    caption: "The Heritage Edition",
  },
  {
    src: "/images/product-detail.jpg",
    alt: "Close-up of Le Bon Tronc silver paper clip with Art Nouveau engravings",
    caption: "Artisan Detail",
  },
  {
    src: "/images/product-collection.jpg",
    alt: "Le Bon Tronc paper clip collection arranged on burgundy velvet",
    caption: "The Full Collection",
  },
  {
    src: "/images/product-lifestyle.jpg",
    alt: "Le Bon Tronc paper clips in a vintage European study with leather books",
    caption: "In the Study",
  },
]

export function GallerySection() {
  const [activeImage, setActiveImage] = useState(0)

  return (
    <section id="gallery" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col items-center gap-6 text-center">
          <p className="font-body text-xs uppercase tracking-[0.5em] text-muted-foreground">
            Product Showcase
          </p>
          <h2 className="text-balance font-serif text-3xl leading-tight text-foreground md:text-5xl">
            A Closer Regard
          </h2>
          <OrnamentDivider />
        </div>

        <div className="flex flex-col gap-8">
          {/* Main image */}
          <div className="overflow-hidden border border-primary/15">
            <div className="relative aspect-[16/10] w-full bg-card">
              <img
                src={galleryImages[activeImage].src}
                alt={galleryImages[activeImage].alt}
                className="h-full w-full object-cover transition-all duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-foreground/40 px-6 py-4 backdrop-blur-sm">
                <p className="font-body text-sm uppercase tracking-[0.3em] text-primary-foreground/90">
                  {galleryImages[activeImage].caption}
                </p>
              </div>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div className="grid grid-cols-4 gap-3 md:gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(index)}
                className={`group relative overflow-hidden border transition-all duration-300 ${
                  activeImage === index
                    ? "border-primary/50 shadow-md shadow-primary/10"
                    : "border-primary/10 hover:border-primary/30"
                }`}
                aria-label={`View ${image.caption}`}
              >
                <div className="aspect-[4/3] w-full">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={`h-full w-full object-cover transition-all duration-300 ${
                      activeImage === index ? "scale-105" : "group-hover:scale-105"
                    }`}
                  />
                  {activeImage !== index && (
                    <div className="absolute inset-0 bg-foreground/20 transition-opacity duration-300 group-hover:opacity-0" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
