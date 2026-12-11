export interface SocialChannel {
  id: 'tiktok' | 'youtube' | 'facebook' | 'whatsapp';
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@mr.prince.khokhar',
    href: 'https://www.tiktok.com/@mr.prince.khokhar?_r=1&_t=ZS-9Bl7aFx2MUh',
    external: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@princeroyaltravel',
    href: 'https://youtube.com/@princeroyaltravel?si=F9hKFOpApWvTCsXx',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Prince Royal Travel',
    href: 'https://www.facebook.com/',
    external: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+374 93 365598',
    href: 'https://wa.me/37493365598',
    external: true,
  },
];

export const MAIN_NAVIGATION = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Rental Car Services', path: '/car-rental' },
  { label: 'Armenia Travel & Tours', path: '/armenia-tours' },
  { label: 'Armenia Tour Packages', path: '/armenia-tour-packages' },
  { label: 'Halal Food & Business', path: '/halal-food-business' },
] as const;

export const SITE_CONFIG = {
  companyName: 'Prince Royal Travel Rental LLC',
  tagline: 'Travel More... Live Better...',
  legalNamePlaceholder: 'Registered Travel & Rental Agency in Yerevan, Armenia',
  logoUrl: '/assets/aistudio/63f8c1b4-2de5-4411-8b63-55b305a13665_45d261e5.jpg',
  bannerUrl: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_7.00.45_AM_e3c3588a.jpeg',
  phoneDisplay: '+374 93 365598',
  phoneHref: 'tel:+37493365598',
  whatsappDigits: '37493365598',
  emailPlaceholder: 'Mrtasleem786@gmail.com',
  emailHref: 'mailto:Mrtasleem786@gmail.com',
  addressPlaceholder: 'Yerevan, Armenia',
  hoursPlaceholder: 'Mon–Sun · 09:00–22:00',
  socialLinks: SOCIAL_CHANNELS,
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Prince Royal Travel Rental LLC, I would like information about travel, car rental, or services in Yerevan, Armenia.';
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export const IMAGES = {
  heroYerevanTwilight: '/src/assets/images/hero_armenia_ararat_suv_clean_1796756583883.jpg',
  heroYerevanEveningBanner: '/assets/aistudio/image_1cba6ed4.png',
  footerBackdrop: '/src/assets/images/footer_mercedes_sclass_night_1796989161673.jpg',
  heroAirportCar: '/src/assets/images/hero_airport_luxury_car_1795949277737.jpg',
  heroArarat: '/src/assets/images/hero_armenia_ararat_1795639433208.jpg',
  yerevanCascade: '/src/assets/images/dest_yerevan_cascade_1795639432939.jpg',
  lakeSevan: '/src/assets/images/dest_lake_sevan_1795639433592.jpg',
  garniTemple: '/src/assets/images/dest_garni_geghard_1795639433855.jpg',
  geghardMonastery: '/src/assets/images/dest_geghard_monastery_1796114940909.jpg',
  dilijanForest: '/src/assets/images/dest_dilijan_forest_1796114940831.jpg',
  tsaghkadzorAlpine: '/src/assets/images/armenia_alpine_hotel_vista_1796420255978.jpg',
  tatevMonastery: '/src/assets/images/dest_tatev_monastery_1795639434272.jpg',
  comfortSedan: '/src/assets/images/fleet_comfort_sedan_1796114941911.jpg',
  luxurySedan: '/src/assets/images/fleet_luxury_sedan_1795639434586.jpg',
  luxuryTouringYerevan: '/src/assets/images/luxury_touring_car_yerevan_1796420255204.jpg',
  premiumSuv: '/src/assets/images/fleet_premium_suv_1795639435478.jpg',
  economyCar: '/src/assets/images/fleet_economy_car_1795720127647.jpg',
  vipTransfer: '/src/assets/images/airport_vip_van_curbside_1796420255974.jpg',
  sportsBike: '/src/assets/images/service_sports_bike_1795720127318.jpg',
  airportSunset: '/src/assets/images/international_jetliner_takeoff_1796420256946.jpg',
  worldwideTravel: '/src/assets/images/worldwide_luxury_resort_terrace_1796420256921.jpg',
  halalFood: '/src/assets/images/halal_dining_luxury_1796114943166.jpg',
  halalPlatter: '/src/assets/images/halal_food_armenia_1795949941831.jpg',
  businessSetup: '/src/assets/images/business_setup_armenia_1795949279892.jpg',
  founderCeo: '/assets/aistudio/82533c70-e3d5-4879-ac72-49bf107feaeb_2fa748a4.png',
};
