import { IMAGES } from './siteConfig';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  shortName: string;
  h1: string;
  category: 'Car & Mobility' | 'Tours & Transfers' | 'Travel Concierge';
  seoTitle: string;
  metaDescription: string;
  seoLead: string;
  extendedCopy: string[];
  highlights: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  relatedSlugs: string[];
  faqs: ServiceFaq[];
  disclaimer?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'svc-01',
    number: '01',
    slug: 'car-rental',
    shortName: 'Private Car Rental',
    h1: 'Car Rental in Armenia',
    category: 'Car & Mobility',
    seoTitle: 'Car Rental in Armenia | Prince Royal Travel Rental LLC',
    metaDescription:
      'Reliable daily and weekly car rental in Yerevan, Armenia. Clean economy cars, comfort sedans, 4x4 SUVs, and VIP vehicles with flexible pickup.',
    seoLead:
      'Explore Yerevan and Armenia’s scenic mountain routes in modern, inspected vehicles tailored for city drives, family trips, and business itineraries.',
    extendedCopy: [
      'Prince Royal Travel Rental LLC maintains a versatile fleet ranging from fuel-efficient city hatchbacks to spacious 4x4 SUVs ready for Dilijan, Lake Sevan, and Tatev highways.',
      'Choose direct delivery to Zvartnots International Airport (EVN), central Yerevan hotels, or pair your vehicle with a dedicated local driver.',
    ],
    highlights: [
      'Direct delivery to Zvartnots Airport (EVN) & Yerevan hotels',
      'Self-drive and chauffeur options across all categories',
      'Transparent multi-currency quotes in USD, AMD, EUR, and GBP',
    ],
    ctaLabel: 'Book Car Rental',
    image: IMAGES.economyCar,
    imageAlt: 'Modern silver compact car ready for city rental in Yerevan, Armenia',
    relatedSlugs: ['luxury-car-rental', 'self-drive-car-rental', 'airport-pickup-drop'],
    faqs: [
      {
        question: 'Can my rental car be delivered to Zvartnots Airport (EVN)?',
        answer: 'Yes. We offer 24/7 vehicle delivery and pickup at Zvartnots International Airport or central Yerevan addresses.',
      },
      {
        question: 'What currencies can I request a rental quote in?',
        answer: 'Quotes and invoices can be requested in USD, AMD, EUR, or GBP with arrival or invoice settlement options.',
      },
    ],
  },
  {
    id: 'svc-02',
    number: '02',
    slug: 'sports-bike-rental',
    shortName: 'Sports Bike Rental',
    h1: 'Sports Bike Rental in Armenia',
    category: 'Car & Mobility',
    seoTitle: 'Sports Bike Rental in Armenia | Prince Royal Travel Rental LLC',
    metaDescription:
      'High-performance sports bike rental in Yerevan, Armenia for city boulevards and scenic Caucasus mountain passes.',
    seoLead:
      'Experience Armenia’s open canyon highways and Yerevan boulevards on modern, precision-maintained sports motorcycles.',
    extendedCopy: [
      'Ideal for licensed riders seeking exhilarating rides toward Sevan, Dilijan, and dramatic southern mountain roads.',
      'Share your preferred dates and license class with our Yerevan team to confirm availability.',
    ],
    highlights: [
      'Pre-ride inspection and safety briefing included',
      'Flexible daily or weekend booking requests',
      'Protective helmet options available upon request',
    ],
    ctaLabel: 'Reserve Sports Bike',
    image: IMAGES.sportsBike,
    imageAlt: 'High-performance dark navy and gold sports motorcycle in Yerevan',
    relatedSlugs: ['car-rental', 'self-drive-car-rental', 'sightseeing-tours'],
    faqs: [
      {
        question: 'What is required for sports bike hire in Armenia?',
        answer: 'A valid motorcycle driving license matching the engine category and identification are required upon handover.',
      },
    ],
  },
  {
    id: 'svc-03',
    number: '03',
    slug: 'airport-pickup-drop',
    shortName: 'Airport Pickup & Drop',
    h1: 'Airport Pickup & Drop (EVN)',
    category: 'Tours & Transfers',
    seoTitle: 'Yerevan Airport Pickup & Drop | Prince Royal Travel Rental LLC',
    metaDescription:
      '24/7 Zvartnots International Airport (EVN) pickup and drop-off transfers in Yerevan and across Armenia with flight monitoring.',
    seoLead:
      'Punctual 24/7 private transfers connecting Zvartnots International Airport (EVN) and Shirak Airport with Yerevan hotels, resorts, and business venues.',
    extendedCopy: [
      'Touch down relaxed knowing your driver is waiting at arrivals with name signage and live flight monitoring—even on late-night or delayed landings.',
      'Direct private rides cover central Yerevan, Lake Sevan, Dilijan, Tsaghkadzor, and Gyumri.',
    ],
    highlights: [
      '24/7 coverage at Zvartnots (EVN) and Shirak (LWN)',
      'Live flight tracking with punctual terminal meet-and-greet',
      'Private sedans, SUVs, and spacious group vans',
    ],
    ctaLabel: 'Book Airport Transfer',
    image: IMAGES.airportSunset,
    imageAlt: 'Jetliner rising over sunset runway representing 24/7 Airport Pickup and Drop',
    relatedSlugs: ['private-driver-service', 'luxury-car-rental', 'hotel-booking'],
    faqs: [
      {
        question: 'Does my driver wait if my flight to EVN is delayed?',
        answer: 'Yes. Share your flight number during booking so our dispatch tracks arrival times automatically.',
      },
    ],
  },
  {
    id: 'svc-04',
    number: '04',
    slug: 'luxury-car-rental',
    shortName: 'Luxury Car Rental',
    h1: 'Luxury Car Rental in Armenia',
    category: 'Car & Mobility',
    seoTitle: 'Luxury Car Rental Armenia | Executive Sedans & SUVs',
    metaDescription:
      'Reserve flagship luxury sedans, premium SUVs, and VIP vans in Yerevan, Armenia with optional private chauffeur.',
    seoLead:
      'Travel in refined executive style with our luxury sedans, flagship SUVs, and VIP group vans for diplomatic visits, weddings, and scenic Caucasus tours.',
    extendedCopy: [
      'Arriving in Yerevan for high-level meetings or a memorable family holiday deserves elevated comfort and prestige.',
      'Select VIP self-drive or pair with an experienced local chauffeur dressed professionally for executive travel.',
    ],
    highlights: [
      'Executive sedans, full-size luxury SUVs & VIP group vans',
      '24/7 Zvartnots VIP airport meet-and-greet delivery',
      'Custom quotes in USD, AMD, EUR, or GBP',
    ],
    ctaLabel: 'Reserve Luxury Car',
    image: IMAGES.luxurySedan,
    imageAlt: 'Black flagship luxury sedan parked outside modern limestone pavilion',
    relatedSlugs: ['private-driver-service', 'airport-pickup-drop', 'business-setup'],
    faqs: [
      {
        question: 'Are luxury vehicles available with a private chauffeur?',
        answer: 'Yes. Both chauffeur-driven VIP hire and approved self-drive plans are coordinated in Yerevan.',
      },
    ],
  },
  {
    id: 'svc-05',
    number: '05',
    slug: 'private-driver-service',
    shortName: 'Private Car & Driver Service',
    h1: 'Private Driver Service in Armenia',
    category: 'Tours & Transfers',
    seoTitle: 'Private Driver Service in Armenia | Chauffeur Hire Yerevan',
    metaDescription:
      'Hire a courteous, experienced private driver with modern car, SUV, or minivan in Yerevan and across Armenia.',
    seoLead:
      'Relax on every mountain pass and city schedule with a dedicated local driver who knows Armenia’s roads, landmarks, and hospitality standards.',
    extendedCopy: [
      'Ideal for families, tourists unfamiliar with Caucasus mountain highways, and executives managing multi-stop Yerevan days.',
      'Combine daily chauffeur service seamlessly with Garni, Geghard, Sevan, Dilijan, and Tatev routes.',
    ],
    highlights: [
      'Courteous English/Russian/Armenian coordinating support',
      'Flexible daily hours or full multi-day touring',
      'Door-to-door pickup at hotels, offices & landmarks',
    ],
    ctaLabel: 'Hire Private Driver',
    image: IMAGES.vipTransfer,
    imageAlt: 'Executive black tour van and professional private chauffeur in tailored suit',
    relatedSlugs: ['sightseeing-tours', 'armenia-tour-packages', 'luxury-car-rental'],
    faqs: [
      {
        question: 'Can I keep the same private driver for my entire Armenia trip?',
        answer: 'Yes. Multi-day private itineraries assign a dedicated driver and vehicle to your party.',
      },
    ],
  },
  {
    id: 'svc-06',
    number: '06',
    slug: 'armenia-tour-packages',
    shortName: 'Armenia Tour Packages',
    h1: 'Armenia Tour Packages',
    category: 'Tours & Transfers',
    seoTitle: 'Armenia Tour Packages | Yerevan, Sevan, Garni & Tatev',
    metaDescription:
      'Custom private Armenia holiday & sightseeing tour packages covering Yerevan, Lake Sevan, Garni Temple, Geghard, Dilijan, and Tatev.',
    seoLead:
      'Discover Armenia’s ancient monasteries, alpine lakes, snow-dusted Mount Ararat vistas, and vibrant Yerevan culture through bespoke private tour packages.',
    extendedCopy: [
      'Every holiday package can be adapted for family travel, couples & honeymooners, weekend escapes, or extended exploration.',
      'Integrate hotel recommendations, Zvartnots Airport transfers, and Halal dining seamlessly.',
    ],
    highlights: [
      'Private itineraries across Armenia’s top cultural & natural wonders',
      'Flexible day counts matched to your arrival and return flights',
      'Direct Yerevan dispatch support throughout your stay',
    ],
    ctaLabel: 'Book Tour Package',
    image: IMAGES.heroArarat,
    imageAlt: 'Snow-capped Mount Ararat overlooking Armenian hills and black SUV',
    relatedSlugs: ['sightseeing-tours', 'private-driver-service', 'hotel-booking'],
    faqs: [
      {
        question: 'Are tour packages private or shared groups?',
        answer:
          'Our signature Armenia packages are arranged privately for your party with a dedicated vehicle and driver.',
      },
      {
        question: 'Can we customize stops on the tour route?',
        answer:
          'Yes. Every tour itinerary is flexible so you can add photo stops, family dining, or cultural landmarks.',
      },
    ],
  },
  {
    id: 'svc-07',
    number: '07',
    slug: 'sightseeing-tours',
    shortName: 'Best Tour Places & Sightseeing',
    h1: 'Best Tour Places & Sightseeing',
    category: 'Tours & Transfers',
    seoTitle: 'Armenia Sightseeing Tours | Day Trips from Yerevan',
    metaDescription:
      'Day sightseeing excursions from Yerevan to Garni Temple, Geghard Monastery, Lake Sevan, Khor Virap, Dilijan, and Wings of Tatev.',
    seoLead:
      'Enjoy curated day trips from Yerevan to Armenia’s most photographed UNESCO monasteries, canyon viewpoints, and turquoise highland lakes.',
    extendedCopy: [
      'Short on time? Our half-day and full-day sightseeing circuits maximize every hour with direct morning pickup from your Yerevan hotel.',
      'Popular routes include Garni & Geghard, Lake Sevan & Dilijan National Park, and Khor Virap & Noravank Canyon.',
    ],
    highlights: [
      'Convenient morning hotel pickup and evening return in Yerevan',
      'Comfortable air-conditioned SUVs, sedans, and executive vans',
      'Scenic route guidance tailored to families and photographers',
    ],
    ctaLabel: 'Book Sightseeing Tour',
    image: IMAGES.garniTemple,
    imageAlt: 'Classical Greco-Roman columns of Garni Temple above Azat Gorge in Armenia',
    relatedSlugs: ['armenia-tour-packages', 'private-driver-service', 'halal-food'],
    faqs: [
      {
        question: 'How long are typical day sightseeing tours from Yerevan?',
        answer:
          'Classic day tours run 5 to 9 hours depending on the region (e.g., Garni & Sevan vs. Tatev Monastery).',
      },
      {
        question: 'Can sightseeing tours start immediately after airport pickup?',
        answer:
          'Yes, if your luggage fits your selected SUV or van, we can begin touring straight from arrival or after hotel drop-off.',
      },
    ],
  },
  {
    id: 'svc-08',
    number: '08',
    slug: 'hotel-booking',
    shortName: 'Hotel & Resort Booking',
    h1: 'Hotel Booking in Armenia',
    category: 'Travel Concierge',
    seoTitle: 'Hotel Booking in Yerevan & Armenia | Prince Royal Travel',
    metaDescription:
      'Hotel reservation assistance in central Yerevan, Lake Sevan resorts, Dilijan forest retreats, and Tsaghkadzor ski hotels.',
    seoLead:
      'Receive vetted hotel and resort recommendations matched to your preferred neighborhood, family room setup, and budget in Yerevan and across Armenia.',
    extendedCopy: [
      'From five-star properties near Republic Square and the Cascade to tranquil resorts along Lake Sevan and Dilijan, we align stays with your travel route.',
      'Combine accommodation coordination with airport transfers and daily touring for single-point travel convenience.',
    ],
    highlights: [
      'Central Yerevan boutique & luxury hotels plus mountain resorts',
      'Family suites, connecting rooms, and executive stays arranged',
      'Seamless synchronization with airport pickup times',
    ],
    ctaLabel: 'Request Hotel Assistance',
    image: IMAGES.yerevanCascade,
    imageAlt: 'Illuminated Yerevan city skyline and Cascade district facing Mount Ararat',
    relatedSlugs: ['airport-pickup-drop', 'armenia-tour-packages', 'flight-ticket-booking'],
    faqs: [
      {
        question: 'Can you recommend family-friendly hotels near Halal dining in Yerevan?',
        answer: 'Yes. We align hotel districts closely with convenient city access and Halal restaurant proximity.',
      },
    ],
  },
  {
    id: 'svc-09',
    number: '09',
    slug: 'flight-ticket-booking',
    shortName: 'Flight Ticket Booking',
    h1: 'Flight Ticket Booking & Assistance',
    category: 'Travel Concierge',
    seoTitle: 'Flight Ticket Booking | Prince Royal Travel Rental LLC',
    metaDescription:
      'Flight itinerary planning and ticket booking support connecting Yerevan (EVN) with Dubai, Europe, Middle East, and worldwide destinations.',
    seoLead:
      'Coordinate convenient flight connections into Zvartnots International Airport (EVN) and outbound international itineraries tailored to your schedule.',
    extendedCopy: [
      'Whether traveling from the Gulf, Europe, the UK, or planning multi-stop holidays abroad, our desk matches routes cleanly with ground arrival transfers.',
      'Share passenger dates and preferred departure cities for tailored flight options.',
    ],
    highlights: [
      'Route alignment for EVN arrivals and outbound trips',
      'Family, group & corporate schedule coordination',
      'Synchronized with hotel check-in and airport transfers',
    ],
    ctaLabel: 'Inquire About Flights',
    image: IMAGES.airportSunset,
    imageAlt: 'Commercial passenger jet ascending at sunset for worldwide flight bookings',
    relatedSlugs: ['airport-pickup-drop', 'visa-assistance', 'travel-packages-worldwide'],
    faqs: [
      {
        question: 'Can flights and Armenia ground tours be arranged together?',
        answer: 'Yes. Sharing flight details lets us synchronize EVN airport pickup, hotel check-in, and sightseeing automatically.',
      },
    ],
  },
  {
    id: 'svc-10',
    number: '10',
    slug: 'visa-assistance',
    shortName: 'Visa & Travel Assistance',
    h1: 'Visa & Travel Documentation Support',
    category: 'Travel Concierge',
    seoTitle: 'Visa & Travel Assistance Armenia | Prince Royal Travel',
    metaDescription:
      'Guidance and documentation coordination for Armenia entry requirements, hotel confirmations, and outbound travel paperwork.',
    seoLead:
      'Navigate travel documentation, itinerary confirmations, and visa file preparation with attentive step-by-step guidance from our Yerevan travel desk.',
    extendedCopy: [
      'We help travelers organize clear itinerary schedules, accommodation vouchers, and supporting trip documentation prior to arrival or outbound travel.',
      'Contact our team early with passport nationality and intended dates so we can guide document readiness cleanly.',
    ],
    highlights: [
      'Checklist guidance for Armenia entry & outbound tourist visas',
      'Confirmed itinerary and accommodation documentation support',
      'Personalized desk coordination via email or WhatsApp',
    ],
    ctaLabel: 'Request Visa Support',
    image: IMAGES.tatevMonastery,
    imageAlt: 'Scenic Armenian highland canyon and Tatev Monastery',
    relatedSlugs: ['flight-ticket-booking', 'hotel-booking', 'business-setup'],
    faqs: [
      {
        question: 'Do you assist with supporting itinerary documents for visa applications?',
        answer: 'Yes, we provide itinerary schedules and coordination notes alongside travel bookings.',
      },
    ],
  },
  {
    id: 'svc-11',
    number: '11',
    slug: 'long-term-car-rental',
    shortName: 'Long-Term Car Rental',
    h1: 'Long-Term Car Rental in Armenia',
    category: 'Car & Mobility',
    seoTitle: 'Monthly & Long-Term Car Rental Yerevan | Prince Royal Travel',
    metaDescription:
      'Flexible monthly and extended car rental plans in Yerevan for expats, corporate teams, founders, and extended stays.',
    seoLead:
      'Enjoy discounted monthly rates, scheduled maintenance support, and dependable vehicles tailored for extended stays and business assignments in Yerevan.',
    extendedCopy: [
      'Designed for entrepreneurs setting up business in Armenia, visiting consultants, and families spending extended seasons in Yerevan.',
      'Corporate monthly invoicing is available in USD, AMD, EUR, or GBP.',
    ],
    highlights: [
      'Preferential monthly rates compared to daily short-term hire',
      'Corporate billing & bank wire invoicing available',
      'Scheduled servicing and replacement vehicle coordination',
    ],
    ctaLabel: 'Request Monthly Quote',
    image: IMAGES.premiumSuv,
    imageAlt: 'All-wheel drive SUV on highland road available for monthly lease in Armenia',
    relatedSlugs: ['car-rental', 'business-setup', 'self-drive-car-rental'],
    faqs: [
      {
        question: 'Can a business company pay via corporate invoice for monthly vehicle rental?',
        answer: 'Yes. Corporate bank wire invoices are supported in USD, AMD, EUR, and GBP.',
      },
    ],
  },
  {
    id: 'svc-12',
    number: '12',
    slug: 'self-drive-car-rental',
    shortName: 'Self-Drive Car Rental',
    h1: 'Self-Drive Car Rental in Armenia',
    category: 'Car & Mobility',
    seoTitle: 'Self-Drive Car Rental Yerevan | Prince Royal Travel',
    metaDescription:
      'Independent self-drive car rentals in Yerevan, Armenia. Explore Lake Sevan, Dilijan, and Garni on your own timetable.',
    seoLead:
      'Take the wheel and explore Armenia on your own schedule with clean, reliable economy cars, comfort sedans, and mountain-ready SUVs.',
    extendedCopy: [
      'Enjoy full freedom from Republic Square to scenic highways across Armenia with quick vehicle handover at Zvartnots Airport or your hotel.',
      'Need mountain route tips? Our Yerevan team happily shares scenic driving recommendations upon key handover.',
    ],
    highlights: [
      'Rapid vehicle handover at Yerevan center or EVN Airport',
      'Economy hatchbacks, sedans, and 4x4 highland SUVs',
      'Direct 24/7 WhatsApp support throughout your rental',
    ],
    ctaLabel: 'Book Self-Drive Car',
    image: IMAGES.lakeSevan,
    imageAlt: 'Lake Sevan alpine shoreline highway in Armenia',
    relatedSlugs: ['car-rental', 'long-term-car-rental', 'airport-pickup-drop'],
    faqs: [
      {
        question: 'What documents are required for self-drive car rental?',
        answer: 'A valid driving license recognized in Armenia, passport/ID, and agreed rental deposit terms.',
      },
    ],
  },
  {
    id: 'svc-13',
    number: '13',
    slug: 'travel-packages-worldwide',
    shortName: 'Travel Packages Worldwide',
    h1: 'Travel Packages Worldwide',
    category: 'Travel Concierge',
    seoTitle: 'Travel Packages Worldwide | Prince Royal Travel Rental LLC',
    metaDescription:
      'Tailored international holiday packages worldwide—flights, hotels, transfers, and curated sightseeing across Dubai, Europe, and global destinations.',
    seoLead:
      'Plan seamless international holidays worldwide with coordinated flight schedules, vetted hotels, airport pickups, and memorable sightseeing experiences.',
    extendedCopy: [
      'Beyond incoming hospitality in Armenia, Prince Royal Travel Rental LLC supports Yerevan residents and international guests booking outbound holidays across the UAE, Europe, UK, and Asia.',
      'Share your preferred travel dates, party size, and destination wishlist to receive a custom proposal.',
    ],
    highlights: [
      'Complete holiday bundles: flights, stays & local transfers',
      'Family, honeymoon, and corporate executive travel',
      'Transparent currency quotes in USD, EUR, GBP, or AMD',
    ],
    ctaLabel: 'Plan Worldwide Trip',
    image: IMAGES.worldwideTravel,
    imageAlt: 'Iconic worldwide landmarks including Eiffel Tower, Big Ben, and Colosseum',
    relatedSlugs: ['armenia-tour-packages', 'flight-ticket-booking', 'visa-assistance'],
    faqs: [
      {
        question: 'Which international destinations can you coordinate from Yerevan?',
        answer: 'We assist with Dubai, Georgia, Europe, UK, Turkey, and customized worldwide itineraries.',
      },
    ],
  },
  {
    id: 'svc-14',
    number: '14',
    slug: 'business-setup',
    shortName: 'Business Setup & Consultancy',
    h1: 'Business Setup in Armenia & Beyond',
    category: 'Travel Concierge',
    seoTitle: 'Business Setup & Company Formation in Armenia | Prince Royal Travel',
    metaDescription:
      'Start your business in Armenia & beyond with company formation coordination, business consultancy, local Yerevan support, and executive mobility.',
    seoLead:
      'Start your business in Armenia & beyond with structured company formation guidance, practical business consultancy, and dedicated local Yerevan support.',
    extendedCopy: [
      'Armenia offers straightforward LLC registration for international founders—and visiting entrepreneurs appreciate having a trusted local team coordinating ground logistics, appointments, and orientation.',
      'Combine executive chauffeur or monthly car hire, accommodation, and local Yerevan setup guidance in one visit.',
    ],
    highlights: [
      'Armenia LLC registration orientation & coordination support',
      'Practical local business consultancy & Yerevan scheduling',
      'Executive airport arrival & monthly mobility options',
    ],
    ctaLabel: 'Book Business Consultation',
    image: IMAGES.businessSetup,
    imageAlt: 'Executive handshake overlooking Yerevan skyline for Armenia business setup',
    relatedSlugs: ['long-term-car-rental', 'luxury-car-rental', 'halal-food'],
    faqs: [
      {
        question: 'Who is your Armenia business setup assistance designed for?',
        answer:
          'Visiting entrepreneurs, international founders, and corporate delegations exploring LLC registration and operations in Yerevan.',
      },
    ],
  },
  {
    id: 'svc-15',
    number: '15',
    slug: 'halal-food',
    shortName: 'Halal Food',
    h1: 'Halal Food & Dining in Armenia',
    category: 'Travel Concierge',
    seoTitle: 'Halal Food & Dining Coordination in Yerevan, Armenia | Prince Royal Travel',
    metaDescription:
      'Trusted Halal food options, Halal restaurants in Yerevan, and tour meal planning for Muslim travelers and families visiting Armenia.',
    seoLead:
      'Travel across Yerevan and Armenia comfortably with reliable Halal dining recommendations, group meal coordination, and tour-route restaurant planning.',
    extendedCopy: [
      'Finding reliable Halal dining while exploring historic sites and alpine mountain regions should never slow down your holiday.',
      'When you reserve a private driver, tour package, or family holiday with Prince Royal Travel Rental LLC, we coordinate Halal meal stops cleanly along your Yerevan and regional itineraries.',
    ],
    highlights: [
      'Curated Halal restaurant guidance in central Yerevan',
      'Meal timing coordinated with Garni, Sevan & Dilijan tour routes',
      'Family & corporate group dining table arrangements',
    ],
    ctaLabel: 'Request Halal Dining',
    image: IMAGES.halalFood,
    imageAlt: 'Upscale Halal dinner table with saffron rice, charcoal lamb skewers, and warm artisan bread',
    relatedSlugs: ['armenia-tour-packages', 'sightseeing-tours', 'hotel-booking'],
    faqs: [
      {
        question: 'Can Halal dining stops be included in our private Armenia day tours?',
        answer: 'Yes. Our tour routing desk aligns verified Halal restaurant or meal stops across your Yerevan and regional tour schedule.',
      },
    ],
  },
];
