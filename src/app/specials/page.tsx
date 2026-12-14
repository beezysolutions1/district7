import React from 'react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import SpecialsShowcase from '../../components/SpecialsShowcase';

export const metadata = {
  title: 'Special Events, Exotic Plum Cake & Limited Releases - District 7 Kochi',
  description:
    'Discover the limited-edition Exotic Plum Cake, seasonal chef creations, events, and exclusive offers across District 7 Encore, Restro Cafe, and Dulce in Kochi.',
};

export default function SpecialsPage() {
  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader />

      <main className="flex-1">
        {/* Editorial Hero Banner */}
        <section className="relative w-full bg-[#111111] text-white overflow-hidden">
          <div className="relative h-[52vh] min-h-[400px] w-full flex items-center justify-center">
            <img
              src="/specials/plum-cake/plum-cake-candlelight.jpg"
              alt="District 7 Exotic Plum Cake and Seasonal Specials"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50 scale-100 hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/50" />

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-4 pt-12">
              <div className="inline-block border-y border-white/30 py-1.5 px-6 mb-1">
                <span className="text-[11px] uppercase tracking-[0.35em] text-neutral-200 font-light">
                  Festive Edition • Events • Limited Releases
                </span>
              </div>
              <h1 className="font-playfair text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.15]">
                Specials &amp; Events
              </h1>
              <p className="max-w-xl mx-auto text-xs sm:text-sm text-neutral-200 font-light leading-relaxed">
                Curated limited-edition releases, seasonal creations, and exclusive offerings from District 7 in Kochi.
              </p>
            </div>
          </div>
        </section>

        {/* Full-Width Editorial Showcase */}
        <SpecialsShowcase />
      </main>

      <SiteFooter />
    </div>
  );
}
