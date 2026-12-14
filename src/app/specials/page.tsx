import React from 'react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import SpecialsShowcase from '../../components/SpecialsShowcase';

export const metadata = {
  title: 'Specials & Festive Releases — Exotic Plum Cake | District 7 Kochi',
  description:
    'Experience the limited-edition Exotic Plum Cake, seasonal culinary releases, private events, and curated offerings from District 7 Encore, Restro Cafe & Dulce in Kochi.',
};

export default function SpecialsPage() {
  return (
    <div className="min-h-screen bg-[#0B0908] text-[#F5F1EA] flex flex-col font-sans selection:bg-[#C9A96E] selection:text-[#0B0908]">
      <SiteHeader />

      <main className="flex-1">
        <SpecialsShowcase />
      </main>

      <SiteFooter />
    </div>
  );
}
