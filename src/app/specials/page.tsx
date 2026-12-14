import React from 'react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import SpecialsShowcase from '../../components/SpecialsShowcase';
import { Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Special Events, Exotic Plum Cake & Limited Releases - District 7 Kochi',
  description:
    'Discover the limited-edition 18-month matured Exotic Plum Cake, seasonal chef creations, events, and exclusive offers across District 7 Encore, Restro Cafe, and Dulce in Kochi.',
};

export default function SpecialsPage() {
  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader />

      <main className="flex-1">
        {/* Editorial Hero Banner */}
        <section className="relative w-full bg-[#0F0B09] text-white overflow-hidden">
          <div className="relative h-[58vh] min-h-[440px] w-full flex items-center justify-center">
            <img
              src="/specials/plum-cake/plum-cake-candlelight.jpg"
              alt="District 7 Exotic Plum Cake and Seasonal Specials"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-45 scale-100 hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/65" />

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-4 pt-12">
              <div className="inline-flex items-center space-x-2 border-y border-amber-300/30 py-1.5 px-6 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-[11px] uppercase tracking-[0.32em] text-amber-100/90 font-light">
                  Festive Edition • Events • Limited Releases
                </span>
              </div>
              <h1 className="font-playfair text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.15]">
                Specials &amp; Events
              </h1>
              <p className="max-w-2xl mx-auto text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                Curated limited-edition festive drops, signature seasonal creations, and exclusive experiences across District 7 in Kadavanthra &amp; Vyttila.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <SpecialsShowcase />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
