import { IMAGES } from './siteConfig';

export interface ArmeniaDestination {
  id: string;
  name: string;
  region: string;
  driveTimeFromYerevan: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const ARMENIA_DESTINATIONS: ArmeniaDestination[] = [
  {
    id: 'yerevan',
    name: 'Yerevan',
    region: 'Capital City',
    driveTimeFromYerevan: 'City Center',
    description:
      'Armenia’s pink-tuff capital blends Republic Square, the Cascade sculptural steps, tree-lined boulevards, museums, and sweeping views of Mount Ararat.',
    highlights: [
      'Republic Square & Cascade Complex panoramas',
      'Vernissage open-air craft bazaar & parks',
      'Seamless hotel, Halal dining & EVN airport links',
    ],
    image: IMAGES.yerevanCascade,
    imageAlt: 'Illuminated Yerevan city center and Cascade complex facing Mount Ararat',
  },
  {
    id: 'lake-sevan',
    name: 'Lake Sevan',
    region: 'Gegharkunik Highlands',
    driveTimeFromYerevan: 'Approx. 1 hr 10 min',
    description:
      'One of the world’s largest high-altitude alpine lakes, framed by crisp mountain air, the historic Sevanavank peninsula, and scenic waterside viewpoints.',
    highlights: [
      'Sevanavank 9th-century peninsula monastery',
      'Lakeside panoramic stops & family picnic zones',
      'Combine smoothly with Dilijan mountain forest loop',
    ],
    image: IMAGES.lakeSevan,
    imageAlt: 'Turquoise alpine Lake Sevan and Sevanavank Monastery in Armenia',
  },
  {
    id: 'garni-temple',
    name: 'Garni Temple',
    region: 'Kotayk Azat Gorge',
    driveTimeFromYerevan: 'Approx. 40 min',
    description:
      'A dramatic 1st-century Greco-Roman colonnaded pagan temple perched high above the volcanic basalt columns of the Azat River Gorge.',
    highlights: [
      '1st-century classical Ionic colonnade landmark',
      'Symphony of Stones basalt canyon formations below',
      'Ideal half-day or full-day cultural trip from Yerevan',
    ],
    image: IMAGES.garniTemple,
    imageAlt: 'Greco-Roman columns of Garni Temple perched above Azat Gorge in Armenia',
  },
  {
    id: 'geghard-monastery',
    name: 'Geghard Monastery',
    region: 'UNESCO Upper Azat Valley',
    driveTimeFromYerevan: 'Approx. 55 min',
    description:
      'A UNESCO World Heritage medieval monastery partially carved straight out of towering canyon cliffs and celebrated for extraordinary natural acoustics.',
    highlights: [
      'Rock-hewn chapels & ancient khachkar stone carvings',
      'Spring-fed canyon sanctuary framed by steep cliffs',
      'Often paired with Garni Temple on private morning tours',
    ],
    image: IMAGES.geghardMonastery,
    imageAlt: 'Geghard Monastery carved into dramatic Armenian canyon rock at golden sunset',
  },
  {
    id: 'dilijan',
    name: 'Dilijan',
    region: 'Tavush Forest Resort',
    driveTimeFromYerevan: 'Approx. 1 hr 35 min',
    description:
      'Known affectionately as Little Switzerland, Dilijan greets travelers with lush forested valleys, Parz Lake boating, and restored 19th-century artisan streets.',
    highlights: [
      'Dilijan National Park emerald woodland trails',
      'Haghartsin Monastery & Parz Lake peaceful nature',
      'Historic Old Dilijan Sharambeyan craft quarter',
    ],
    image: IMAGES.dilijanForest,
    imageAlt: 'Lush green Dilijan national forest hills and charming alpine lodges in Armenia',
  },
  {
    id: 'tsaghkadzor',
    name: 'Tsaghkadzor',
    region: 'Mount Teghenis Resort',
    driveTimeFromYerevan: 'Approx. 55 min',
    description:
      'Armenia’s premier all-season alpine resort offering scenic chairlift rides up Mount Teghenis, crisp summer hikes, and cozy winter ski retreats.',
    highlights: [
      'Multi-stage Mount Teghenis aerial ropeway views',
      'Year-round mountain resort hotels & snow sports',
      'Easy 4x4 SUV access direct from Yerevan or EVN',
    ],
    image: IMAGES.tsaghkadzorAlpine,
    imageAlt: 'Boutique alpine mountain resort chalet overlooking snow-dusted Caucasus peaks in Tsaghkadzor, Armenia',
  },
  {
    id: 'tatev-monastery',
    name: 'Tatev Monastery',
    region: 'Syunik Southern Highlands',
    driveTimeFromYerevan: 'Full-Day Private Expedition',
    description:
      'Dramatically perched atop a basalt plateau overlooking the Vorotan Gorge and accessed via the Wings of Tatev—the world’s longest reversible aerial tramway.',
    highlights: [
      'Wings of Tatev scenic cableway over Vorotan Gorge',
      '9th-century cliffside fortress & scholarly complex',
      'Combine with Khor Virap & Noravank red rock canyon',
    ],
    image: IMAGES.tatevMonastery,
    imageAlt: 'Tatev Monastery stone complex above misty southern Armenian mountains',
  },
];
