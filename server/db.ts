import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'prince-royal-data')
  : path.resolve(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.resolve(DATA_DIR, 'prince_royal.db');
export const db = new DatabaseSync(DB_PATH);

// Enable WAL and foreign keys cleanly
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS admin_credentials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'super_admin',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_sessions (
    token_hash TEXT PRIMARY KEY,
    admin_username TEXT NOT NULL,
    admin_role TEXT NOT NULL,
    ip_address TEXT NOT NULL,
    user_agent TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_contact TEXT NOT NULL,
    service_type TEXT NOT NULL,
    vehicle_type TEXT NOT NULL,
    pickup_location TEXT NOT NULL,
    destination TEXT NOT NULL,
    pickup_date TEXT NOT NULL,
    return_date TEXT NOT NULL,
    passengers TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'Pending',
    internal_notes TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT 'Website',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'New',
    internal_notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS registered_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    contact TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT 'Booking',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS fleet_listings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    tier TEXT NOT NULL,
    example_models TEXT NOT NULL,
    daily_rate TEXT NOT NULL,
    passengers TEXT NOT NULL,
    luggage TEXT NOT NULL,
    transmission TEXT NOT NULL,
    drive_options TEXT NOT NULL,
    description TEXT NOT NULL,
    features_json TEXT NOT NULL,
    image_url TEXT NOT NULL,
    image_alt TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL,
    target_id TEXT NOT NULL DEFAULT '',
    details TEXT NOT NULL DEFAULT '',
    ip_address TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_password_resets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    code_hash TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    used_at TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS site_pages (
    slug TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    hero_title TEXT NOT NULL,
    hero_subtitle TEXT NOT NULL,
    hero_image TEXT NOT NULL,
    seo_title TEXT NOT NULL,
    meta_description TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS site_services (
    slug TEXT PRIMARY KEY,
    number TEXT NOT NULL,
    short_name TEXT NOT NULL,
    h1 TEXT NOT NULL,
    category TEXT NOT NULL,
    seo_lead TEXT NOT NULL,
    cta_label TEXT NOT NULL,
    image_url TEXT NOT NULL,
    image_alt TEXT NOT NULL,
    seo_title TEXT NOT NULL,
    meta_description TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL
  );
`);

// Idempotent schema upgrades for international currency, payment preferences & pickup times
const bookingMigrations: string[] = [
  "ALTER TABLE bookings ADD COLUMN pickup_time TEXT NOT NULL DEFAULT ''",
  "ALTER TABLE bookings ADD COLUMN preferred_currency TEXT NOT NULL DEFAULT 'USD'",
  "ALTER TABLE bookings ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'Pay on Arrival (Yerevan Desk)'",
  "ALTER TABLE bookings ADD COLUMN quoted_amount TEXT NOT NULL DEFAULT ''",
  "ALTER TABLE bookings ADD COLUMN payment_status TEXT NOT NULL DEFAULT 'Quote Pending'",
];
for (const sql of bookingMigrations) {
  try {
    db.exec(sql);
  } catch {
    // Column already exists
  }
}

// Seed initial fleet listings only if table is empty (preserves admin edits across restarts)
const fleetCountRow = db.prepare('SELECT COUNT(*) as count FROM fleet_listings').get() as { count: number };
if (fleetCountRow.count === 0) {
  const now = new Date().toISOString();
  const insertFleet = db.prepare(`
    INSERT INTO fleet_listings (
      id, name, tier, example_models, daily_rate, passengers, luggage,
      transmission, drive_options, description, features_json, image_url, image_alt, is_active, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
  `);

  const initialFleet = [
    [
      'economy-cars',
      'Economy Cars',
      'Standard Fleet',
      '[Editable Models: Compact Hatchback / City Sedan]',
      '[Daily Rate Placeholder]',
      'Up to 4 Passengers',
      '2 Medium Suitcases',
      'Automatic / Manual',
      'Self-Drive · City Delivery',
      'Agile, fuel-efficient vehicles tailored for effortless Yerevan urban navigation, solo business visits, and budget-smart short getaways.',
      JSON.stringify([
        'Air conditioning & modern infotainment',
        'Easy central Yerevan parking footprint',
        'Flexible daily & weekly rental terms',
      ]),
      '/src/assets/images/fleet_economy_car_1795720127647.jpg',
      'Modern silver compact hatchback economy car parked on a sunlit pink tuff street in Yerevan Armenia',
    ],
    [
      'comfort-cars',
      'Comfort Cars',
      'Standard Fleet',
      '[Editable Models: Mid-Size Touring Sedan]',
      '[Daily Rate Placeholder]',
      'Up to 4–5 Passengers',
      '3 Standard Suitcases',
      'Automatic',
      'Self-Drive · Private Driver',
      'Balanced cabin quietness and smooth highway suspension designed for intercity drives to Lake Sevan, Dilijan, Garni, and Khor Virap.',
      JSON.stringify([
        'Generous rear legroom for day tours',
        'Cruise control & climate control',
        'Available for self-drive or chauffeur hire',
      ]),
      '/src/assets/images/fleet_comfort_sedan_1796114941911.jpg',
      'Graphite metallic Comfort Class executive sedan in Yerevan Armenia facing Mount Ararat',
    ],
    [
      'suvs',
      'SUVs',
      'Standard Fleet',
      '[Editable Models: Mid-Size 4x4 Crossover / SUV]',
      '[Daily Rate Placeholder]',
      'Up to 5 Passengers',
      '4 Large Suitcases',
      'Automatic · AWD / 4WD',
      'Self-Drive · Private Driver',
      'Elevated ground clearance and confident all-wheel traction engineered for Armenia’s high mountain passes, Tsaghkadzor winter roads, and Syunik.',
      JSON.stringify([
        'All-wheel drive mountain capability',
        'Elevated panoramic seating posture',
        'Spacious cargo bay for family luggage',
      ]),
      '/src/assets/images/fleet_premium_suv_1795639435478.jpg',
      'All-wheel-drive SUV navigating a scenic Armenian highland mountain road',
    ],
    [
      'luxury-sedans',
      'Luxury Sedans',
      'Luxury Fleet',
      '[Editable Models: Executive Flagship Saloon]',
      '[VIP Rate Placeholder]',
      'Up to 3–4 Passengers',
      '3 Executive Suitcases',
      'Automatic',
      'Chauffeur Recommended · VIP Self-Drive',
      'Refined leather interiors, whisper-quiet acoustics, and distinguished presence for diplomatic visits, executive travel, weddings, and VIP airport arrivals.',
      JSON.stringify([
        'Executive rear cabin comfort & privacy glass',
        'Ideal for Zvartnots VIP arrivals & corporate hosting',
        'Dedicated chauffeur option available 24/7',
      ]),
      '/src/assets/images/fleet_luxury_sedan_1795639434586.jpg',
      'Obsidian black flagship luxury sedan outside a contemporary limestone pavilion',
    ],
    [
      'premium-suvs',
      'Premium SUVs',
      'Luxury Fleet',
      '[Editable Models: Flagship Full-Size Luxury SUV]',
      '[VIP Rate Placeholder]',
      'Up to 5–7 Passengers',
      '4–5 Suitcases',
      'Automatic · Intelligent AWD',
      'Chauffeur or Approved Self-Drive',
      'Combining flagship luxury appointments with rugged Caucasus capability—perfect for discerning families exploring Dilijan, Tatev, and Mount Ararat overlooks.',
      JSON.stringify([
        'Adaptive air suspension for mountain comfort',
        'Premium leather & multi-zone climate',
        'Available for multi-day private Armenia tours',
      ]),
      '/src/assets/images/hero_armenia_ararat_1795639433208.jpg',
      'Black flagship luxury SUV at an Armenia mountain overlook facing Mount Ararat',
    ],
    [
      'vans-minibuses',
      'Vans & Minibuses',
      'Luxury Fleet',
      '[Editable Models: Executive VIP Van / Tour Minibus]',
      '[Group Rate Placeholder]',
      '7 to 18 Passengers',
      'Full Group Luggage Capacity',
      'Automatic / Touring Manual',
      'Dedicated Private Driver Included',
      'Purpose-built executive vans and spacious tourist minibuses keeping extended families, delegation teams, and private tour groups traveling together in comfort.',
      JSON.stringify([
        'Dedicated luggage compartment for airport transfers',
        'Individual reclining seating & rear climate control',
        'Experienced Armenia chauffeur included',
      ]),
      '/src/assets/images/airport_vip_van_curbside_1796420255974.jpg',
      'Black executive Mercedes V-Class VIP passenger van waiting at airport arrivals terminal',
    ],
  ];

  for (const row of initialFleet) {
    insertFleet.run(...row, now);
  }
}

// Seed default site settings if empty
const settingsCountRow = db.prepare('SELECT COUNT(*) as count FROM site_settings').get() as { count: number };
if (settingsCountRow.count === 0) {
  const now = new Date().toISOString();
  const insertSetting = db.prepare(
    'INSERT OR IGNORE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)'
  );
  const initialSettings: Array<[string, string]> = [
    ['company_name', 'Prince Royal Travel Rental LLC'],
    ['phone_display', '+374 93 365598'],
    ['email', 'Mrtasleem786@gmail.com'],
    ['location', 'Yerevan, Armenia'],
    ['hours', 'Mon–Sun · 09:00–22:00'],
    ['hero_title', 'Travel & Private Car Service'],
    ['hero_subtitle', 'Explore the World with Comfort & Style'],
    [
      'hero_description',
      'Operating from Yerevan across Armenia and worldwide—delivering modern airport transfers, luxury & self-drive car rentals, custom holiday packages, and complete business setup support.',
    ],
    ['hero_image', '/src/assets/images/hero_armenia_ararat_suv_clean_1796756583883.jpg'],
    ['tiktok_url', 'https://www.tiktok.com/@mr.prince.khokhar?_r=1&_t=ZS-9Bl7aFx2MUh'],
    ['youtube_url', 'https://youtube.com/@princeroyaltravel?si=F9hKFOpApWvTCsXx'],
    ['facebook_url', 'https://www.facebook.com/'],
  ];
  for (const [k, v] of initialSettings) {
    insertSetting.run(k, v, now);
  }
}

// Upgrade default hero & fleet / package photos if they are still referencing superseded defaults
db.prepare("UPDATE site_settings SET value = '/src/assets/images/hero_armenia_ararat_suv_clean_1796756583883.jpg' WHERE key = 'hero_image' AND value IN ('/src/assets/images/hero_armenia_car_plane_balanced_1796421645176.jpg', '/src/assets/images/hero_royal_travel_vista_1796420252047.jpg', '/src/assets/images/hero_armenia_scenic_road_suv_1796421062209.jpg', '/src/assets/images/hero_royal_airliner_luxury_car_1796413169579.webp', '/src/assets/images/hero_royal_jet_luxury_car_1796411104229.webp', '/src/assets/images/hero_armenia_discovery_panorama_1796410449263.webp', '/assets/aistudio/Luxury_World_Tour_with_Hyundai_SUV_9f379a24.png', '/src/assets/images/hero_armenia_mercedes_ararat_1796145345629.jpg', '/assets/aistudio/image_1cba6ed4.png', '/src/assets/images/hero_airport_luxury_car_1795949277737.jpg', '/src/assets/images/hero_yerevan_twilight_1796114942918.jpg')").run();
db.prepare("UPDATE site_pages SET hero_image = '/src/assets/images/hero_armenia_ararat_suv_clean_1796756583883.jpg' WHERE slug = '/' AND hero_image IN ('/src/assets/images/hero_armenia_car_plane_balanced_1796421645176.jpg', '/src/assets/images/hero_royal_travel_vista_1796420252047.jpg', '/src/assets/images/hero_armenia_scenic_road_suv_1796421062209.jpg', '/src/assets/images/hero_royal_airliner_luxury_car_1796413169579.webp', '/src/assets/images/hero_royal_jet_luxury_car_1796411104229.webp', '/src/assets/images/hero_armenia_discovery_panorama_1796410449263.webp', '/assets/aistudio/Luxury_World_Tour_with_Hyundai_SUV_9f379a24.png', '/src/assets/images/hero_armenia_mercedes_ararat_1796145345629.jpg', '/assets/aistudio/image_1cba6ed4.png', '/src/assets/images/hero_airport_luxury_car_1795949277737.jpg', '/src/assets/images/hero_yerevan_twilight_1796114942918.jpg')").run();
db.prepare("UPDATE site_pages SET hero_image = '/src/assets/images/luxury_touring_car_yerevan_1796420255204.jpg' WHERE slug = '/car-rental' AND hero_image = '/src/assets/images/fleet_comfort_sedan_1796114941911.jpg'").run();
db.prepare("UPDATE site_pages SET hero_image = '/src/assets/images/armenia_alpine_hotel_vista_1796420255978.jpg' WHERE slug = '/armenia-tour-packages' AND hero_image = '/src/assets/images/dest_tsaghkadzor_alpine_1796114941695.jpg'").run();
db.prepare("UPDATE fleet_listings SET image_url = '/src/assets/images/airport_vip_van_curbside_1796420255974.jpg' WHERE id = 'vans-minibuses' AND image_url = '/src/assets/images/service_vip_transfer_1795639435975.jpg'").run();
db.prepare("UPDATE fleet_listings SET image_url = '/src/assets/images/fleet_comfort_sedan_1796114941911.jpg' WHERE id = 'comfort-cars' AND image_url = '/src/assets/images/fleet_luxury_sedan_1795639434586.jpg'").run();
db.prepare("UPDATE site_services SET image_url = '/src/assets/images/halal_dining_luxury_1796114943166.jpg' WHERE slug = 'halal-food' AND image_url = '/src/assets/images/halal_food_armenia_1795949941831.jpg'").run();

// Align website pages to the core pages architecture (including About Us)
{
  const now = new Date().toISOString();
  const insertPage = db.prepare(`
    INSERT OR IGNORE INTO site_pages (
      slug, name, hero_title, hero_subtitle, hero_image, seo_title, meta_description, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const corePages: Array<[string, string, string, string, string, string, string]> = [
    [
      '/',
      '1. Home',
      'Travel More... Live Better...',
      'Prince Royal Travel Rental LLC — Luxury & economy car rental, 24/7 EVN airport transfers, Armenia tours, worldwide holiday packages, Halal dining coordination, and business setup from Yerevan.',
      '/src/assets/images/hero_armenia_ararat_suv_clean_1796756583883.jpg',
      'Prince Royal Travel Rental LLC | Yerevan, Armenia — Car Rental, Tours & Travel Desk',
      'Official website of Prince Royal Travel Rental LLC in Yerevan, Armenia. Reserve luxury & economy rental cars, Zvartnots Airport (EVN) transfers, Armenia tour packages, Halal dining coordination, and business setup support.',
    ],
    [
      '/about-us',
      '2. About Us',
      'About Prince Royal Travel',
      'Your direct Yerevan travel, car rental, private tour, Halal dining, and Armenia business support partner—built around reliability, clear pricing, and personal hospitality.',
      '/src/assets/images/dest_yerevan_cascade_1795639432939.jpg',
      'About Us | Prince Royal Travel Rental LLC — Yerevan, Armenia',
      'Meet Prince Royal Travel Rental LLC in Yerevan, Armenia. Direct luxury & economy car rentals, 24/7 EVN airport transfers, private Armenia tours, Halal dining coordination, and business setup support.',
    ],
    [
      '/car-rental',
      '3. Rental Car Services',
      'Rental Car Services in Armenia',
      'Economy cars, comfort sedans, 4x4 SUVs, luxury flagship vehicles, VIP vans, self-drive & private chauffeur hire with direct delivery to Zvartnots Airport (EVN) and Yerevan hotels.',
      '/src/assets/images/luxury_touring_car_yerevan_1796420255204.jpg',
      'Rental Car Services in Armenia | Economy, SUV & Luxury Fleet — Prince Royal Travel',
      'Hire Economy, Comfort, 4x4 SUV, Luxury Sedan, or VIP Van in Yerevan, Armenia. Flexible self-drive, chauffeur-driven, and long-term monthly rental quotes in USD, AMD, EUR, or GBP.',
    ],
    [
      '/armenia-tours',
      '4. Armenia Travel & Tours',
      'Armenia Travel & Tours',
      'Private Yerevan city tours, mountain & nature excursions, cultural monastery routes, airport transfers, hotel & flight bookings, and visa guidance across Armenia.',
      '/src/assets/images/dest_geghard_monastery_1796114940909.jpg',
      'Armenia Travel & Tours | Yerevan, Sevan, Garni, Geghard, Dilijan, Tsaghkadzor & Tatev',
      'Explore Yerevan, Lake Sevan, Garni Temple, Geghard Monastery, Dilijan, Tsaghkadzor, and Tatev Monastery with private drivers, airport pickup (EVN), and full travel assistance.',
    ],
    [
      '/armenia-tour-packages',
      '5. Armenia Tour Packages',
      'Armenia Tour Packages',
      'Holiday, family, couple, honeymoon, weekend, and custom multi-day Armenia tour packages plus coordinated worldwide travel itineraries tailored from Yerevan.',
      '/src/assets/images/armenia_alpine_hotel_vista_1796420255978.jpg',
      'Armenia Tour Packages | Family, Honeymoon, Private & Multi-Day Holidays',
      'Custom Armenia holiday packages including family itineraries, couple getaways, private guided tours, and worldwide travel planning with transparent multi-currency quote requests.',
    ],
    [
      '/halal-food-business',
      '6. Halal Food & Business Services',
      'Halal Food & Business Services in Armenia',
      'Trusted Halal dining coordination across Yerevan & sightseeing routes paired with Armenia business setup, company formation consultancy, and local executive support.',
      '/src/assets/images/halal_dining_luxury_1796114943166.jpg',
      'Halal Food & Business Setup in Armenia | Prince Royal Travel Rental LLC',
      'Halal restaurant guidance and meal coordination in Yerevan alongside company formation, business consultancy, and local support in Armenia.',
    ],
  ];

  // Clean up superseded pre-redesign page rows while keeping all core pages including About Us
  db.prepare(
    "DELETE FROM site_pages WHERE slug NOT IN ('/', '/about-us', '/car-rental', '/armenia-tours', '/armenia-tour-packages', '/halal-food-business')"
  ).run();

  for (const row of corePages) {
    insertPage.run(...row, now);
  }
}

// Keep block structure compatible without re-seeding legacy 11 pages
const pagesCountRow = db.prepare('SELECT COUNT(*) as count FROM site_pages').get() as { count: number };
if (pagesCountRow.count === -1) {
  const now = new Date().toISOString();
  const insertPage = db.prepare(`
    INSERT OR IGNORE INTO site_pages (
      slug, name, hero_title, hero_subtitle, hero_image, seo_title, meta_description, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const initialPages: Array<[string, string, string, string, string, string, string]> = [
    [
      '/',
      'Home Page',
      'Travel & Private Car Service',
      'Explore the World with Comfort & Style',
      '/src/assets/images/hero_airport_luxury_car_1795949277737.jpg',
      'Prince Royal Travel Rental LLC | Travel, Private Car Service & Business Setup in Yerevan, Armenia',
      'Prince Royal Travel Rental LLC in Yerevan, Armenia — Luxury car rentals, private transfers, airport pickup & drop, worldwide travel packages, sightseeing tours, and business setup.',
    ],
    [
      '/about-us',
      'About Us',
      'About Prince Royal Travel',
      'Dedicated transportation, curated sightseeing, and personalized travel assistance designed for international visitors exploring Armenia.',
      '/src/assets/images/dest_yerevan_cascade_1795639432939.jpg',
      'About Us | Prince Royal Travel & Luxury Car Rental',
      'Learn about Prince Royal Travel in Armenia, our car rental fleet, private driver services, airport transfers, and bespoke travel assistance for international guests.',
    ],
    [
      '/our-services',
      'Our Services',
      'Our Complete Armenia Travel, Fleet & Business Services',
      'Fifteen tailored ground transport, global travel, sightseeing, Halal dining, and business setup services designed for comfort, clarity, and reliability in Yerevan, Armenia & beyond.',
      '/src/assets/images/dest_garni_geghard_1795639433855.jpg',
      'Our Services | Armenia Car Rental, Tours, Transfers & Travel Support',
      'Explore all travel and transportation services in Armenia: car rental, luxury vehicles, airport transfers, private drivers, tour packages, hotels, flights, and visa guidance.',
    ],
    [
      '/armenia-tour-packages',
      'Armenia Tour Packages',
      'Armenia Tour Packages',
      'Discover unforgettable Armenia tour packages featuring historic landmarks, breathtaking mountains, beautiful lakes, cultural attractions, and exciting sightseeing experiences.',
      '/src/assets/images/hero_armenia_ararat_1795639433208.jpg',
      "Armenia Tour Packages | Discover Armenia's Beauty",
      'Discover unforgettable Armenia tour packages featuring Yerevan, Lake Sevan, Garni Temple, Geghard Monastery, Dilijan, Khor Virap, and Tatev Monastery.',
    ],
    [
      '/car-rental',
      'Car Rental',
      'Car Rental in Armenia',
      'Discover convenient car rental services in Armenia and explore the country at your own pace. Choose from comfortable, reliable, and modern vehicles for city travel, business trips, family holidays, and sightseeing adventures.',
      '/src/assets/images/fleet_premium_suv_1795639435478.jpg',
      'Car Rental in Armenia | Affordable & Reliable Vehicle Hire',
      'Discover convenient car rental services in Armenia. Modern economy cars, comfort sedans, SUVs, luxury vehicles, and group vans for self-drive or chauffeur hire.',
    ],
    [
      '/luxury-car-rental',
      'Luxury Car Rental',
      'Luxury Car Rental in Armenia',
      'Experience Armenia in style with premium luxury car rental services. Choose elegant vehicles for business travel, special occasions, VIP transportation, and luxury holidays.',
      '/src/assets/images/fleet_luxury_sedan_1795639434586.jpg',
      'Luxury Car Rental in Armenia | Premium Travel Experience',
      'Experience Armenia in style with luxury car rental. Flagship sedans, premium SUVs, and VIP vans with optional private chauffeur in Yerevan and across Armenia.',
    ],
    [
      '/airport-transfers',
      'Airport Transfers',
      'Armenia Airport Transfers',
      'Enjoy convenient airport pickup and drop-off services in Armenia. Arrange comfortable transportation between Zvartnots International Airport (EVN), hotels, city destinations, and popular resorts.',
      '/src/assets/images/service_vip_transfer_1795639435975.jpg',
      'Armenia Airport Transfers | Airport Pickup & Drop Service',
      'Book reliable airport transfers in Armenia at Zvartnots (EVN) and Shirak (LWN). Private sedans, luxury SUVs, and VIP vans to Yerevan hotels and resorts.',
    ],
    [
      '/hotel-booking',
      'Hotel Booking',
      'Hotel Booking in Armenia',
      'Find comfortable accommodation in Armenia with convenient hotel booking assistance. Explore hotels, resorts, and accommodation options for business trips, family holidays, and tourism.',
      '/src/assets/images/dest_yerevan_cascade_1795639432939.jpg',
      'Hotel Booking in Armenia | Find Your Perfect Stay',
      'Find comfortable accommodation in Armenia with hotel booking assistance across Yerevan, Lake Sevan, Dilijan, and Tsaghkadzor resorts.',
    ],
    [
      '/flight-booking',
      'Flight Booking',
      'Flight Ticket Booking & Armenia Air Travel Assistance',
      'Plan your journey with convenient flight ticket booking assistance. Get support with travel planning, flight options, and reservations for your next trip to or from Armenia.',
      '/src/assets/images/hero_armenia_ararat_1795639433208.jpg',
      'Flight Ticket Booking | Armenia Travel Assistance',
      'Plan your trip to or from Yerevan, Armenia with convenient flight ticket booking assistance for UK, Europe, Middle East, and international routes.',
    ],
    [
      '/visa-assistance',
      'Visa Assistance',
      'Armenia Visa Assistance & Documentation Support',
      'Get helpful travel documentation and visa assistance for your Armenia journey. Receive guidance regarding visa requirements, application information, and essential travel documents.',
      '/src/assets/images/dest_tatev_monastery_1795639434272.jpg',
      'Armenia Visa Assistance | Travel Documentation Support',
      'Helpful travel documentation and Armenia visa assistance. Guidance on entry requirements, supporting travel itineraries, and application preparation.',
    ],
    [
      '/contact-us',
      'Contact Us',
      'Contact Our Armenia Travel Team',
      'Reach our reservations desk directly by phone, WhatsApp, or the inquiry form below for car rentals, airport transfers, custom tours, hotels, and travel assistance.',
      '/src/assets/images/dest_yerevan_cascade_1795639432939.jpg',
      'Contact Us | Armenia Travel & Car Rental Reservations',
      'Contact our Armenia travel and car rental team by phone (+374 93 365598), WhatsApp, or online quote form for tours, luxury cars, and airport transfers.',
    ],
  ];
  for (const row of initialPages) {
    insertPage.run(...row, now);
  }
}

// Seed default 15 services if empty
const servicesCountRow = db.prepare('SELECT COUNT(*) as count FROM site_services').get() as { count: number };
if (servicesCountRow.count === 0) {
  const now = new Date().toISOString();
  const insertService = db.prepare(`
    INSERT OR IGNORE INTO site_services (
      slug, number, short_name, h1, category, seo_lead, cta_label,
      image_url, image_alt, seo_title, meta_description, is_active, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
  `);
  const initialServices: Array<[string, string, string, string, string, string, string, string, string, string, string]> = [
    [
      'car-rental',
      '01',
      'Private Car Rental',
      'Car Rental in Armenia',
      'Car & Mobility',
      'Explore Yerevan and Armenia’s scenic mountain routes in modern, inspected vehicles tailored for city drives, family trips, and business itineraries.',
      'Book Car Rental',
      '/src/assets/images/fleet_economy_car_1795720127647.jpg',
      'Modern silver compact car ready for city rental in Yerevan, Armenia',
      'Car Rental in Armenia | Prince Royal Travel Rental LLC',
      'Reliable daily and weekly car rental in Yerevan, Armenia. Clean economy cars, comfort sedans, 4x4 SUVs, and VIP vehicles with flexible pickup.',
    ],
    [
      'sports-bike-rental',
      '02',
      'Sports Bike Rental',
      'Sports Bike Rental in Armenia',
      'Car & Mobility',
      'Experience Armenia’s open canyon highways and Yerevan boulevards on modern, precision-maintained sports motorcycles.',
      'Reserve Sports Bike',
      '/src/assets/images/service_sports_bike_1795720127318.jpg',
      'High-performance dark navy and gold sports motorcycle in Yerevan',
      'Sports Bike Rental in Armenia | Prince Royal Travel Rental LLC',
      'High-performance sports bike rental in Yerevan, Armenia for city boulevards and scenic Caucasus mountain passes.',
    ],
    [
      'airport-pickup-drop',
      '03',
      'Airport Pickup & Drop',
      'Airport Pickup & Drop (EVN)',
      'Tours & Transfers',
      'Punctual 24/7 private transfers connecting Zvartnots International Airport (EVN) and Shirak Airport with Yerevan hotels, resorts, and business venues.',
      'Book Airport Transfer',
      '/src/assets/images/airport_sunset_jetliner_1795949279284.jpg',
      'Jetliner rising over sunset runway representing 24/7 Airport Pickup and Drop',
      'Yerevan Airport Pickup & Drop | Prince Royal Travel Rental LLC',
      '24/7 Zvartnots International Airport (EVN) pickup and drop-off transfers in Yerevan and across Armenia with flight monitoring.',
    ],
    [
      'luxury-car-rental',
      '04',
      'Luxury Car Rental',
      'Luxury Car Rental in Armenia',
      'Car & Mobility',
      'Travel in refined executive style with our luxury sedans, flagship SUVs, and VIP group vans for diplomatic visits, weddings, and scenic Caucasus tours.',
      'Reserve Luxury Car',
      '/src/assets/images/fleet_luxury_sedan_1795639434586.jpg',
      'Black flagship luxury sedan parked outside modern limestone pavilion',
      'Luxury Car Rental Armenia | Executive Sedans & SUVs',
      'Reserve flagship luxury sedans, premium SUVs, and VIP vans in Yerevan, Armenia with optional private chauffeur.',
    ],
    [
      'private-driver-service',
      '05',
      'Private Car & Driver Service',
      'Private Driver Service in Armenia',
      'Tours & Transfers',
      'Relax on every mountain pass and city schedule with a dedicated local driver who knows Armenia’s roads, landmarks, and hospitality standards.',
      'Hire Private Driver',
      '/src/assets/images/service_vip_transfer_1795639435975.jpg',
      'Executive black tour van and professional private chauffeur in tailored suit',
      'Private Driver Service in Armenia | Chauffeur Hire Yerevan',
      'Hire a courteous, experienced private driver with modern car, SUV, or minivan in Yerevan and across Armenia.',
    ],
    [
      'armenia-tour-packages',
      '06',
      'Armenia Tour Packages',
      'Armenia Tour Packages',
      'Tours & Transfers',
      'Discover Armenia’s ancient monasteries, alpine lakes, snow-dusted Mount Ararat vistas, and vibrant Yerevan culture through bespoke private tour packages.',
      'Book Tour Package',
      '/src/assets/images/hero_armenia_ararat_1795639433208.jpg',
      'Snow-capped Mount Ararat overlooking Armenian hills and black SUV',
      'Armenia Tour Packages | Yerevan, Sevan, Garni & Tatev',
      'Custom private Armenia holiday & sightseeing tour packages covering Yerevan, Lake Sevan, Garni Temple, Geghard, Dilijan, and Tatev.',
    ],
    [
      'sightseeing-tours',
      '07',
      'Best Tour Places & Sightseeing',
      'Best Tour Places & Sightseeing',
      'Tours & Transfers',
      'Enjoy curated day trips from Yerevan to Armenia’s most photographed UNESCO monasteries, canyon viewpoints, and turquoise highland lakes.',
      'Book Sightseeing Tour',
      '/src/assets/images/dest_garni_geghard_1795639433855.jpg',
      'Classical Greco-Roman columns of Garni Temple above Azat Gorge in Armenia',
      'Armenia Sightseeing Tours | Day Trips from Yerevan',
      'Day sightseeing excursions from Yerevan to Garni Temple, Geghard Monastery, Lake Sevan, Khor Virap, Dilijan, and Wings of Tatev.',
    ],
    [
      'hotel-booking',
      '08',
      'Hotel & Resort Booking',
      'Hotel Booking in Armenia',
      'Travel Concierge',
      'Receive vetted hotel and resort recommendations matched to your preferred neighborhood, family room setup, and budget in Yerevan and across Armenia.',
      'Request Hotel Assistance',
      '/src/assets/images/dest_yerevan_cascade_1795639432939.jpg',
      'Illuminated Yerevan city skyline and Cascade district facing Mount Ararat',
      'Hotel Booking in Yerevan & Armenia | Prince Royal Travel',
      'Hotel reservation assistance in central Yerevan, Lake Sevan resorts, Dilijan forest retreats, and Tsaghkadzor ski hotels.',
    ],
    [
      'flight-ticket-booking',
      '09',
      'Flight Ticket Booking',
      'Flight Ticket Booking & Assistance',
      'Travel Concierge',
      'Coordinate convenient flight connections into Zvartnots International Airport (EVN) and outbound international itineraries tailored to your schedule.',
      'Inquire About Flights',
      '/src/assets/images/airport_sunset_jetliner_1795949279284.jpg',
      'Commercial passenger jet ascending at sunset for worldwide flight bookings',
      'Flight Ticket Booking | Prince Royal Travel Rental LLC',
      'Flight itinerary planning and ticket booking support connecting Yerevan (EVN) with Dubai, Europe, Middle East, and worldwide destinations.',
    ],
    [
      'visa-assistance',
      '10',
      'Visa & Travel Assistance',
      'Visa & Travel Documentation Support',
      'Travel Concierge',
      'Navigate travel documentation, itinerary confirmations, and visa file preparation with attentive step-by-step guidance from our Yerevan travel desk.',
      'Request Visa Support',
      '/src/assets/images/dest_tatev_monastery_1795639434272.jpg',
      'Scenic Armenian highland canyon and Tatev Monastery',
      'Visa & Travel Assistance Armenia | Prince Royal Travel',
      'Guidance and documentation coordination for Armenia entry requirements, hotel confirmations, and outbound travel paperwork.',
    ],
    [
      'long-term-car-rental',
      '11',
      'Long-Term Car Rental',
      'Long-Term Car Rental in Armenia',
      'Car & Mobility',
      'Enjoy discounted monthly rates, scheduled maintenance support, and dependable vehicles tailored for extended stays and business assignments in Yerevan.',
      'Request Monthly Quote',
      '/src/assets/images/fleet_premium_suv_1795639435478.jpg',
      'All-wheel drive SUV on highland road available for monthly lease in Armenia',
      'Monthly & Long-Term Car Rental Yerevan | Prince Royal Travel',
      'Flexible monthly and extended car rental plans in Yerevan for expats, corporate teams, founders, and extended stays.',
    ],
    [
      'self-drive-car-rental',
      '12',
      'Self-Drive Car Rental',
      'Self-Drive Car Rental in Armenia',
      'Car & Mobility',
      'Take the wheel and explore Armenia on your own schedule with clean, reliable economy cars, comfort sedans, and mountain-ready SUVs.',
      'Book Self-Drive Car',
      '/src/assets/images/dest_lake_sevan_1795639433592.jpg',
      'Lake Sevan alpine shoreline highway in Armenia',
      'Self-Drive Car Rental Yerevan | Prince Royal Travel',
      'Independent self-drive car rentals in Yerevan, Armenia. Explore Lake Sevan, Dilijan, and Garni on your own timetable.',
    ],
    [
      'travel-packages-worldwide',
      '13',
      'Travel Packages Worldwide',
      'Travel Packages Worldwide',
      'Travel Concierge',
      'Plan seamless international holidays worldwide with coordinated flight schedules, vetted hotels, airport pickups, and memorable sightseeing experiences.',
      'Plan Worldwide Trip',
      '/src/assets/images/worldwide_travel_landmarks_1795949279315.jpg',
      'Iconic worldwide landmarks including Eiffel Tower, Big Ben, and Colosseum',
      'Travel Packages Worldwide | Prince Royal Travel Rental LLC',
      'Tailored international holiday packages worldwide—flights, hotels, transfers, and curated sightseeing across Dubai, Europe, and global destinations.',
    ],
    [
      'business-setup',
      '14',
      'Business Setup & Consultancy',
      'Business Setup in Armenia & Beyond',
      'Travel Concierge',
      'Start your business in Armenia & beyond with structured company formation guidance, practical business consultancy, and dedicated local Yerevan support.',
      'Book Business Consultation',
      '/src/assets/images/business_setup_armenia_1795949279892.jpg',
      'Executive handshake overlooking Yerevan skyline for Armenia business setup',
      'Business Setup & Company Formation in Armenia | Prince Royal Travel',
      'Start your business in Armenia & beyond with company formation coordination, business consultancy, local Yerevan support, and executive mobility.',
    ],
    [
      'halal-food',
      '15',
      'Halal Food',
      'Halal Food & Dining in Armenia',
      'Travel Concierge',
      'Travel across Yerevan and Armenia comfortably with reliable Halal dining recommendations, group meal coordination, and tour-route restaurant planning.',
      'Request Halal Dining',
      '/src/assets/images/halal_dining_luxury_1796114943166.jpg',
      'Upscale Halal dinner table with saffron rice, charcoal lamb skewers, and warm artisan bread',
      'Halal Food & Dining Coordination in Yerevan, Armenia | Prince Royal Travel',
      'Trusted Halal food options, Halal restaurants in Yerevan, and tour meal planning for Muslim travelers and families visiting Armenia.',
    ],
  ];
  for (const row of initialServices) {
    insertService.run(...row, now);
  }
}

export function writeAuditLog(params: {
  actor: string;
  action: string;
  targetType: string;
  targetId?: string;
  details?: string;
  ipAddress?: string;
}): void {
  db.prepare(
    `INSERT INTO audit_logs (actor, action, target_type, target_id, details, ip_address, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    params.actor.slice(0, 80),
    params.action.slice(0, 80),
    params.targetType.slice(0, 60),
    (params.targetId || '').slice(0, 80),
    (params.details || '').slice(0, 300),
    (params.ipAddress || '').slice(0, 64),
    new Date().toISOString()
  );
}
