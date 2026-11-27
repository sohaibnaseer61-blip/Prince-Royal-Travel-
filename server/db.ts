import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = path.resolve(process.cwd(), 'data');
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
`);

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
      '/src/assets/images/fleet_luxury_sedan_1795639434586.jpg',
      'Modern touring sedan positioned outside contemporary stone architecture for Armenia travel',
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
      '/src/assets/images/service_vip_transfer_1795639435975.jpg',
      'Black executive VIP tour minivan with private chauffeur in tailored suit',
    ],
  ];

  for (const row of initialFleet) {
    insertFleet.run(...row, now);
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
