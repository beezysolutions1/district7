export interface SpecialMediaItem {
  type: 'image' | 'video';
  src: string;
  alt: string;
  caption?: string;
}

export interface TastingSpec {
  label: string;
  value: string;
}

export interface SpecialItem {
  id: string;
  title: string;
  subtitle?: string;
  tagline: string;
  description: string;
  image: string;
  videoSrc?: string;
  gallery?: SpecialMediaItem[];
  tastingSpecs?: TastingSpec[];
  badge?: 'Limited Edition' | 'Festive Release' | 'Chef’s Special' | 'Weekend Special' | 'Special Event' | 'Exclusive Offer' | 'Seasonal Creation';
  venue: 'All Venues' | 'District 7 Encore & Dulce' | 'Encore Kadavanthra' | 'Restro Cafe Vyttila' | 'Dulce Patisserie';
  category: 'Events' | 'Special Dishes' | 'Offers' | 'Limited Items';
  availability: string;
  featured?: boolean;
  preOrderPhone?: string;
  preOrderDisplayPhone?: string;
  airmenusUrl?: string;
  whatsappMessage?: string;
  isActive: boolean;
}

export const SPECIALS_DATA: SpecialItem[] = [
  {
    id: 'exotic-plum-cake',
    title: 'Exotic Plum Cake',
    subtitle: 'Eighteen Months in the Making',
    tagline: 'One & Half Year Matured Festive Keepsake Edition',
    description:
      'One & half year matured plum cake melded with honey-infused raisins, dark caramel, candied fruit peels, Arabian dates, tart cherries & warm mulled spices — presented in our limited-edition collectible red & gold festive tin.',
    image: '/specials/plum-cake/plum-cake-candlelight.jpg',
    videoSrc: '/specials/plum-cake/exotic-plum-cake-reel.mp4',
    gallery: [
      {
        type: 'image',
        src: '/specials/plum-cake/plum-cake-candlelight.jpg',
        alt: 'District 7 Exotic Plum Cake candlelit presentation',
        caption: 'Candlelit Whole Plum Cake',
      },
      {
        type: 'video',
        src: '/specials/plum-cake/exotic-plum-cake-reel.mp4',
        alt: 'District 7 Exotic Plum Cake showcase reel',
        caption: 'Festive Reel',
      },
      {
        type: 'image',
        src: '/specials/plum-cake/plum-cake-tin-overhead.jpg',
        alt: 'District 7 Exotic Plum Cake collectible red and gold tin',
        caption: 'Signature Keepsake Tin',
      },
      {
        type: 'image',
        src: '/specials/plum-cake/plum-cake-whole-overhead.jpg',
        alt: 'District 7 Exotic Plum Cake top view surrounded by pine cones and berries',
        caption: 'Rich Glazed Crown',
      },
      {
        type: 'image',
        src: '/specials/plum-cake/plum-cake-tins-easel.jpg',
        alt: 'Exotic Plum Cake festive gift tins and pre-order easel display',
        caption: 'Festive Gift Tins',
      },
      {
        type: 'image',
        src: '/specials/plum-cake/plum-cake-slice-notes.jpg',
        alt: 'Hand-cut slice of Exotic Plum Cake showing aged fruit and spice crumb',
        caption: '18-Month Matured Crumb',
      },
      {
        type: 'image',
        src: '/specials/plum-cake/plum-cake-display.jpg',
        alt: 'District 7 Exotic Plum Cake counter display',
        caption: 'Pre-Order Showcase',
      },
    ],
    tastingSpecs: [
      { label: 'Maturation', value: '18-Month Aged Fruit & Spice Blend' },
      { label: 'Sweet & Rich Notes', value: 'Honey-Infused Raisins • Dark Caramel • Arabian Dates' },
      { label: 'Orchard & Spice', value: 'Candied Fruit Peels • Tart Cherries • Mulled Spices' },
      { label: 'Presentation', value: 'Collectible Red & Gold Festive Tin' },
    ],
    badge: 'Limited Edition',
    venue: 'District 7 Encore & Dulce',
    category: 'Limited Items',
    availability: 'Limited Festive Batch • Pre-Orders Open Now',
    featured: true,
    preOrderPhone: '+919526030777',
    preOrderDisplayPhone: '+91 95260 30777',
    whatsappMessage:
      'Hi District 7! I would like to pre-order the Exotic Plum Cake (18-Month Matured Festive Edition).',
    isActive: true,
  },
];
