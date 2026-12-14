'use client';

import React, { useState, useMemo } from 'react';
import { SPECIALS_DATA, SpecialItem, SpecialMediaItem } from '../data/specialsData';
import {
  Clock,
  ArrowUpRight,
  MessageCircle,
  Phone,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

const CATEGORIES = ['All', 'Limited Items', 'Special Dishes', 'Events', 'Offers'] as const;

export default function SpecialsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeMediaIdx, setActiveMediaIdx] = useState<number>(0);
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(true);
  const [lightboxImage, setLightboxImage] = useState<SpecialMediaItem | null>(null);

  const activeItems = useMemo(() => {
    return SPECIALS_DATA.filter((item) => item.isActive);
  }, []);

  const featuredItem = useMemo(() => {
    return activeItems.find((item) => item.featured) || (activeItems.length > 0 ? activeItems[0] : null);
  }, [activeItems]);

  const nonFeaturedItems = useMemo(() => {
    if (!featuredItem) return activeItems;
    return activeItems.filter((item) => item.id !== featuredItem.id);
  }, [activeItems, featuredItem]);

  const filteredItems = useMemo(() => {
    return activeItems.filter((item) => {
      return selectedCategory === 'All' || item.category === selectedCategory;
    });
  }, [activeItems, selectedCategory]);

  const spotlightGallery: SpecialMediaItem[] = useMemo(() => {
    if (!featuredItem) return [];
    if (featuredItem.gallery && featuredItem.gallery.length > 0) {
      return featuredItem.gallery;
    }
    return [{ type: 'image', src: featuredItem.image, alt: featuredItem.title }];
  }, [featuredItem]);

  const currentMedia = spotlightGallery[activeMediaIdx] || spotlightGallery[0];

  const getWhatsAppUrl = (item: SpecialItem) => {
    const rawDigits = (item.preOrderPhone || '+917736030777').replace(/[^0-9]/g, '');
    const text = item.whatsappMessage || `Hi District 7, I would like to inquire about "${item.title}".`;
    return `https://wa.me/${rawDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full">
      {/* Subtle Minimalist Editorial Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-b border-stone-200 pb-4">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative pb-1 text-[11px] sm:text-xs uppercase tracking-[0.22em] transition-colors ${
                  active
                    ? 'text-neutral-950 font-semibold'
                    : 'text-stone-400 hover:text-neutral-800 font-normal'
                }`}
              >
                {category}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-[17px] h-[1.5px] bg-neutral-900" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagship Editorial Magazine Spread (Shown on All & Limited Items) */}
      {featuredItem && (selectedCategory === 'All' || selectedCategory === featuredItem.category) && (
        <>
          <section
            aria-label={featuredItem.title}
            className="w-full bg-[#FAF9F6] border-b border-stone-200/80 py-14 sm:py-20 lg:py-24 mt-8"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                {/* Left 6 Columns: Pure Uncluttered Editorial Frame */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="relative aspect-[4/5] w-full max-w-xl mx-auto overflow-hidden rounded-xl bg-stone-200 border border-stone-200/90 shadow-sm group">
                    {currentMedia?.type === 'video' ? (
                      <>
                        <video
                          key={currentMedia.src}
                          src={currentMedia.src}
                          autoPlay
                          loop
                          muted={isVideoMuted}
                          playsInline
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setIsVideoMuted(!isVideoMuted)}
                          aria-label={isVideoMuted ? 'Unmute video' : 'Mute video'}
                          className="absolute bottom-4 right-4 z-10 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-neutral-900 text-[11px] font-medium border border-stone-200 shadow-sm transition-colors"
                        >
                          {isVideoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                          <span>{isVideoMuted ? 'Sound Off' : 'Sound On'}</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => currentMedia && setLightboxImage(currentMedia)}
                        className="block w-full h-full text-left cursor-zoom-in"
                        aria-label="Inspect full photograph"
                      >
                        <img
                          src={currentMedia?.src || featuredItem.image}
                          alt={currentMedia?.alt || featuredItem.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                        />
                      </button>
                    )}
                  </div>

                  {/* Minimalist Thumbnail Selector Strip Below Image */}
                  {spotlightGallery.length > 1 && (
                    <div className="max-w-xl mx-auto flex items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-2 overflow-x-auto py-1">
                        {spotlightGallery.map((media, idx) => {
                          const isSelected = idx === activeMediaIdx;
                          return (
                            <button
                              key={media.src}
                              type="button"
                              onClick={() => setActiveMediaIdx(idx)}
                              aria-label={media.caption || media.alt}
                              className={`relative w-14 h-14 rounded-lg overflow-hidden shrink-0 transition-all duration-200 border ${
                                isSelected
                                  ? 'border-neutral-900 ring-1 ring-neutral-900 opacity-100'
                                  : 'border-stone-300 opacity-55 hover:opacity-100'
                              }`}
                            >
                              {media.type === 'video' ? (
                                <div className="w-full h-full bg-neutral-900 flex items-center justify-center relative">
                                  <video
                                    src={media.src}
                                    muted
                                    playsInline
                                    preload="metadata"
                                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                                  />
                                  <Play className="relative z-10 w-3.5 h-3.5 fill-white text-white" />
                                </div>
                              ) : (
                                <img src={media.src} alt={media.alt} className="w-full h-full object-cover" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {currentMedia?.caption && (
                        <span className="hidden sm:block text-[11px] uppercase tracking-[0.18em] text-stone-500 font-light shrink-0">
                          {currentMedia.caption}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Right 6 Columns: Airy Editorial Story & Immediate Pre-Order Actions */}
                <div className="lg:col-span-6 space-y-7 max-w-xl mx-auto lg:mx-0">
                  <div className="space-y-3">
                    <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-stone-400 block">
                      Festive Edition • {featuredItem.venue}
                    </span>
                    <h2 className="font-playfair text-3xl sm:text-5xl text-neutral-900 font-normal tracking-tight leading-[1.12]">
                      {featuredItem.title}
                    </h2>
                    {featuredItem.subtitle && (
                      <p className="font-playfair text-lg sm:text-xl text-stone-500 italic font-normal">
                        {featuredItem.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="w-12 h-px bg-stone-300" />

                  <p className="text-stone-600 text-base sm:text-[17px] leading-relaxed font-light">
                    {featuredItem.description}
                  </p>

                  {/* Clean 2-Column Editorial Details */}
                  {featuredItem.tastingSpecs && featuredItem.tastingSpecs.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-4 border-t border-b border-stone-200/90 py-5">
                      {featuredItem.tastingSpecs.map((spec) => (
                        <div key={spec.label} className="space-y-1">
                          <span className="text-[10px] uppercase tracking-[0.22em] text-stone-400 font-semibold block">
                            {spec.label}
                          </span>
                          <span className="text-xs sm:text-sm text-neutral-800 font-light leading-snug block">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Immediate CTAs */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <a
                      href={getWhatsAppUrl(featuredItem)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2.5 bg-neutral-950 hover:bg-neutral-800 text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-all duration-300 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      <span>Pre-Order on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
                    </a>

                    {featuredItem.preOrderPhone && (
                      <a
                        href={`tel:${featuredItem.preOrderPhone}`}
                        className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-stone-50 text-neutral-900 border border-stone-300 px-6 py-3.5 rounded-full text-xs tracking-wider font-medium transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-stone-500" />
                        <span>{featuredItem.preOrderDisplayPhone || featuredItem.preOrderPhone}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Lookbook — Clean Light Editorial Framing (Captions Below Photos) */}
          <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-stone-400 block">
                Limited Keepsake Batch
              </span>
              <h3 className="font-playfair text-3xl sm:text-4xl text-neutral-900 font-normal">
                Crafted for Christmas Tables
              </h3>
              <div className="w-10 h-px bg-stone-300 mx-auto mt-3" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {spotlightGallery.map((media) => (
                <div key={media.src} className="group space-y-3">
                  {media.type === 'video' ? (
                    <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-neutral-900 border border-stone-200/80 shadow-xs">
                      <video
                        src={media.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxImage(media)}
                      className="block w-full relative aspect-[4/5] rounded-xl overflow-hidden bg-stone-100 border border-stone-200/80 shadow-xs hover:shadow-md transition-shadow duration-300 cursor-zoom-in"
                    >
                      <img
                        src={media.src}
                        alt={media.alt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                    </button>
                  )}
                  {media.caption && (
                    <div className="flex items-center justify-between px-0.5">
                      <span className="font-playfair text-base text-neutral-800 font-normal">
                        {media.caption}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-light">
                        District 7
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Non-Featured Items / Other Categories Directory */}
      {(selectedCategory === 'All' ? nonFeaturedItems.length > 0 : selectedCategory !== featuredItem?.category) && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {filteredItems.length === 0 ? (
            <div className="py-16 px-6 text-center border border-stone-200 rounded-2xl bg-[#FAF9F6] max-w-2xl mx-auto space-y-4">
              <span className="text-[10px] uppercase tracking-[0.28em] text-stone-400 font-medium block">
                {selectedCategory}
              </span>
              <h3 className="font-playfair text-2xl sm:text-3xl text-neutral-900 font-normal">
                New {selectedCategory} Dropping Soon
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 font-light max-w-md mx-auto leading-relaxed">
                Our culinary team is preparing upcoming seasonal releases in this category. View our featured Festive Exotic Plum Cake or connect with us on WhatsApp.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="inline-flex items-center px-6 py-2.5 rounded-full bg-neutral-950 text-white text-xs uppercase tracking-[0.15em] font-medium hover:bg-neutral-800 transition-colors"
                >
                  View All Releases
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(selectedCategory === 'All' ? nonFeaturedItems : filteredItems).map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col bg-white border border-stone-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium block">
                        {item.venue} • {item.category}
                      </span>
                      <h4 className="font-playfair text-xl font-normal text-neutral-900">{item.title}</h4>
                      <p className="text-xs text-stone-600 leading-relaxed font-light line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center space-x-1.5 text-stone-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{item.availability}</span>
                      </span>
                      <a
                        href={getWhatsAppUrl(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 font-medium text-neutral-900 hover:text-stone-600"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Quiet Luxury Private Gifting & Events Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-4">
        <div className="rounded-2xl bg-[#FAF9F6] border border-stone-200/90 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-2.5 max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-medium block">
              Corporate Gifting &amp; Private Celebrations
            </span>
            <h3 className="font-playfair text-2xl sm:text-3xl text-neutral-900 font-normal">
              Pre-Booking Bulk Festive Tins or Hosting an Event?
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
              Reach our Kadavanthra &amp; Vyttila team directly for bulk Exotic Plum Cake gifting orders, custom Dulce hampers, and private evening reservations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="https://wa.me/917736030777?text=Hi%20District%207%2C%20I%20would%20like%20to%20inquire%20about%20Exotic%20Plum%20Cake%20bulk%20gifting%20or%20private%20events."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-xs uppercase tracking-[0.12em] font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="tel:+917736030777"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-white hover:bg-stone-100 text-neutral-900 text-xs tracking-wider font-medium border border-stone-300 transition-colors"
            >
              <span>+91 77360 30777</span>
            </a>
          </div>
        </div>
      </section>

      {/* Clean Lightbox Preview Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            {lightboxImage.caption && (
              <p className="font-playfair text-base sm:text-lg text-neutral-200 font-normal">
                {lightboxImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
