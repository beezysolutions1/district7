import React from 'react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import SpecialsShowcase from '../../components/SpecialsShowcase';

export const metadata = {
  title: 'Specials & Events — Exotic Plum Cake, Swiss Raclette & Roast Chicken | District 7 Kochi',
  description:
    'Discover District 7 specials and seasonal creations: Exotic Plum Cake, Swiss Raclette, and our Christmas Herb Roasted Chicken Feast in Kadavanthra & Vyttila.',
};

export default function SpecialsPage() {
  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader />

      <main className="flex-1">
        {/* Clean Editorial Hero Banner */}
        <section className="relative w-full bg-[#111111] text-white overflow-hidden">
          <div className="relative h-[44vh] min-h-[340px] sm:h-[55vh] sm:min-h-[420px] w-full flex items-center justify-center">
            <img
              src="/specials/plum-cake/plum-cake-candlelight.jpg"
              alt="District 7 Exotic Plum Cake"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50 scale-100 hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/45" />

            <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center space-y-3 sm:space-y-4 pt-12">
              <div className="inline-block border-y border-white/30 py-1.5 px-4 sm:px-6 mb-1 sm:mb-2">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] sm:tracking-[0.35em] text-neutral-200 font-light">
                  District 7 • Seasonal Specials
                </span>
              </div>
              <h1 className="font-playfair text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.15]">
                Specials &amp; Events
              </h1>
            </div>
          </div>
        </section>

        <SpecialsShowcase />
      </main>

      <SiteFooter />
    </div>
  );
}
