'use client';

import React, { useState, useMemo } from 'react';
import { SPECIALS_DATA, SpecialItem, SpecialMediaItem } from '../data/specialsData';
import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  Volume2,
  VolumeX,
  X,
  Clock,
  Sparkles,
} from 'lucide-react';

const CATEGORIES = ['All', 'Limited Items', 'Special Dishes', 'Events', 'Offers'] as const;

export default function SpecialsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isReelMuted, setIsReelMuted] = useState<boolean>(true);
  const [lightboxImage, setLightboxImage] = useState<SpecialMediaItem | null>(null);

  const activeItems = useMemo(() => SPECIALS_DATA.filter((item) => item.isActive), []);

  const featuredItem = useMemo(
    () => activeItems.find((item) => item.featured) || activeItems[0] || null,
    [activeItems]
  );

  const nonFeaturedItems = useMemo(() => {
    if (!featuredItem) return activeItems;
    return activeItems.filter((item) => item.id !== featuredItem.id);
  }, [activeItems, featuredItem]);

  const filteredItems = useMemo(
    () => activeItems.filter((item) => selectedCategory === 'All' || item.category === selectedCategory),
    [activeItems, selectedCategory]
  );

  const getWhatsAppUrl = (item: SpecialItem) => {
    const rawDigits = (item.preOrderPhone || '+917736030777').replace(/[^0-9]/g, '');
    const text = item.whatsappMessage || `Hi District 7, I would like to inquire about "${item.title}".`;
    return `https://wa.me/${rawDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full">
      {/* =================================================================== */}
      {/* 1. BESPOKE ATELIER HERO — DEEP OBSIDIAN & CHAMPAGNE GOLD            */}
      {/* =================================================================== */}
      <section className="relative w-full min-h-[88vh] flex items-center overflow-hidden bg-[#0B0908] pt-24 pb-16 sm:py-28">
        {/* Subtle Atmospheric Candlelit Backdrop */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/specials/plum-cake/plum-cake-whole-overhead.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-20 scale-105 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0908] via-[#0B0908]/80 to-[#0B0908]" />
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full opacity-25 blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(201,169,110,0.28) 0%, rgba(120,25,25,0.18) 45%, transparent 75%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Editorial Typography */}
            <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center space-x-3 border-y border-[#C9A96E]/35 py-1.5 px-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#E3CFA6] font-light">
                  District 7 Festive Reserve • Limited Batch
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-playfair text-4xl sm:text-6xl lg:text-[68px] font-normal tracking-tight text-[#FAF6EE] leading-[1.06]">
                  Exotic Plum Cake
                </h1>
                <p className="font-playfair text-xl sm:text-2xl text-[#C9A96E] italic font-normal">
                  Soft, rich, and baked with love.
                </p>
              </div>

              <div className="w-16 h-px bg-[#C9A96E]/50 mx-auto lg:mx-0" />

              <p className="text-sm sm:text-base text-[#D6CFC5] leading-relaxed font-light max-w-xl mx-auto lg:mx-0">
                Made the traditional way — fruits soaked in warm spices and rum-style flavours, slow baked until moist, dark, and steeped in festive aroma. Every slice is packed with juicy dry fruits, nuts, and spices, just the way Christmas should taste.
              </p>

              {/* Key Highlights Inline Strip */}
              <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 pt-2 border-t border-white/10">
                <div className="pt-4 space-y-1">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]/80 block">
                    Weights
                  </span>
                  <span className="font-playfair text-sm sm:text-base text-white block">
                    Half &amp; Full kg
                  </span>
                </div>
                <div className="pt-4 space-y-1 border-l border-white/10 pl-4">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]/80 block">
                    Edition
                  </span>
                  <span className="font-playfair text-sm sm:text-base text-white block">
                    Keepsake Tin
                  </span>
                </div>
                <div className="pt-4 space-y-1 border-l border-white/10 pl-4">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]/80 block">
                    Batch
                  </span>
                  <span className="font-playfair text-sm sm:text-base text-white block">
                    Limited Only
                  </span>
                </div>
              </div>

              {/* Hero CTAs */}
              {featuredItem && (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
                  <a
                    href={getWhatsAppUrl(featuredItem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2.5 bg-[#C9A96E] hover:bg-[#D8BC86] text-[#0B0908] px-8 py-4 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 shadow-lg shadow-black/40"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Pre-Book Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="tel:+917736030777"
                    className="inline-flex items-center justify-center space-x-2.5 border border-[#C9A96E]/40 hover:border-[#C9A96E] text-[#F5F1EA] hover:bg-[#C9A96E]/10 px-7 py-4 rounded-full text-xs uppercase tracking-[0.16em] font-light transition-all duration-300"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C9A96E]" />
                    <span>+91 77360 30777</span>
                  </a>
                </div>
              )}
            </div>

            {/* Right Framed Luxury Portrait Composition */}
            <div className="lg:col-span-6">
              <div className="relative max-w-md sm:max-w-lg mx-auto">
                {/* Outer Thin Gold Architectural Mat */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#C9A96E]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] bg-[#14100E] group">
                  <img
                    src="/specials/plum-cake/plum-cake-candlelight.jpg"
                    alt="District 7 Exotic Plum Cake in candlelight"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
                  <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C9A96E]/20" />
                </div>

                {/* Overlapping Collectible Keepsake Tin Inset Card */}
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      type: 'image',
                      src: '/specials/plum-cake/plum-cake-tin-overhead.jpg',
                      alt: 'District 7 Collectible Red and Gold Exotic Plum Cake Tin',
                      caption: 'Signature Red & Gold Keepsake Tin',
                    })
                  }
                  className="hidden sm:block absolute -bottom-7 -left-8 w-44 aspect-square rounded-xl overflow-hidden border border-[#C9A96E]/50 shadow-2xl bg-[#14100E] hover:scale-105 transition-transform duration-500 cursor-zoom-in"
                >
                  <img
                    src="/specials/plum-cake/plum-cake-tin-overhead.jpg"
                    alt="Signature Red and Gold Collectible Tin"
                    className="w-full h-full object-cover"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. WARM PARCHMENT EDITORIAL STORY & SPECIFICATION SPREAD            */}
      {/* =================================================================== */}
      <section className="w-full bg-[#F7F3EC] text-[#1C1815] py-20 sm:py-28 border-t border-b border-[#E5DDD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left 5 Cols: Auto-Playing Cinema Reel Frame */}
            <div className="lg:col-span-5">
              <div className="relative max-w-[340px] mx-auto">
                <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-[#110D0B] border border-[#D4C5AE] shadow-xl">
                  <video
                    src="/specials/plum-cake/exotic-plum-cake-reel.mp4"
                    autoPlay
                    loop
                    muted={isReelMuted}
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <button
                    type="button"
                    onClick={() => setIsReelMuted(!isReelMuted)}
                    aria-label={isReelMuted ? 'Unmute reel' : 'Mute reel'}
                    className="absolute bottom-4 right-4 z-10 inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-black/65 hover:bg-black/85 text-[#FAF6EE] text-[10px] uppercase tracking-[0.18em] border border-white/20 backdrop-blur-md transition-colors"
                  >
                    {isReelMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isReelMuted ? 'Sound Off' : 'Sound On'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Heritage Craft & Reservation Folio */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#8E734B] font-semibold block">
                  The Festive Atelier • Kadavanthra
                </span>
                <h2 className="font-playfair text-3xl sm:text-5xl text-[#1A1613] font-normal leading-[1.12]">
                  Crafted the Traditional Way
                </h2>
                <div className="w-12 h-px bg-[#C9A96E]" />
              </div>

              <p className="font-playfair text-lg sm:text-xl text-[#3E352E] leading-relaxed italic font-normal">
                &ldquo;Fruits soaked in spices and rum-style flavours, slow baked until moist, dark, and full of festive aroma — every slice packed with juicy dry fruits, nuts, and warm spices.&rdquo;
              </p>

              {/* Framed Parchment Reservation Ledger */}
              <div className="bg-white/80 backdrop-blur-xs border border-[#DFD5C5] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E734B] font-semibold block">
                      Available Sizes
                    </span>
                    <p className="font-playfair text-lg text-[#1A1613]">
                      Half kg (500 g) &amp; Full kg (1 kg)
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E734B] font-semibold block">
                      Availability
                    </span>
                    <p className="font-playfair text-lg text-[#1A1613]">
                      Limited Quantity • Pre-Booking Open
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E734B] font-semibold block">
                      Presentation
                    </span>
                    <p className="text-sm text-[#4A4037] font-light">
                      Signature District 7 Collectible Red &amp; Gold Festive Tin
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E734B] font-semibold block">
                      Collection Hub
                    </span>
                    <p className="text-sm text-[#4A4037] font-light">
                      District 7, Jawahar Nagar, Kadavanthra, Kochi
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#EAE2D6] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <span className="text-xs text-[#6B5E52] font-light">
                    Reserve yours before this festive batch is gone.
                  </span>
                  {featuredItem && (
                    <a
                      href={getWhatsAppUrl(featuredItem)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 bg-[#1A1613] hover:bg-[#2F2823] text-[#FAF6EE] px-7 py-3 rounded-full text-[11px] uppercase tracking-[0.18em] font-medium transition-colors shrink-0"
                    >
                      <span>Reserve via WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A96E]" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. ASYMMETRIC BESPOKE LOOKBOOK — MUSEUM GALLERY ON DEEP OBSIDIAN    */}
      {/* =================================================================== */}
      <section className="w-full bg-[#0E0B0A] py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#C9A96E] font-light block">
              Visual Anthology
            </span>
            <h2 className="font-playfair text-3xl sm:text-5xl text-[#FAF6EE] font-normal">
              Inside the Keepsake Edition
            </h2>
            <div className="w-12 h-px bg-[#C9A96E]/50 mx-auto mt-4" />
          </div>

          {/* Curated Architectural Mosaic */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {/* Large Primary Plate */}
            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  type: 'image',
                  src: '/specials/plum-cake/plum-cake-tin-overhead.jpg',
                  alt: 'District 7 Exotic Plum Cake Collectible Tin',
                  caption: 'Signature Red & Gold Collectible Tin',
                })
              }
              className="md:col-span-7 group relative aspect-[4/4] md:aspect-auto md:min-h-[500px] rounded-2xl overflow-hidden border border-[#C9A96E]/25 bg-[#15110F] cursor-zoom-in text-left"
            >
              <img
                src="/specials/plum-cake/plum-cake-tin-overhead.jpg"
                alt="District 7 Exotic Plum Cake Collectible Tin"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96E] block mb-1">
                    Plate 01 • Packaging
                  </span>
                  <span className="font-playfair text-xl sm:text-2xl text-white">
                    Signature Red &amp; Gold Keepsake Tin
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#C9A96E] opacity-75 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>

            {/* Stacked Right Plates */}
            <div className="md:col-span-5 grid grid-cols-1 gap-6 lg:gap-8">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    type: 'image',
                    src: '/specials/plum-cake/plum-cake-slice-notes.jpg',
                    alt: 'Rich Moist Spiced Fruit Crumb Slice',
                    caption: 'Juicy Dry Fruits, Nuts & Warm Spices',
                  })
                }
                className="group relative aspect-[4/3] md:aspect-auto md:min-h-[234px] rounded-2xl overflow-hidden border border-white/10 bg-[#15110F] cursor-zoom-in text-left"
              >
                <img
                  src="/specials/plum-cake/plum-cake-slice-notes.jpg"
                  alt="Hand-cut slice of Exotic Plum Cake"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#C9A96E] block mb-0.5">
                      Plate 02 • Texture
                    </span>
                    <span className="font-playfair text-lg sm:text-xl text-white">
                      Moist Fruit &amp; Spice Crumb
                    </span>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    type: 'image',
                    src: '/specials/plum-cake/plum-cake-whole-overhead.jpg',
                    alt: 'Slow-baked Exotic Plum Cake Crown',
                    caption: 'Slow-Baked Dark Festive Glaze',
                  })
                }
                className="group relative aspect-[4/3] md:aspect-auto md:min-h-[234px] rounded-2xl overflow-hidden border border-white/10 bg-[#15110F] cursor-zoom-in text-left"
              >
                <img
                  src="/specials/plum-cake/plum-cake-whole-overhead.jpg"
                  alt="Whole Exotic Plum Cake"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#C9A96E] block mb-0.5">
                      Plate 03 • Aroma
                    </span>
                    <span className="font-playfair text-lg sm:text-xl text-white">
                      Rich Glazed Whole Cake
                    </span>
                  </div>
                </div>
              </button>
            </div>

            {/* Bottom 2 Editorial Plates */}
            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  type: 'image',
                  src: '/specials/plum-cake/plum-cake-tins-easel.jpg',
                  alt: 'Exotic Plum Cake Gift Tins and Display',
                  caption: 'Curated for Festive Gifting',
                })
              }
              className="md:col-span-6 group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#15110F] cursor-zoom-in text-left"
            >
              <img
                src="/specials/plum-cake/plum-cake-tins-easel.jpg"
                alt="Exotic Plum Cake Gift Tins and Display"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#C9A96E] block mb-0.5">
                  Plate 04 • Gifting
                </span>
                <span className="font-playfair text-lg sm:text-xl text-white">
                  Festive Keepsake Tins
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  type: 'image',
                  src: '/specials/plum-cake/plum-cake-display.jpg',
                  alt: 'District 7 Exotic Plum Cake Counter Presentation',
                  caption: 'Kadavanthra Patisserie Display',
                })
              }
              className="md:col-span-6 group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#15110F] cursor-zoom-in text-left"
            >
              <img
                src="/specials/plum-cake/plum-cake-display.jpg"
                alt="District 7 Exotic Plum Cake Counter Presentation"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#C9A96E] block mb-0.5">
                  Plate 05 • Display
                </span>
                <span className="font-playfair text-lg sm:text-xl text-white">
                  Seasonal Pre-Order Showcase
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. CURATED SEASONAL CALENDAR (EVENTS, DISHES, OFFERS, LIMITED)      */}
      {/* =================================================================== */}
      <section className="w-full bg-[#FAF8F4] text-[#1A1613] py-20 px-4 sm:px-6 lg:px-8 border-t border-[#E6DFD3]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#8E734B] font-semibold block">
              Seasonal Directory
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl text-[#1A1613] font-normal">
              Events, Specials, Offers &amp; Limited Drops
            </h2>
          </div>

          {/* Minimal Underlined Category Index */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-b border-[#E3DBD0] pb-4">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative pb-1 text-[11px] uppercase tracking-[0.22em] transition-colors ${
                    active ? 'text-[#1A1613] font-semibold' : 'text-[#8C8073] hover:text-[#1A1613]'
                  }`}
                >
                  {category}
                  {active && <span className="absolute left-0 right-0 -bottom-[17px] h-[1.5px] bg-[#1A1613]" />}
                </button>
              );
            })}
          </div>

          {/* Filtered View */}
          {selectedCategory === 'All' && nonFeaturedItems.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E5DDD0] p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xs">
              <div className="space-y-2 text-center lg:text-left max-w-xl">
                <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.26em] text-[#8E734B] font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
                  <span>Corporate Gifting &amp; Upcoming Releases</span>
                </div>
                <h3 className="font-playfair text-2xl sm:text-3xl text-[#1A1613] font-normal">
                  Planning Bulk Festive Tins or Private Celebrations?
                </h3>
                <p className="text-xs sm:text-sm text-[#6B5E52] font-light leading-relaxed">
                  More curated events, seasonal chef plates, and dining offers will appear here soon. Connect with our team directly for festive bulk cake orders or private table bookings.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                <a
                  href="https://wa.me/917736030777?text=Hi%20District%207%2C%20I%20would%20like%20to%20inquire%20about%20Exotic%20Plum%20Cake%20orders%20or%20upcoming%20events."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-full bg-[#1A1613] hover:bg-[#2F2823] text-[#FAF6EE] text-xs uppercase tracking-[0.15em] font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A96E]" />
                  <span>WhatsApp Concierge</span>
                </a>
                <a
                  href="tel:+917736030777"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-full border border-[#D4C5AE] text-[#1A1613] hover:bg-[#F7F3EC] text-xs tracking-wider font-medium transition-colors"
                >
                  <span>+91 77360 30777</span>
                </a>
              </div>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-12 px-6 text-center rounded-2xl bg-white border border-[#E5DDD0] max-w-2xl mx-auto space-y-3">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E734B] font-semibold block">
                {selectedCategory}
              </span>
              <h3 className="font-playfair text-2xl text-[#1A1613] font-normal">
                Upcoming {selectedCategory} Curating Soon
              </h3>
              <p className="text-xs sm:text-sm text-[#6B5E52] font-light max-w-md mx-auto">
                Our team is preparing upcoming seasonal releases in this category. Explore our signature Exotic Plum Cake above or message our concierge.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14100E]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E734B] font-semibold block">
                        {item.venue} • {item.category}
                      </span>
                      <h4 className="font-playfair text-2xl font-normal text-[#1A1613]">{item.title}</h4>
                      <p className="text-xs text-[#6B5E52] leading-relaxed font-light line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#EFE9DF] flex items-center justify-between text-xs">
                      <span className="inline-flex items-center space-x-1.5 text-[#6B5E52]">
                        <Clock className="w-3.5 h-3.5 text-[#C9A96E]" />
                        <span>{item.availability}</span>
                      </span>
                      <a
                        href={getWhatsAppUrl(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 font-medium text-[#1A1613] hover:text-[#8E734B]"
                      >
                        <span>Pre-Book</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-[#C9A96E]/40 transition-colors"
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
              className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-[#C9A96E]/30"
            />
            {lightboxImage.caption && (
              <p className="font-playfair text-base sm:text-lg text-[#FAF6EE] font-normal">
                {lightboxImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
