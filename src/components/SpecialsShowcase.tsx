'use client';

import React, { useState, useMemo } from 'react';
import { SPECIALS_DATA, SpecialItem, SpecialMediaItem } from '../data/specialsData';
import {
  Clock,
  MapPin,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
  Utensils,
  Phone,
  Play,
  Volume2,
  VolumeX,
  Maximize2,
  X,
} from 'lucide-react';

const VENUES = [
  'All Venues',
  'District 7 Encore & Dulce',
  'Encore Kadavanthra',
  'Restro Cafe Vyttila',
  'Dulce Patisserie',
] as const;

const CATEGORIES = ['All Categories', 'Events', 'Special Dishes', 'Offers', 'Limited Items'] as const;

export default function SpecialsShowcase() {
  const [selectedVenue, setSelectedVenue] = useState<string>('All Venues');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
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
      const matchVenue =
        selectedVenue === 'All Venues' || item.venue === selectedVenue || item.venue === 'All Venues';
      const matchCategory = selectedCategory === 'All Categories' || item.category === selectedCategory;
      return matchVenue && matchCategory;
    });
  }, [activeItems, selectedVenue, selectedCategory]);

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

  const isDefaultFilter = selectedVenue === 'All Venues' && selectedCategory === 'All Categories';

  return (
    <div className="w-full space-y-20">
      {/* Flagship Featured Spotlight */}
      {featuredItem && isDefaultFilter && (
        <section aria-label={featuredItem.title} className="space-y-14">
          <div className="relative overflow-hidden rounded-3xl bg-[#110D0B] border border-amber-900/30 shadow-2xl">
            {/* Subtle warm ambient candlelight glow */}
            <div
              className="pointer-events-none absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full opacity-25 blur-3xl"
              style={{
                background: 'radial-gradient(circle, rgba(217, 169, 95, 0.45) 0%, transparent 70%)',
              }}
            />
            <div
              className="pointer-events-none absolute -bottom-32 -left-24 w-[360px] h-[360px] rounded-full opacity-20 blur-3xl"
              style={{
                background: 'radial-gradient(circle, rgba(168, 44, 44, 0.4) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left 7 Columns: Interactive Media Stage (Photos + Reel) */}
              <div className="lg:col-span-7 flex flex-col bg-black/50 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="relative flex-1 min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] overflow-hidden group">
                  {currentMedia?.type === 'video' ? (
                    <>
                      <video
                        key={currentMedia.src}
                        src={currentMedia.src}
                        autoPlay
                        loop
                        muted={isVideoMuted}
                        playsInline
                        className="w-full h-full object-cover absolute inset-0"
                      />
                      <button
                        type="button"
                        onClick={() => setIsVideoMuted(!isVideoMuted)}
                        aria-label={isVideoMuted ? 'Unmute video' : 'Mute video'}
                        className="absolute bottom-4 right-4 z-20 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/90 text-white text-[11px] border border-white/15 backdrop-blur-md transition-colors"
                      >
                        {isVideoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{isVideoMuted ? 'Sound Off' : 'Sound On'}</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <img
                        src={currentMedia?.src || featuredItem.image}
                        alt={currentMedia?.alt || featuredItem.title}
                        className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={() => currentMedia && setLightboxImage(currentMedia)}
                        aria-label="Enlarge photograph"
                        className="absolute bottom-4 right-4 z-20 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 text-white text-[11px] border border-white/15 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>View Full</span>
                      </button>
                    </>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

                  {/* Floating Editorial Badges */}
                  <div className="absolute top-5 left-5 z-10 flex flex-wrap gap-2">
                    <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-medium tracking-[0.22em] uppercase bg-amber-500/15 text-amber-200 border border-amber-400/30 backdrop-blur-md">
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{featuredItem.badge || 'Limited Edition'}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-light tracking-[0.18em] uppercase bg-black/65 text-neutral-200 border border-white/15 backdrop-blur-md">
                      <MapPin className="w-3 h-3 text-amber-300/80" />
                      <span>{featuredItem.venue}</span>
                    </span>
                  </div>

                  {/* Active caption bottom-left */}
                  {currentMedia?.caption && (
                    <div className="absolute bottom-4 left-5 z-10 pointer-events-none">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-200/90 font-light bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                        {currentMedia.caption}
                      </span>
                    </div>
                  )}
                </div>

                {/* Interactive Thumbnail Selector Strip */}
                {spotlightGallery.length > 1 && (
                  <div className="p-3.5 sm:p-4 bg-[#0B0807] border-t border-white/10 flex items-center gap-2.5 overflow-x-auto">
                    {spotlightGallery.map((media, idx) => {
                      const isSelected = idx === activeMediaIdx;
                      return (
                        <button
                          key={media.src}
                          type="button"
                          onClick={() => setActiveMediaIdx(idx)}
                          aria-label={media.caption || media.alt}
                          className={`relative w-16 h-16 sm:w-20 sm:h-16 rounded-xl overflow-hidden shrink-0 transition-all duration-200 border ${
                            isSelected
                              ? 'border-amber-400 ring-2 ring-amber-400/40 scale-[1.03]'
                              : 'border-white/15 opacity-60 hover:opacity-100'
                          }`}
                        >
                          {media.type === 'video' ? (
                            <div className="w-full h-full bg-neutral-900 flex flex-col items-center justify-center text-amber-300 relative">
                              <video
                                src={media.src}
                                muted
                                playsInline
                                preload="metadata"
                                className="absolute inset-0 w-full h-full object-cover opacity-55"
                              />
                              <div className="relative z-10 w-6 h-6 rounded-full bg-black/75 border border-amber-300/50 flex items-center justify-center">
                                <Play className="w-3 h-3 fill-amber-300 text-amber-300 ml-0.5" />
                              </div>
                            </div>
                          ) : (
                            <img src={media.src} alt={media.alt} className="w-full h-full object-cover" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right 5 Columns: Narrative, Tasting Notes & Pre-Order Concierge */}
              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between text-white space-y-8">
                <div className="space-y-6">
                  <div className="space-y-2.5">
                    <div className="flex items-center space-x-2 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-amber-300/90 font-medium">
                      <span>Festive Reserve</span>
                      <span className="text-amber-500/50">•</span>
                      <span>{featuredItem.category}</span>
                    </div>

                    <h2 className="font-playfair text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.12] tracking-tight text-white">
                      {featuredItem.title}
                    </h2>

                    {featuredItem.subtitle && (
                      <p className="font-playfair text-base sm:text-lg text-amber-200/85 italic font-normal">
                        {featuredItem.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="w-12 h-px bg-amber-500/40" />

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                    {featuredItem.description}
                  </p>

                  {/* Tasting & Craft Notes */}
                  {featuredItem.tastingSpecs && featuredItem.tastingSpecs.length > 0 && (
                    <div className="pt-2 divide-y divide-white/10 border-t border-b border-white/10">
                      {featuredItem.tastingSpecs.map((spec) => (
                        <div key={spec.label} className="py-3 flex flex-col gap-0.5">
                          <span className="text-[10px] uppercase tracking-[0.22em] text-amber-300/75 font-medium">
                            {spec.label}
                          </span>
                          <span className="text-xs sm:text-[13px] text-neutral-200 font-light">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center space-x-2 text-xs text-neutral-400 font-light">
                    <Clock className="w-3.5 h-3.5 text-amber-400/80 shrink-0" />
                    <span>{featuredItem.availability}</span>
                  </div>
                </div>

                {/* Pre-Order Concierge Actions */}
                <div className="pt-2 space-y-3">
                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch gap-3">
                    <a
                      href={getWhatsAppUrl(featuredItem)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-full bg-amber-100 hover:bg-white text-neutral-950 text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-300 shadow-lg shadow-black/30"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-700" />
                      <span>Pre-Order on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    {featuredItem.preOrderPhone && (
                      <a
                        href={`tel:${featuredItem.preOrderPhone}`}
                        className="inline-flex items-center justify-center space-x-2 px-5 py-3.5 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/20 text-xs tracking-wider font-medium transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-amber-300" />
                        <span>{featuredItem.preOrderDisplayPhone || featuredItem.preOrderPhone}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Lookbook Grid of All Exotic Plum Cake Photography */}
          {spotlightGallery.filter((m) => m.type === 'image').length > 1 && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200 pb-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-neutral-400 font-medium block">
                    The Festive Lookbook
                  </span>
                  <h3 className="font-playfair text-2xl sm:text-3xl text-neutral-900 font-normal">
                    Inside the Limited Keepsake Edition
                  </h3>
                </div>
                <p className="text-xs text-neutral-500 font-light max-w-sm">
                  Crafted in small seasonal batches and sealed in collectible red &amp; gold tins for gifting and festive tables.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {spotlightGallery
                  .filter((m) => m.type === 'image')
                  .map((photo) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setLightboxImage(photo)}
                      className="group relative aspect-[4/5] sm:aspect-[4/4] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/90 shadow-xs hover:shadow-xl transition-all duration-500 text-left"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                      <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>

                      {photo.caption && (
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                          <span className="font-playfair text-base sm:text-lg text-white font-normal tracking-wide">
                            {photo.caption}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0" />
                        </div>
                      )}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Filter & Upcoming Specials Directory */}
      <section className="space-y-8 pt-4 border-t border-neutral-200/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-medium block">
              Browse by Category &amp; Venue
            </span>
            <h3 className="font-playfair text-2xl sm:text-3xl text-neutral-900 font-normal">
              Events, Specials, Offers &amp; Limited Drops
            </h3>
          </div>
          <div className="text-xs text-neutral-500 font-light">
            Showing <span className="font-medium text-neutral-900">{filteredItems.length}</span> active release
            {filteredItems.length === 1 ? '' : 's'}
          </div>
        </div>

        {/* Venue + Category Filters */}
        <div className="space-y-4 pb-4 border-b border-neutral-200">
          <div className="flex flex-wrap gap-2">
            {VENUES.map((venue) => (
              <button
                key={venue}
                type="button"
                onClick={() => setSelectedVenue(venue)}
                className={`text-xs px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                  selectedVenue === venue
                    ? 'bg-neutral-900 text-white font-medium shadow-sm'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900'
                }`}
              >
                {venue}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`text-xs px-3.5 py-1.5 rounded-md transition-colors ${
                  selectedCategory === category
                    ? 'border border-neutral-900 text-neutral-900 font-medium bg-neutral-50'
                    : 'text-neutral-500 hover:text-neutral-900 border border-transparent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Results */}
        {isDefaultFilter && nonFeaturedItems.length === 0 ? (
          <div className="py-12 px-6 text-center border border-dashed border-neutral-300 rounded-2xl bg-[#FAF9F6] space-y-3">
            <p className="font-playfair text-xl text-neutral-900 font-normal">
              More Events, Chef Specials &amp; Seasonal Offers Coming Soon
            </p>
            <p className="text-xs sm:text-sm text-neutral-500 font-light max-w-lg mx-auto">
              Stay tuned for upcoming live nights, new tasting dishes, and festive releases across Encore, Restro Cafe, and Dulce.
            </p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-16 px-6 text-center border border-dashed border-neutral-300 rounded-2xl bg-neutral-50/70 space-y-4">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-neutral-100 mx-auto">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <h4 className="font-playfair text-xl text-neutral-900 font-normal">
              Nothing in &ldquo;{selectedCategory}&rdquo; Right Now
            </h4>
            <p className="text-xs sm:text-sm text-neutral-500 font-light max-w-md mx-auto">
              Check back shortly for new updates in this category, or view all active limited-edition releases.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedVenue('All Venues');
                setSelectedCategory('All Categories');
              }}
              className="mt-2 inline-flex items-center px-5 py-2 rounded-full bg-neutral-900 text-white text-xs font-medium hover:bg-neutral-800 transition-colors"
            >
              View All Specials
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(isDefaultFilter ? nonFeaturedItems : filteredItems).map((item) => (
              <article
                key={item.id}
                className="group flex flex-col bg-white border border-neutral-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-neutral-300 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {item.badge && (
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-neutral-900/85 backdrop-blur-md text-amber-300 border border-amber-400/25">
                        {item.badge}
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex items-center space-x-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/10">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      <span>{item.venue}</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-playfair text-xl font-normal text-neutral-900 group-hover:text-amber-800 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-neutral-500 italic">{item.tagline}</p>
                    <p className="text-xs text-neutral-600 leading-relaxed font-light line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-neutral-100 space-y-3">
                    <div className="flex items-center space-x-1.5 text-[11px] text-neutral-500">
                      <Clock className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{item.availability}</span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      {item.airmenusUrl ? (
                        <a
                          href={item.airmenusUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 text-xs font-medium text-neutral-900 hover:text-black transition-colors"
                        >
                          <Utensils className="w-3.5 h-3.5 text-neutral-500" />
                          <span>AirMenus</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                        </a>
                      ) : item.preOrderPhone ? (
                        <a
                          href={`tel:${item.preOrderPhone}`}
                          className="inline-flex items-center space-x-1.5 text-xs font-medium text-neutral-900 hover:text-black transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-neutral-500" />
                          <span>{item.preOrderDisplayPhone || item.preOrderPhone}</span>
                        </a>
                      ) : (
                        <span className="text-xs text-neutral-400 font-light">Limited Release</span>
                      )}

                      <a
                        href={getWhatsAppUrl(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-800 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Pre-Order / Ask</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Private Events & Concierge Section */}
      <section className="rounded-3xl bg-[#111111] text-white p-8 sm:p-12 border border-neutral-800 text-center sm:text-left flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
        <div className="space-y-3 max-w-xl">
          <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-light block">
            Private Gatherings &amp; Corporate Gifting
          </span>
          <h3 className="font-playfair text-2xl sm:text-3xl font-normal leading-snug">
            Planning a Celebration or Bulk Plum Cake Gifting?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
            From festive keepsake cake tins to bespoke multi-course dinners, our team curates memorable culinary experiences across Kadavanthra and Vyttila.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <a
            href="https://wa.me/917736030777?text=Hi%20District%207%2C%20I%20would%20like%20to%20inquire%20about%20a%20private%20event%20or%20festive%20bulk%20gifting."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href="tel:+917736030777"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-medium transition-colors border border-neutral-700"
          >
            <span>Call +91 7736 030 777</span>
          </a>
        </div>
      </section>

      {/* Lightbox Modal for Lookbook Photos */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close image preview"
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
              className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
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
