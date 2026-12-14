export interface SpecialPhoto {
  url: string;
  alt: string;
}

export interface SpecialItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  contactPhone?: string;
  location?: string;
  photos: SpecialPhoto[];
  isActive: boolean;
}

export const SPECIALS_DATA: SpecialItem[] = [
  {
    id: 'exotic-plum-cake',
    eyebrow: 'Festive Edition • Limited Batch',
    title: 'Exotic Plum Cake',
    subtitle: 'Soft, rich, and baked with love.',
    paragraphs: [
      'Our Plum Cake is made the traditional way, with fruits soaked in spices and rum-style flavours, slow baked until moist, dark, and full of festive aroma. Every slice is packed with juicy dry fruits, nuts, and warm spices, just the way Christmas should taste.',
      'Limited Quantity only. Available in half and full kg options. Pre-book now to reserve yours before the batch is gone.',
    ],
    contactPhone: '7736030777',
    location: 'District 7, Jawahar Nagar, Kadavanthra',
    photos: [
      {
        url: '/specials/plum-cake/plum-cake-candlelight.jpg',
        alt: 'District 7 Exotic Plum Cake in warm candlelight',
      },
      {
        url: '/specials/plum-cake/plum-cake-tin-overhead.jpg',
        alt: 'District 7 Exotic Plum Cake collectible red and gold tin',
      },
      {
        url: '/specials/plum-cake/plum-cake-whole-overhead.jpg',
        alt: 'Whole slow-baked Exotic Plum Cake garnished for the season',
      },
      {
        url: '/specials/plum-cake/plum-cake-slice-notes.jpg',
        alt: 'Slice of Exotic Plum Cake showing rich fruits, nuts and spices',
      },
      {
        url: '/specials/plum-cake/plum-cake-tins-easel.jpg',
        alt: 'District 7 Exotic Plum Cake festive gift tins',
      },
      {
        url: '/specials/plum-cake/plum-cake-display.jpg',
        alt: 'District 7 Exotic Plum Cake festive display',
      },
    ],
    isActive: true,
  },
];
