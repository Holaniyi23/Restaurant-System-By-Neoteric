import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SiteImage } from "@/components/customer/SiteImage";
import { GALLERY_IMAGES } from "@/data/siteImages";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((current) => current === null ? 0 : (current + 1) % GALLERY_IMAGES.length);
      if (event.key === "ArrowLeft") setActiveIndex((current) => current === null ? 0 : (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex]);

  const activeImage = activeIndex === null ? null : GALLERY_IMAGES[activeIndex];
  const safeIndex = activeIndex ?? 0;

  return (
    <section id="gallery" className="bg-warm-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">06 · Gallery</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight tracking-tight text-[#1a1814] sm:text-5xl">
              A look inside the room, the fire, and the plate.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#4a4438]">
            Select any image to view it larger. Use the arrow keys to move through the gallery.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {GALLERY_IMAGES.map((image, index) => {
            const isLarge = index === 0;
            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative block overflow-hidden bg-deep-green/10 rounded-lg border border-deep-green/20 ${isLarge ? "col-span-2 row-span-2" : ""}`}
                aria-label={`View larger: ${image.alt}`}
              >
                <SiteImage
                  src={image.src}
                  alt={image.alt}
                  className={isLarge ? "aspect-[4/3] sm:aspect-auto sm:h-full" : "aspect-square"}
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 rounded-lg bg-lime/0 transition-colors duration-500 group-hover:bg-lime/20" />
                <span className="absolute bottom-3 left-3 rounded-md bg-deep-green/80 px-2 py-0.5 translate-y-1 text-[10px] font-medium uppercase tracking-[0.16em] text-warm-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  View
                </span>
              </button>
            );
          })}
        </div>

        {activeImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#07230e]/95 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery image ${safeIndex + 1} of ${GALLERY_IMAGES.length}`}
            onClick={() => setActiveIndex(null)}
          >
            <div className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center gap-4" onClick={(event) => event.stopPropagation()}>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="absolute right-0 top-0 grid h-11 w-11 place-items-center rounded-full border border-warm-cream/20 text-warm-cream transition-colors hover:bg-warm-cream/20"
                aria-label="Close gallery image"
              >
                <X className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((current) => current === null ? 0 : (current + 1) % GALLERY_IMAGES.length)}
                className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-warm-cream/20 text-warm-cream transition-colors hover:bg-warm-cream/20"
                aria-label="Next gallery image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((current) => current === null ? 0 : (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)}
                className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-warm-cream/20 text-warm-cream transition-colors hover:bg-warm-cream/20"
                aria-label="Previous gallery image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="min-h-0 w-full flex-1">
                <SiteImage
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="h-full w-full"
                  imgClassName="object-contain"
                  eager
                />
              </div>
              <div className="flex w-full max-w-2xl items-center justify-between gap-4 text-sm text-[#d8cdba]">
                <span>{activeImage.alt}</span>
                <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-[#a99e8c]">
                  {safeIndex + 1} / {GALLERY_IMAGES.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
