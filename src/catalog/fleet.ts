import { IMAGES } from './siteConfig';

export interface FleetCategory {
  id: string;
  name: string;
  tier: string;
  exampleModelsPlaceholder: string;
  ratePlaceholder: string;
  passengers: string;
  luggage: string;
  transmission: string;
  driveOptions: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'economy-cars',
    name: 'Economy Cars',
    tier: 'Standard Fleet',
    exampleModelsPlaceholder: '[Editable Models: Compact Hatchback / City Sedan]',
    ratePlaceholder: '[Daily Rate Placeholder]',
    passengers: 'Up to 4 Passengers',
    luggage: '2 Medium Suitcases',
    transmission: 'Automatic / Manual',
    driveOptions: 'Self-Drive · City Delivery',
    description:
      'Agile, fuel-efficient vehicles tailored for effortless Yerevan urban navigation, solo business visits, and budget-smart short getaways.',
    features: [
      'Air conditioning & modern infotainment',
      'Easy central Yerevan parking footprint',
      'Flexible daily & weekly rental terms',
    ],
    image: IMAGES.economyCar,
    imageAlt: 'Modern silver compact hatchback economy car parked on a sunlit street in Yerevan Armenia',
  },
  {
    id: 'comfort-cars',
    name: 'Comfort Cars',
    tier: 'Standard Fleet',
    exampleModelsPlaceholder: '[Editable Models: Mid-Size Touring Sedan]',
    ratePlaceholder: '[Daily Rate Placeholder]',
    passengers: 'Up to 4–5 Passengers',
    luggage: '3 Standard Suitcases',
    transmission: 'Automatic',
    driveOptions: 'Self-Drive · Private Driver',
    description:
      'Balanced cabin quietness and smooth highway suspension designed for intercity drives to Lake Sevan, Dilijan, Garni, and Khor Virap.',
    features: [
      'Generous rear legroom for day tours',
      'Cruise control & dual-zone climate',
      'Available for self-drive or chauffeur hire',
    ],
    image: IMAGES.comfortSedan,
    imageAlt: 'Graphite metallic Comfort Class touring sedan in Yerevan Armenia facing Mount Ararat',
  },
  {
    id: 'suvs',
    name: 'SUVs',
    tier: 'Standard Fleet',
    exampleModelsPlaceholder: '[Editable Models: Mid-Size 4x4 Crossover / SUV]',
    ratePlaceholder: '[Daily Rate Placeholder]',
    passengers: 'Up to 5 Passengers',
    luggage: '4 Large Suitcases',
    transmission: 'Automatic · AWD / 4WD',
    driveOptions: 'Self-Drive · Private Driver',
    description:
      'Elevated ground clearance and confident all-wheel traction engineered for Armenia’s mountain passes, Tsaghkadzor winter roads, and Syunik.',
    features: [
      'All-wheel drive mountain capability',
      'Elevated panoramic seating posture',
      'Spacious cargo bay for family luggage',
    ],
    image: IMAGES.premiumSuv,
    imageAlt: 'All-wheel-drive SUV navigating a scenic Armenian highland mountain highway',
  },
  {
    id: 'luxury-sedans',
    name: 'Luxury Sedans',
    tier: 'Luxury Fleet',
    exampleModelsPlaceholder: '[Editable Models: Executive Flagship Saloon]',
    ratePlaceholder: '[VIP Rate Placeholder]',
    passengers: 'Up to 3–4 Passengers',
    luggage: '3 Executive Suitcases',
    transmission: 'Automatic',
    driveOptions: 'Chauffeur Recommended · VIP Self-Drive',
    description:
      'Refined leather interiors, whisper-quiet acoustics, and distinguished presence for diplomatic visits, executive travel, and VIP airport arrivals.',
    features: [
      'Executive rear cabin comfort & privacy glass',
      'Ideal for Zvartnots VIP arrivals & hosting',
      'Dedicated chauffeur option available 24/7',
    ],
    image: IMAGES.luxurySedan,
    imageAlt: 'Obsidian black flagship luxury sedan outside a contemporary limestone pavilion',
  },
  {
    id: 'premium-suvs',
    name: 'Premium SUVs',
    tier: 'Luxury Fleet',
    exampleModelsPlaceholder: '[Editable Models: Flagship Full-Size Luxury SUV]',
    ratePlaceholder: '[VIP Rate Placeholder]',
    passengers: 'Up to 5–7 Passengers',
    luggage: '4–5 Suitcases',
    transmission: 'Automatic · Intelligent AWD',
    driveOptions: 'Chauffeur or Approved Self-Drive',
    description:
      'Combining flagship luxury appointments with rugged Caucasus capability—perfect for discerning families exploring Dilijan, Tatev, and Mount Ararat overlooks.',
    features: [
      'Adaptive air suspension for mountain comfort',
      'Premium leather & multi-zone climate',
      'Available for multi-day private Armenia tours',
    ],
    image: IMAGES.heroArarat,
    imageAlt: 'Black flagship luxury SUV at an Armenia mountain overlook facing Mount Ararat',
  },
  {
    id: 'vans-minibuses',
    name: 'Vans & Minibuses',
    tier: 'Luxury Fleet',
    exampleModelsPlaceholder: '[Editable Models: 7–18 Passenger Executive Tour Van]',
    ratePlaceholder: '[Group Rate Placeholder]',
    passengers: '7–18 Passengers',
    luggage: 'Up to 15 Large Suitcases',
    transmission: 'Automatic / Manual',
    driveOptions: 'Private Chauffeur Included',
    description:
      'Purpose-built executive tour vans and minibuses ensuring corporate delegations and large family groups travel together comfortably across Armenia.',
    features: [
      'Dedicated high-capacity luggage compartment',
      'Experienced Armenian mountain route driver',
      'Individual climate vents & reading lights',
    ],
    image: IMAGES.vipTransfer,
    imageAlt: 'Executive black VIP passenger tour van with tailored chauffeur in Yerevan',
  },
];
