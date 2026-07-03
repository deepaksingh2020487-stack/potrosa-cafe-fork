import { ImageWithFallback } from "@/components/ImageWithFallback";
import { Section } from "@/components/Section";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { X, ZoomIn } from "lucide-react";
import { useState } from "react";

const galleryImages = [
  {
    id: 1,
    src: "/assets/generated/gallery-cafe-interior.dim_800x1000.jpg",
    alt: "Cafe Interior",
    category: "Interior",
  },
  {
    id: 2,
    src: "/assets/generated/gallery-masala-chai-kulhad.dim_800x1000.jpg",
    alt: "Masala Chai served in kulhad",
    category: "Food",
  },
  {
    id: 3,
    src: "/assets/generated/gallery-kulhad-specials.dim_800x1000.jpg",
    alt: "Kulhad Specials spread",
    category: "Food",
  },
  {
    id: 4,
    src: "/assets/generated/gallery-cafe-atmosphere.dim_800x1000.jpg",
    alt: "Cafe Atmosphere",
    category: "Interior",
  },
  {
    id: 5,
    src: "/assets/generated/gallery-sandwich-platter.dim_800x1000.jpg",
    alt: "Sandwich Platter",
    category: "Food",
  },
  {
    id: 6,
    src: "/assets/generated/gallery-cold-beverages.dim_800x1000.jpg",
    alt: "Cold Beverages assortment",
    category: "Food",
  },
];

function RevealSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className || ""}`}
    >
      {children}
    </div>
  );
}

export function GalleryPage() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center bg-primary/10">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h1 className="mb-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Gallery
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A glimpse into the POTROSA experience.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <Section>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryImages.map((image, i) => (
            <RevealSection key={image.id}>
              <button
                type="button"
                className="group relative mb-4 w-full cursor-pointer overflow-hidden rounded-xl text-left"
                onClick={() => setLightboxImage(image.src)}
                data-ocid={`gallery.item.${i + 1}`}
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-smooth group-hover:bg-black/40">
                  <ZoomIn className="h-8 w-8 text-white opacity-0 transition-smooth group-hover:opacity-100" />
                </div>
                <div className="absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-xs text-white opacity-0 transition-smooth group-hover:opacity-100">
                  {image.category}
                </div>
              </button>
            </RevealSection>
          ))}
        </div>
      </Section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxImage(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setLightboxImage(null);
            }
          }}
          role="presentation"
          data-ocid="gallery.lightbox"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            data-ocid="gallery.lightbox_close"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Gallery preview"
            className="max-h-[90vh] max-w-full rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
}
