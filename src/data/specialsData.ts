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
    subtitle: 'Soft, rich, and baked with love.',
    tagline: 'Limited Quantity • Available in Half & Full kg Options',
    description:
      'Our Plum Cake is made the traditional way, with fruits soaked in spices and rum-style flavours, slow baked until moist, dark, and full of festive aroma. Every slice is packed with juicy dry fruits, nuts, and warm spices, just the way Christmas should taste. Pre-book now to reserve yours before the batch is gone.',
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
        caption: 'Moist Fruit & Spice Crumb',
      },
      {
        type: 'image',
        src: '/specials/plum-cake/plum-cake-display.jpg',
        alt: 'District 7 Exotic Plum Cake counter display',
        caption: 'Pre-Order Showcase',
      },
    ],
    tastingSpecs: [
      { label: 'Traditional Craft', value: 'Fruits Soaked in Spices & Rum-Style Flavours • Slow Baked' },
      { label: 'Flavor Profile', value: 'Juicy Dry Fruits • Nuts • Warm Festive Spices' },
      { label: 'Available Weights', value: 'Half kg (500g) & Full kg (1kg) Collectible Tins' },
      { label: 'Pickup Location', value: 'District 7, Jawahar Nagar, Kadavanthra' },
    ],
    badge: 'Limited Edition',
    venue: 'District 7 Encore & Dulce',
    category: 'Limited Items',
    availability: 'Limited Quantity Only • Pre-Book Before Batch Is Gone',
    featured: true,
    preOrderPhone: '+917736030777',
    preOrderDisplayPhone: '+91 77360 30777',
    whatsappMessage:
      'Hi District 7! I would like to pre-book the Exotic Plum Cake (Half kg / Full kg).',
    isActive: true,
  },
];
