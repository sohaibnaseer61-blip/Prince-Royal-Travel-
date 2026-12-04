import { IMAGES } from './siteConfig';

export type PackageCategory =
  | 'Family'
  | 'Couple & Honeymoon'
  | 'Private'
  | 'Weekend'
  | 'Custom'
  | 'Worldwide';

export interface TourPackageItem {
  id: string;
  title: string;
  category: PackageCategory;
  duration: string;
  destination: string;
  routeSummary: string;
  pricePlaceholder: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  galleryImages: string[];
}

export const TOUR_PACKAGES: TourPackageItem[] = [
  {
    id: 'pkg-family-discovery',
    title: 'Armenia Family Discovery',
    category: 'Family',
    duration: 'Flexible 4–6 Days (Editable)',
    destination: 'Yerevan, Lake Sevan & Dilijan',
    routeSummary: 'EVN Airport · Yerevan · Sevan · Dilijan · Garni',
    pricePlaceholder: '[Custom Family Quote]',
    description:
      'Spacious 4x4 SUV or VIP van itinerary crafted for families with children, unhurried sightseeing stops, mountain scenery, and vetted Halal meal planning.',
    highlights: [
      '24/7 Zvartnots (EVN) meet-and-greet airport transfers',
      'Lake Sevan shoreline, Dilijan forests & Yerevan highlights',
      'Spacious luggage capacity & optional child seats',
    ],
    image: IMAGES.lakeSevan,
    imageAlt: 'Turquoise alpine Lake Sevan with monastery peninsula in Armenia',
    galleryImages: [IMAGES.lakeSevan, IMAGES.dilijanForest, IMAGES.halalFood],
  },
  {
    id: 'pkg-honeymoon-retreat',
    title: 'Couple & Honeymoon Alpine Retreat',
    category: 'Couple & Honeymoon',
    duration: 'Flexible 4–5 Days (Editable)',
    destination: 'Yerevan & Tsaghkadzor',
    routeSummary: 'Yerevan · Tsaghkadzor Ropeway · Dilijan Spa · Ararat Overlook',
    pricePlaceholder: '[Custom Luxury Quote]',
    description:
      'Private chauffeur-driven executive sedan experience pairing romantic mountain cableway panoramas, secluded forest retreats, and relaxed Yerevan evenings.',
    highlights: [
      'Private executive sedan with dedicated courteous driver',
      'Boutique mountain hotel coordination in Tsaghkadzor or Dilijan',
      'Sunset photography stops facing Mount Ararat',
    ],
    image: IMAGES.tsaghkadzorAlpine,
    imageAlt: 'Boutique alpine mountain chalet hotel overlooking snow-dusted Caucasus peaks in Tsaghkadzor, Armenia',
    galleryImages: [IMAGES.tsaghkadzorAlpine, IMAGES.yerevanCascade, IMAGES.geghardMonastery],
  },
  {
    id: 'pkg-private-grand-armenia',
    title: 'Grand Private Southern & Tatev Circuit',
    category: 'Private',
    duration: 'Flexible 5–7 Days (Editable)',
    destination: 'Khor Virap & Tatev Monastery',
    routeSummary: 'Yerevan · Khor Virap · Noravank · Wings of Tatev · Sevan',
    pricePlaceholder: '[Custom Private Quote]',
    description:
      'Explore Armenia’s full breadth privately from northern alpine lakes down to dramatic southern gorges and the Wings of Tatev cable car.',
    highlights: [
      'Dedicated private vehicle and experienced Armenian mountain driver',
      'Wings of Tatev canyon crossing & Khor Virap Ararat vista',
      'Flexible daily start times tailored to your party',
    ],
    image: IMAGES.tatevMonastery,
    imageAlt: 'Historic Tatev Monastery perched above Syunik highlands in Armenia',
    galleryImages: [IMAGES.tatevMonastery, IMAGES.heroArarat, IMAGES.geghardMonastery],
  },
  {
    id: 'pkg-weekend-heritage',
    title: 'Classic Yerevan & Heritage Weekend',
    category: 'Weekend',
    duration: '3 Days / 2 Nights (Editable)',
    destination: 'Yerevan, Garni & Geghard',
    routeSummary: 'EVN Arrival · Yerevan City · Garni Temple · Geghard Monastery',
    pricePlaceholder: '[Custom Weekend Quote]',
    description:
      'Designed for short city breaks and executive stopovers—covering Yerevan landmarks, Garni pagan temple, and UNESCO Geghard Monastery with zero wasted time.',
    highlights: [
      'Smooth arrival and departure Zvartnots Airport transfers',
      'Half-day Yerevan city tour + full Garni & Geghard circuit',
      'Option to include Halal-certified dining stops',
    ],
    image: IMAGES.geghardMonastery,
    imageAlt: 'Geghard Monastery carved into dramatic Armenian canyon rock at golden sunset',
    galleryImages: [IMAGES.geghardMonastery, IMAGES.garniTemple, IMAGES.yerevanCascade],
  },
  {
    id: 'pkg-custom-bespoke',
    title: 'Custom Build-Your-Own Armenia Route',
    category: 'Custom',
    duration: 'Any Number of Days',
    destination: 'Custom Armenia Itinerary',
    routeSummary: 'Yerevan · Choice of Mountains, Lakes, Monasteries & Business Stops',
    pricePlaceholder: '[Custom Quote]',
    description:
      'Combine self-drive or chauffeur vehicle hire, hotel sourcing, Halal concierge, and company-formation appointments into one bespoke schedule.',
    highlights: [
      'Select Economy, SUV, Luxury Sedan, or VIP Van capacity',
      'Direct quotation in USD, AMD, EUR, or GBP',
      'Instant WhatsApp & email itinerary adjustments',
    ],
    image: IMAGES.dilijanForest,
    imageAlt: 'Emerald green woodland slopes of Dilijan National Park in Armenia',
    galleryImages: [IMAGES.dilijanForest, IMAGES.comfortSedan, IMAGES.halalFood],
  },
  {
    id: 'pkg-worldwide-travel',
    title: 'Worldwide & Regional Holiday Packages',
    category: 'Worldwide',
    duration: 'Custom International',
    destination: 'Dubai, Europe, UK & Global',
    routeSummary: 'Yerevan (EVN) Outbound · International Flights · Hotels · Transfers',
    pricePlaceholder: '[Custom Travel Quote]',
    description:
      'Comprehensive outbound travel coordination for flights, resort stays, airport transfers, and tourist visa documentation support worldwide.',
    highlights: [
      'International flight & hotel booking coordination',
      'Visa documentation guidance & confirmed travel vouchers',
      'Single contact desk in Yerevan via WhatsApp or email',
    ],
    image: IMAGES.worldwideTravel,
    imageAlt: 'Sunlit Mediterranean stone luxury resort terrace and infinity pool overlooking calm coastal waters',
    galleryImages: [IMAGES.worldwideTravel, IMAGES.airportSunset, IMAGES.luxurySedan],
  },
];
