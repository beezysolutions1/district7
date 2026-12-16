'use client';

import React, { useState, useEffect, useRef } from 'react';
import { SPECIALS_DATA, SpecialItem, SpecialMedia } from '../data/specialsData';
import { ChevronLeft, ChevronRight, X, Instagram, ArrowUpRight } from 'lucide-react';

function SpecialSection({
  item,
  reverse = false,
  onInspectPhoto,
}: {
  item: SpecialItem;
  reverse?: boolean;
  onInspectPhoto: (media: SpecialMedia) => void;
}) {
  const baseMedia = item.media;
  const slides = [...baseMedia, baseMedia[0]];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [disableTransition, setDisableTransition] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const displayIndex = currentIndex % baseMedia.length;
  const activeSlide = baseMedia[displayIndex];

  useEffect(() => {
    if (isPaused || baseMedia.length <= 1) return;
    const delay = activeSlide?.type === 'video' ? 5500 : 3200;
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [isPaused, baseMedia.length, currentIndex, activeSlide?.type]);

  const handleTransitionEnd = () => {
    if (currentIndex === baseMedia.length) {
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
      setCurrentIndex(baseMedia.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setDisableTransition(false);
          setCurrentIndex(baseMedia.length - 1);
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
        setCurrentIndex(baseMedia.length);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setDisableTransition(false);
            setCurrentIndex(baseMedia.length - 1);
          });
        });
      } else {
        setCurrentIndex((prev) => prev - 1);
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const isWhiteSection = reverse;

  return (
    <section
      className={`w-full pt-16 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 overflow-hidden ${
        isWhiteSection ? 'bg-white' : 'bg-[#FAF9F6] border-y border-stone-200/80'
      }`}
    >
      {/* Top 2-Column Editorial Spread */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Animated Media Frame */}
          <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
            {baseMedia.length === 1 ? (
              <div
                onClick={() => {
                  if (activeSlide.type === 'image') {
                    onInspectPhoto(activeSlide);
                  }
                }}
                className="w-fit mx-auto rounded-2xl overflow-hidden bg-white p-2 border border-stone-200/90 shadow-lg shadow-neutral-900/[0.06] group cursor-zoom-in"
              >
                <img
                  src={activeSlide.url}
                  alt={activeSlide.alt}
                  className="h-[420px] sm:h-[520px] w-auto max-w-full object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
              </div>
            ) : (
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onClick={() => {
                  if (activeSlide.type === 'image') {
                    onInspectPhoto(activeSlide);
                  }
                }}
                className={`relative mx-auto rounded-2xl overflow-hidden border border-stone-200/90 shadow-lg shadow-neutral-900/[0.06] bg-neutral-950 group select-none touch-pan-y ${
                  item.frameAspect === '9/16'
                    ? 'aspect-[9/16] max-w-[330px] sm:max-w-[360px]'
                    : 'aspect-[2/3] max-w-[340px] sm:max-w-[380px]'
                } ${activeSlide.type === 'image' ? 'cursor-zoom-in' : ''}`}
                role="region"
                aria-label={`${item.title} visual showcase`}
              >
              <div
                className={`flex w-full h-full ${
                  disableTransition
                    ? 'transition-none'
                    : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                }`}
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                onTransitionEnd={handleTransitionEnd}
              >
                {slides.map((slide, idx) => (
                  <div
                    key={`${slide.url}-${idx}`}
                    className="min-w-full w-full h-full relative shrink-0 overflow-hidden"
                  >
                    {slide.type === 'video' ? (
                      <video
                        src={slide.url}
                        poster={slide.poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={slide.url}
                        alt={slide.alt}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                        loading={idx < 2 ? 'eager' : 'lazy'}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent z-10" />

              {activeSlide.type === 'video' && activeSlide.instagramUrl && (
                <a
                  href={activeSlide.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-4 right-4 z-20 inline-flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-widest text-white bg-black/45 hover:bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 transition-all duration-300"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>View Reel</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}

              {baseMedia.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/75 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/75 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {baseMedia.length > 1 && (
                <div
                  className="absolute bottom-4 left-5 right-5 z-20 flex items-center space-x-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {baseMedia.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setDisableTransition(false);
                        setCurrentIndex(idx);
                      }}
                      aria-label={`View slide ${idx + 1}`}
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
            )}
          </div>

          {/* Pure Editorial Writeup */}
          <div
            className={`lg:col-span-6 space-y-6 max-w-xl mx-auto lg:mx-0 ${
              reverse ? 'lg:order-1' : ''
            }`}
          >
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
          </div>
        </div>
      </div>

      {/* Dedicated Non-Repeating Showcase Row Directly Below This Section */}
      {item.ribbonMedia.length > 0 && (
        <div
          className={`mt-14 sm:mt-20 mx-auto px-4 sm:px-6 lg:px-8 ${
            item.frameAspect === '9/16' ? 'max-w-5xl' : 'max-w-7xl'
          }`}
        >
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              item.ribbonMedia.length === 3 || item.ribbonMedia.length === 6
                ? 'lg:grid-cols-3'
                : 'lg:grid-cols-4'
            } gap-5 sm:gap-6`}
          >
            {item.ribbonMedia.map((media) =>
              media.type === 'video' ? (
                <a
                  key={media.url}
                  href={media.instagramUrl || 'https://www.instagram.com/district7kochi'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative rounded-2xl overflow-hidden bg-neutral-950 border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 ${
                    item.frameAspect === '9/16' ? 'aspect-[9/16]' : 'aspect-[4/5]'
                  }`}
                >
                  <video
                    src={media.url}
                    poster={media.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 transition-opacity">
                    <Instagram className="w-3.5 h-3.5" />
                  </div>
                </a>
              ) : (
                <div
                  key={media.url}
                  onClick={() => onInspectPhoto(media)}
                  className={`group relative rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 cursor-zoom-in p-2 ${
                    item.frameAspect === '9/16' ? 'aspect-[9/16]' : 'aspect-[4/5]'
                  }`}
                >
                  <img
                    src={media.url}
                    alt={media.alt}
                    className="w-full h-full object-cover rounded-xl group-hover:scale-[1.03] transition-transform duration-700 ease-out select-none"
                    loading="lazy"
                  />
                </div>
              )
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default function SpecialsShowcase() {
  const [lightboxPhoto, setLightboxPhoto] = useState<SpecialMedia | null>(null);
  const activeItems = SPECIALS_DATA.filter((item) => item.isActive);

  return (
    <div className="w-full">
      {activeItems.map((item, idx) => (
        <SpecialSection
          key={item.id}
          item={item}
          reverse={idx % 2 === 1}
          onInspectPhoto={(media) => setLightboxPhoto(media)}
        />
      ))}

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
