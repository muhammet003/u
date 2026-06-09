"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = React.useState(0);
  const [open, setOpen] = React.useState(false);

  function next() {
    setActive((current) => (current + 1) % images.length);
  }
  function prev() {
    setActive((current) => (current - 1 + images.length) % images.length);
  }

  return (
    <div>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-color">
        <Image
          src={images[active]}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="cursor-zoom-in object-cover"
          onClick={() => setOpen(true)}
        />
        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="absolute inset-y-0 start-0 flex items-center px-3 text-white/80 transition-colors hover:text-gold"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/50 backdrop-blur-sm">
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
              </span>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="absolute inset-y-0 end-0 flex items-center px-3 text-white/80 transition-colors hover:text-gold"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/50 backdrop-blur-sm">
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </span>
            </button>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {images.map((src, index) => (
            <button
              key={src + index}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-xl border-2 transition-colors",
                active === index ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <Image src={src} alt={`${alt} ${index + 1}`} fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      {open ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:text-gold"
            onClick={() => setOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[active]} alt={alt} fill sizes="100vw" className="object-contain" />
          </div>
          {images.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous"
                className="absolute inset-y-0 start-4 flex items-center text-white/80 hover:text-gold"
              >
                <ChevronLeft className="h-9 w-9 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next"
                className="absolute inset-y-0 end-4 flex items-center text-white/80 hover:text-gold"
              >
                <ChevronRight className="h-9 w-9 rtl:rotate-180" />
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
