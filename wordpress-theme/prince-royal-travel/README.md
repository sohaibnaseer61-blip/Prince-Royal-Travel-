# Prince Royal Travel Rental LLC — WordPress & Elementor Theme Package

Official custom modular WordPress theme & Elementor widget kit matching **Prince Royal Travel Rental LLC** (`Yerevan, Armenia`, `Travel More... Live Better...`).

## Brand Palette & Fonts
- **Royal Navy Blue:** `#071B3A`
- **Luxury Gold:** `#C9A24A`
- **Pure White:** `#FFFFFF`
- **Dark Charcoal:** `#151515`
- **Soft Light Grey:** `#F5F6F8`
- **Typography:** `Playfair Display` (Headings) & `Plus Jakarta Sans` (Body)

## Installation Steps
1. Upload and install this ZIP in **WordPress Admin → Appearance → Themes → Add New → Upload Theme**, then click **Activate**.
2. Install & activate the **Elementor** plugin (free version is supported).
3. Open **Appearance → Customize → Prince Royal Brand & Contacts** to upload your circular crest logo and verify WhatsApp (`+374 93 365598`), reservation email (`Mrtasleem786@gmail.com`), social links, and optional Google Maps API Key.
4. Create the **5 Main Pages** in WordPress Pages:
   - `Home` (assign as Static Front Page under Settings → Reading)
   - `Rental Car Services` (`/car-rental`)
   - `Armenia Travel & Tours` (`/armenia-tours`)
   - `Armenia Tour Packages` (`/armenia-tour-packages`)
   - `Halal Food & Business Services` (`/halal-food-business`)
5. Import each JSON file from `/elementor-templates/` via **Elementor → Templates → Saved Templates → Import Templates** and insert into its matching page.
6. Assign your 5 pages to **Appearance → Menus** (`Primary 5-Page Header Menu` and `Footer Navigation Menu`).

## Included Modular Elementor PHP Widgets
Located under `inc/widgets/` and registered automatically in Elementor category **Prince Royal Travel**:
1. `pr_hero_widget` — Hero banner with dark navy gradient overlay & WhatsApp/CTA buttons
2. `pr_services_widget` — Repeater cards for Services & Concierge offerings
3. `pr_fleet_widget` — Rental Car Categories with editable placeholders + USD/AMD/EUR/GBP live conversion
4. `pr_armenia_destinations_widget` — Pre-seeded Armenia sightseeing grid (Yerevan, Lake Sevan, Garni, Geghard, Dilijan, Tsaghkadzor, Tatev)
5. `pr_tour_packages_widget` — Holiday, Family, Couple, Private, and Worldwide tour packages grid
6. `pr_halal_business_widget` — Halal Food & Armenia Business Setup split cards
7. `pr_booking_currency_widget` — Interactive WP REST (`/wp-json/prince-royal/v1/inquiry`) + WhatsApp booking form with Currency (`USD`, `AMD`, `EUR`, `GBP`) & Payment Preference selector
8. `pr_yerevan_map_widget` — Interactive Google Map / Yerevan Operations Desk block
