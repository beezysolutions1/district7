'use client';

import React, { useState, useEffect, useRef } from 'react';
import { SPECIALS_DATA, SpecialItem, SpecialPhoto } from '../data/specialsData';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

function AnimatedSpecialSpread({
  item,
  onInspectPhoto,
}: {
  item: SpecialItem;
  onInspectPhoto: (photo: SpecialPhoto) => void;
}) {
  const basePhotos = item.photos;
  const slides = [...basePhotos, basePhotos[0]];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [disableTransition, setDisableTransition] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || basePhotos.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, basePhotos.length]);

  const handleTransitionEnd = () => {
    if (currentIndex === basePhotos.length) {
      setDisableTransition(true);
      setCurrentIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setDisableTransition(false);
        });
      });
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex === 0) {
      setDisableTransition(true);
      setCurrentIndex(basePhotos.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setDisableTransition(false);
          setCurrentIndex(basePhotos.length - 1);
        });
      });
    } else {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => prev + 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) {
      setCurrentIndex((prev) => prev + 1);
    } else if (distance < -40) {
      if (currentIndex === 0) {
        setDisableTransition(true);
        setCurrentIndex(basePhotos.length);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setDisableTransition(false);
            setCurrentIndex(basePhotos.length - 1);
          });
        });
      } else {
        setCurrentIndex((prev) => prev - 1);
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const displayIndex = currentIndex % basePhotos.length;

  return (
    <section className="w-full bg-[#FAF9F6] border-y border-stone-200/80 py-16 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left 6 Cols: Smooth Auto-Animated Image Frame */}
          <div className="lg:col-span-6">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onClick={() => onInspectPhoto(basePhotos[displayIndex])}
              className="relative aspect-[4/5] max-w-lg mx-auto rounded-2xl overflow-hidden border border-stone-200/90 shadow-lg shadow-neutral-900/[0.06] bg-neutral-950 group select-none touch-pan-y cursor-zoom-in"
              role="region"
              aria-label={`${item.title} image showcase`}
            >
              {/* Sliding Track */}
              <div
                className={`flex w-full h-full ${
                  disableTransition
                    ? 'transition-none'
                    : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                }`}
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                onTransitionEnd={handleTransitionEnd}
              >
                {slides.map((photo, idx) => (
                  <div key={`${photo.url}-${idx}`} className="min-w-full w-full h-full relative shrink-0 overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                      loading={idx < 2 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}
              </div>

              {/* Subtle bottom vignette for progress bar legibility only */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent z-10" />

              {/* Hover Arrows */}
              {basePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/75 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/75 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Thin Luxury Progress Bars */}
              {basePhotos.length > 1 && (
                <div
                  className="absolute bottom-4 left-5 right-5 z-20 flex items-center space-x-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {basePhotos.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setDisableTransition(false);
                        setCurrentIndex(idx);
                      }}
                      aria-label={`View photo ${idx + 1}`}
                      className="h-[3px] flex-1 rounded-full overflow-hidden bg-white/30 hover:bg-white/50 transition-colors"
                    >
                      <div
                        className={`h-full bg-white transition-all duration-500 ${
                          idx === displayIndex ? 'w-full' : 'w-0'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right 6 Cols: Pure Editorial Writeup */}
          <div className="lg:col-span-6 space-y-6 max-w-xl mx-auto lg:mx-0">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-stone-400 block">
                {item.eyebrow}
              </span>
              <h2 className="font-playfair text-3xl sm:text-5xl text-neutral-900 font-normal tracking-tight leading-[1.12]">
                {item.title}
              </h2>
              <p className="font-playfair text-lg sm:text-xl text-stone-500 italic font-normal">
                {item.subtitle}
              </p>
            </div>

            <div className="w-12 h-px bg-stone-300" />

            <div className="space-y-4 text-stone-600 text-base sm:text-lg leading-relaxed font-light">
              {item.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {(item.contactPhone || item.location) && (
              <div className="pt-4 border-t border-stone-200/80 space-y-1.5 text-sm text-stone-500 font-light">
                {item.contactPhone && (
                  <p>
                    <a
                      href={`tel:+91${item.contactPhone.replace(/[^0-9]/g, '')}`}
                      className="text-neutral-900 hover:text-stone-600 transition-colors font-normal tracking-wide"
                    >
                      {item.contactPhone}
                    </a>
                  </p>
                )}
                {item.location && <p>{item.location}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SpecialsShowcase() {
  const [lightboxPhoto, setLightboxPhoto] = useState<SpecialPhoto | null>(null);
  const activeItems = SPECIALS_DATA.filter((item) => item.isActive);
  const allPhotos = activeItems.flatMap((item) => item.photos);
  const glidingPhotos = [...allPhotos, ...allPhotos];

  return (
    <div className="w-full">
      {/* Main Animated Image + Writeup Spread(s) */}
      {activeItems.map((item) => (
        <AnimatedSpecialSpread
          key={item.id}
          item={item}
          onInspectPhoto={(photo) => setLightboxPhoto(photo)}
        />
      ))}

      {/* Continuous Animated Photo Ribbon — Pure Photography Only */}
      {allPhotos.length > 0 && (
        <section className="py-16 sm:py-24 max-w-full overflow-hidden bg-white">
          <div className="relative w-full overflow-hidden py-2 select-none">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-28 z-10 bg-gradient-to-r from-white via-white/80 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-28 z-10 bg-gradient-to-l from-white via-white/80 to-transparent" />

            <div className="animate-infiniteReel flex items-center space-x-5 sm:space-x-7 px-4">
              {glidingPhotos.map((photo, idx) => (
                <div
                  key={`${photo.url}-${idx}`}
                  onClick={() => setLightboxPhoto(photo)}
                  className="group relative h-[280px] sm:h-[380px] md:h-[430px] shrink-0 rounded-2xl overflow-hidden bg-[#FAF9F6] border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 cursor-zoom-in p-2"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="h-full w-auto max-w-none object-contain rounded-xl select-none"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clean Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxPhoto.url}
            alt={lightboxPhoto.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[84vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
