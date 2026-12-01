"use client";

import { useState } from "react";
import Image from "next/image";
import type { RoomPhoto } from "@/types/room";

interface PhotoGalleryProps {
  photos: RoomPhoto[];
}

const photoTilePositions = [
  "md:col-start-3 md:row-start-1",
  "md:col-start-4 md:row-start-1 md:rounded-tr-2xl",
  "md:col-start-3 md:row-start-2",
  "md:col-start-4 md:row-start-2 md:rounded-br-2xl",
];

const PhotoGallery = ({ photos }: PhotoGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const photoCount = photos.length;
  const currentPhoto = photos[currentIndex];
  const supportingPhotos = Array.from(
    { length: Math.min(4, Math.max(0, photoCount - 1)) },
    (_, index) => photos[(currentIndex + index + 1) % photoCount],
  );

  const showPrevious = () => {
    if (photoCount < 2) return;
    setCurrentIndex((index) => (index - 1 + photoCount) % photoCount);
  };

  const showNext = () => {
    if (photoCount < 2) return;
    setCurrentIndex((index) => (index + 1) % photoCount);
  };

  return (
    <section aria-label="Galería de fotografías" className="mb-6 md:mb-8">
      <div className="relative grid aspect-[4/3] grid-cols-1 grid-rows-1 overflow-hidden rounded-2xl bg-zinc-100 md:aspect-[2/1] md:grid-cols-4 md:grid-rows-2 md:gap-2">
        <div className="relative col-span-1 row-span-1 min-h-0 overflow-hidden md:col-span-2 md:row-span-2 md:rounded-l-2xl">
          {currentPhoto ? (
            <Image
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label="No hay fotografías disponibles"
              className="flex h-full items-center justify-center px-6 text-sm text-zinc-500"
            >
              No hay fotografías disponibles
            </div>
          )}

          {photoCount > 0 && (
            <>
              <button
                type="button"
                aria-label="Fotografía anterior"
                onClick={showPrevious}
                disabled={photoCount < 2}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-800 shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Fotografía siguiente"
                onClick={showNext}
                disabled={photoCount < 2}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-800 shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}

          <span
            aria-live="polite"
            aria-atomic="true"
            className="absolute bottom-4 right-4 rounded-md bg-zinc-900/75 px-3 py-1.5 text-xs font-medium text-white"
          >
            {photoCount === 0 ? "0 / 0" : `${currentIndex + 1} / ${photoCount}`}
          </span>
        </div>

        {supportingPhotos.map((photo, index) => (
          <div
            key={`${photo.src}-${index}`}
            className={`relative hidden min-h-0 overflow-hidden md:block ${photoTilePositions[index]}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PhotoGallery;