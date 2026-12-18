export interface SpecialMedia {
  type: 'image' | 'video';
  url: string;
  alt: string;
  poster?: string;
  instagramUrl?: string;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  bgClass?: string;
}

export interface SpecialItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  media: SpecialMedia[];
  ribbonMedia: SpecialMedia[];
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
    media: [
      {
        type: 'image',
        url: '/specials/plum-cake/plum-cake-candlelight.jpg',
        alt: 'District 7 Exotic Plum Cake in warm candlelight',
      },
      {
        type: 'image',
        url: '/specials/plum-cake/plum-cake-tin-overhead.jpg',
        alt: 'District 7 Exotic Plum Cake collectible red and gold tin',
      },
      {
        type: 'image',
        url: '/specials/plum-cake/plum-cake-slice-notes.jpg',
        alt: 'Slice of Exotic Plum Cake showing rich fruits, nuts and spices',
      },
    ],
    ribbonMedia: [
      {
        type: 'image',
        url: '/specials/plum-cake/plum-cake-whole-overhead.jpg',
        alt: 'Whole slow-baked Exotic Plum Cake garnished for the season',
      },
      {
        type: 'image',
        url: '/specials/plum-cake/plum-cake-tins-easel.jpg',
        alt: 'District 7 Exotic Plum Cake festive gift tins',
      },
      {
        type: 'image',
        url: '/specials/plum-cake/plum-cake-hero-seal.jpg',
        alt: 'District 7 Encore Exotic Plum Cake keepsake tin edition',
        fit: 'contain',
        bgClass: 'bg-[#140B09]',
      },
      {
        type: 'image',
        url: '/specials/plum-cake/plum-cake-display.jpg',
        alt: 'District 7 Exotic Plum Cake festive display',
      },
    ],
    isActive: true,
  },
  {
    id: 'swiss-raclette',
    eyebrow: 'Swiss Tradition • Limited-Time Experience',
    title: 'Swiss Raclette',
    subtitle: 'A little heat, a perfect melt, and a whole lot of flavour.',
    paragraphs: [
      'Somewhere in Switzerland, a tradition was born. Now, Kochi gets its first taste — an iconic Swiss cheese culture, brought all the way from Switzerland to Kerala for the very first time. Imported, indulgent, and unforgettable.',
      'Our chef brings the magic of Raclette to life tableside, one delicious scrape at a time — authentic Alpine goodness with a savory, nutty finish and a golden, velvety melt. Available for a limited time only.',
    ],
    media: [
      {
        type: 'image',
        url: '/specials/raclette/raclette-collab.jpg',
        alt: 'Freshly scraped Swiss Raclette over seared steak, wedges and greens at District 7',
        objectPosition: 'object-[50%_82%]',
      },
    ],
    ribbonMedia: [
      {
        type: 'image',
        url: '/specials/raclette/raclette-pour.jpg',
        alt: 'Melted Swiss Raclette cheese scraped tableside onto sizzling steak at District 7 Encore',
        objectPosition: 'object-[50%_72%]',
      },
      {
        type: 'video',
        url: '/specials/raclette/reels/DgPu8kFJLIT.mp4',
        poster: '/specials/raclette/raclette-scrape-1.jpg',
        alt: 'District 7 chef presenting and scraping melted Swiss Raclette tableside',
        instagramUrl: 'https://www.instagram.com/district7kochi/reel/DgPu8kFJLIT/',
      },
      {
        type: 'image',
        url: '/specials/raclette/raclette-scrape-2.jpg',
        alt: 'Authentic Swiss Raclette cheese wheel melting under the raclette heater at District 7 Encore',
        objectPosition: 'object-center',
      },
      {
        type: 'video',
        url: '/specials/raclette/reels/De_6v1QBRLV.mp4',
        alt: 'Introducing Swiss Raclette at District 7 Kochi reel',
        instagramUrl: 'https://www.instagram.com/district7kochi/reel/De_6v1QBRLV/',
      },
    ],
    isActive: true,
  },
  {
    id: 'herb-roasted-chicken-feast',
    eyebrow: 'Christmas Table Classic • Limited Quantity',
    title: 'Herb Roasted Chicken Feast',
    subtitle: 'A Christmas table classic, roasted to perfection.',
    paragraphs: [
      'Our Herb Roasted Chicken Feast comes with rich au jus gravy, butter-baked veggies, roasted potatoes, cranberry dip, focaccia, coleslaw & grilled tomatoes.',
      'Perfect for 3-4 people to gather, share, and celebrate. Limited Quantity Only. Preorder Now!',
    ],
    media: [
      {
        type: 'image',
        url: '/specials/roast-chicken/roast-chicken-feast.jpg',
        alt: 'District 7 Herb Roasted Chicken Feast with rosemary, roasted vegetables and au jus',
        objectPosition: 'object-center',
      },
    ],
    ribbonMedia: [],
    isActive: true,
  },
];
