export interface HubLocation {
  id: 'kadavanthra' | 'vyttila';
  number: string;
  neighborhood: string;
  name: string;
  subtitle: string;
  address: string;
  streetAddress: string;
  postalCode: string;
  hours: string;
  shortHours: string;
  phone: string;
  geo: {
    latitude: number;
    longitude: number;
  };
  mapEmbedUrl: string;
  directionsUrl: string;
}

export const LOCATIONS: Record<'kadavanthra' | 'vyttila', HubLocation> = {
  kadavanthra: {
    id: 'kadavanthra',
    number: '01',
    neighborhood: 'Kadavanthra, Kochi',
    name: 'District 7 Encore & Dulce',
    subtitle: 'Fine dining, Pan-Asian delicacies & French patisserie.',
    address: '54/1309, Ozone Greens, Ozone Avenue, Jawahar Nagar, Kadavanthra, Kochi 682020',
    streetAddress: '54/1309, Ozone Greens, Ozone Avenue, Jawahar Nagar, Kadavanthra',
    postalCode: '682020',
    hours: 'Open Daily: 12:00 PM – 2:00 AM',
    shortHours: 'Till 2:00 AM',
    phone: '+91 7736 030 777',
    geo: {
      latitude: 9.9622,
      longitude: 76.2975,
    },
    mapEmbedUrl:
      'https://maps.google.com/maps?q=District%207%20Encore%2C%20Ozone%20Greens%2C%20Jawahar%20Nagar%2C%20Kadavanthra%2C%20Kochi%20682020&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=District+7+Encore+Ozone+Greens+Jawahar+Nagar+Kadavanthra+Kochi+682020',
  },
  vyttila: {
    id: 'vyttila',
    number: '02',
    neighborhood: 'Vyttila, Kochi',
    name: 'District 7 Restro Cafe',
    subtitle: 'Signature steaks, tableside sizzlers & late-night comfort.',
    address: '52/3178-A, Tharayil Chambers, NH Bypass Road, Vyttila, Kochi 682019',
    streetAddress: '52/3178-A, Tharayil Chambers, NH Bypass Road, Vyttila',
    postalCode: '682019',
    hours: 'Open Daily: 12:00 PM – 3:00 AM',
    shortHours: 'Till 3:00 AM',
    phone: '+91 7736 030 777',
    geo: {
      latitude: 9.9633,
      longitude: 76.3181,
    },
    mapEmbedUrl:
      'https://maps.google.com/maps?q=District%207%20Restro%20Cafe%2C%20Tharayil%20Chambers%2C%20NH%20Bypass%20Road%2C%20Vyttila%2C%20Kochi%20682019&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=District+7+Restro+Cafe+Tharayil+Chambers+NH+Bypass+Road+Vyttila+Kochi+682019',
  },
};
