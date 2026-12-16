export interface SpecialMedia {
  type: 'image' | 'video';
  url: string;
  alt: string;
  poster?: string;
  instagramUrl?: string;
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
      },
      {
        type: 'video',
        url: '/specials/raclette/reels/DfzZzODpIxL.mp4',
        alt: 'Melted Swiss Raclette cheese melt and drizzle reel at District 7 Encore',
        instagramUrl: 'https://www.instagram.com/district7kochi/reel/DfzZzODpIxL/',
      },
      {
        type: 'image',
        url: '/specials/raclette/raclette-scrape-2.jpg',
        alt: 'Authentic Swiss Raclette cheese wheel melting under the raclette heater at District 7 Encore',
      },
      {
        type: 'video',
        url: '/specials/raclette/reels/DgPu8kFJLIT.mp4',
        alt: 'District 7 chef presenting and scraping melted Swiss Raclette tableside',
        instagramUrl: 'https://www.instagram.com/district7kochi/reel/DgPu8kFJLIT/',
      },
    ],
    ribbonMedia: [
      {
        type: 'image',
        url: '/specials/raclette/raclette-pour.jpg',
        alt: 'Melted Swiss Raclette cheese scraped tableside onto sizzling steak',
      },
      {
        type: 'video',
        url: '/specials/raclette/reels/DfrvvbChDyc.mp4',
        alt: 'Raclette wheel melting under the Swiss heater at District 7 Encore',
        instagramUrl: 'https://www.instagram.com/district7kochi/reel/DfrvvbChDyc/',
      },
      {
        type: 'image',
        url: '/specials/raclette/raclette-scrape-1.jpg',
        alt: 'District 7 chef presenting the melted Swiss Raclette wheel tableside',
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
];
