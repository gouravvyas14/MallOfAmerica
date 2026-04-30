export const MALL = {
  name: 'Mall of America',
  shortName: 'MOA',
  location: 'Bloomington, Minnesota',
  established: 1992,
  tagline: "America's Most Visited Destination",
  eyebrow: 'Bloomington, Minnesota · Est. 1992',
  heroHeadline: ['MALL OF', 'AMERICA'],
  heroSubline: 'Where 40 million stories begin every year.',
};

export const KEY_STATS = [
  { value: 40, suffix: 'M+', label: 'Annual Visitors', description: 'More than Walt Disney World' },
  { value: 520, suffix: '+', label: 'Premium Retailers', description: 'Luxury to lifestyle' },
  { value: 5.6, suffix: 'M sqft', label: 'Total Area', description: "America's largest mall" },
  { value: 122, suffix: '', label: 'Countries Represented', description: 'Global visitor base' },
];

export const DIFFERENTIATORS = [
  { headline: 'More Visited Than Disney World', body: '40M+ annual visitors vs. 20M at Walt Disney World. No other retail property comes close.' },
  { headline: '1/3 of America, One Day Away', body: "35% of the US population lives within a day's drive — the most accessible mega-destination in North America." },
  { headline: 'Two On-Site Luxury Hotels', body: 'JW Marriott (342 rooms) and Radisson Blu (500 rooms) keep guests — and their wallets — on property around the clock.' },
  { headline: 'Year-Round Programming', body: '365 days of events, activations, and pop-ups mean consistent foot traffic, not seasonal spikes.' },
];

export const RETAIL_STATS = [
  { value: 520, suffix: '+', label: 'Total Stores' },
  { value: 2.87, suffix: 'M', label: 'Sq Ft of Retail' },
  { value: 4, suffix: '', label: 'Anchor Tenants' },
  { value: 12550, suffix: '+', label: 'Parking Spaces' },
];

export const RETAIL_TIERS = [
  {
    tier: 'Luxury & Flagship',
    description: 'A curated environment for global luxury houses and flagship concepts seeking unmatched visibility.',
    brands: ['Nordstrom', 'Bloomingdale\'s', 'Tiffany & Co.', 'Coach', 'Kate Spade', 'Michael Kors'],
    color: '#C9A451',
  },
  {
    tier: 'Premium Lifestyle',
    description: 'The core retail mix that drives daily traffic — a diverse ecosystem of specialty, athleisure, and home brands.',
    brands: ['Apple', 'Lego', 'Tesla Showroom', 'H&M', 'Zara', 'Lululemon'],
    color: '#A89F8C',
  },
  {
    tier: 'Pop-Up & Concept',
    description: 'Short-term leases in high-traffic corridors for brands testing new markets or launching limited collections.',
    brands: ['Rotating exclusives', 'Direct-to-consumer tests', 'Seasonal concepts', 'Limited drops'],
    color: '#6B6358',
  },
];

export const DINING_HIGHLIGHTS = [
  { name: 'The Food Odyssey', description: '25,000 sq ft food hall featuring global street food, local favorites, and chef-driven concepts.' },
  { name: 'Twin Cities Eats', description: 'Home to the region\'s most beloved local restaurants, curated to reflect Minnesota\'s food culture.' },
  { name: 'Fine Dining Destination', description: 'White-tablecloth restaurants that keep hotel guests — and their corporate expense accounts — on property.' },
  { name: 'Quick Serve & Fast Casual', description: '30+ concepts serving the 12+ million visitors who come specifically for entertainment and stay for a meal.' },
];

export const DINING_STATS = [
  { value: 50, suffix: '+', label: 'Restaurants' },
  { value: 25000, suffix: ' sqft', label: 'Food Hall' },
  { value: 12, suffix: 'M+', label: 'Dining Visits/Year' },
];

export const ENTERTAINMENT_ATTRACTIONS = [
  {
    name: "Nickelodeon Universe",
    subtitle: "America's Largest Indoor Theme Park",
    description: "7 acres of rides and attractions anchored by SpongeBob, Dora, and Teenage Mutant Ninja Turtles. 30+ rides ranging from toddler-friendly to full-throttle rollercoasters.",
    stats: ['7 Acres', '30+ Rides', '12M+ Annual Guests'],
    accent: '#FF6B35',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: "SEA LIFE Minnesota",
    subtitle: "10,000 Sea Creatures Under One Roof",
    description: "A 300-foot ocean tunnel surrounded by sharks, rays, and tropical species. An immersive aquarium experience built for wonder — and for keeping families on property for hours.",
    stats: ['300-ft Tunnel', '10,000+ Creatures', '300+ Species'],
    accent: '#0EA5E9',
    image: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: "FlyOver America",
    subtitle: "A Cinematic Flight Simulation",
    description: "A soaring 4D flight experience that takes visitors on an aerial journey across the American landscape. Lines out the door, every day.",
    stats: ['4D Experience', '10-min Show', 'All Ages'],
    accent: '#8B5CF6',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: "Crayola Experience",
    subtitle: "70,000 Sq Ft of Creative Activation",
    description: "The world's largest Crayola attraction. A masterclass in brand-driven destination entertainment that draws families from across the country.",
    stats: ['70,000 sqft', '25+ Activities', 'Exclusive Location'],
    accent: '#F59E0B',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
  },
];

export const EVENTS_VENUES = [
  {
    name: 'The Rotunda',
    capacity: '1,500+',
    sqft: '12,000',
    use: 'Concerts · Product Launches · Brand Activations',
    description: 'The architectural crown jewel of MOA. A soaring multi-level atrium visible from every wing — the most photographed space in Minnesota.',
  },
  {
    name: 'Exhibition Center',
    capacity: '5,000+',
    sqft: '37,000',
    use: 'Trade Shows · Conventions · Corporate Events',
    description: 'Column-free ballroom space adjacent to the hotel. Loading dock access, full A/V infrastructure, and dedicated catering facilities.',
  },
  {
    name: 'East Garden',
    capacity: '800+',
    sqft: '8,500',
    use: 'Fashion Shows · Galas · Private Events',
    description: 'An intimate event space with floor-to-ceiling glass walls, natural light, and a built-in stage. One of the most sought-after event venues in the Twin Cities.',
  },
  {
    name: 'Inline Activations',
    capacity: 'Variable',
    sqft: '500–5,000',
    use: 'Pop-Ups · Sampling · Guerrilla Marketing',
    description: 'Deploy activations directly in the foot-traffic stream. Common areas throughout MOA attract 120,000+ visitors daily — right past your brand.',
  },
];

export const EVENTS_STATS = [
  { value: 400, suffix: '+', label: 'Events Annually' },
  { value: 37000, suffix: ' sqft', label: 'Convention Space' },
  { value: 1500, suffix: '+', label: 'Rotunda Capacity' },
  { value: 120, suffix: 'K+', label: 'Daily Foot Traffic' },
];

export const LEASING_PATHS = [
  {
    tier: 'Pop-Up & Kiosk',
    duration: '1 Day – 90 Days',
    size: '200 – 1,500 sqft',
    headline: 'Test the Market. Own the Moment.',
    description: 'Flexible short-term leases in MOA\'s highest-traffic corridors. Move-in ready. Turnkey build-outs available. Ideal for DTC brands, limited drops, and seasonal concepts.',
    highlights: ['Move-in ready', 'Daily and weekly rates', 'Flexible placement', 'Zero long-term commitment'],
    cta: 'Book a Space',
    accent: '#6B6358',
  },
  {
    tier: 'Inline Retail',
    duration: '1 – 5 Year Leases',
    size: '1,000 – 8,000 sqft',
    headline: 'The Right Size. The Right Location.',
    description: 'The heart of the MOA retail mix. 520+ inline stores serve the daily river of 120,000 visitors. Premium wing placements available with co-tenancy of global brands.',
    highlights: ['Co-tenancy with global brands', 'Marketing co-op programs', 'Multi-location discounts', 'Dedicated tenant team'],
    cta: 'View Available Suites',
    accent: '#C9A451',
    featured: true,
  },
  {
    tier: 'Anchor & Flagship',
    duration: '10+ Year Leases',
    size: '10,000 – 200,000 sqft',
    headline: 'Make a Statement the Whole Country Sees.',
    description: 'Anchor a wing. Own a category. Flagship positions at MOA command national attention and drive regional dominance. Limited availability — apply now.',
    highlights: ['Premium corner positions', 'National press inclusion', 'Custom build-to-suit', 'Executive relationship management'],
    cta: 'Schedule a Flagship Consultation',
    accent: '#E8D5A3',
  },
];

export const SPONSORSHIP_TIERS = [
  {
    tier: 'Presenting Partner',
    tagline: 'Own the Mall',
    description: 'Title-level integration across the entire MOA platform. Your brand is woven into the Mall of America experience — from signage to digital to events to in-mall broadcasting.',
    inclusions: [
      'Naming rights on activation zone',
      'Year-round digital out-of-home',
      'Integration in all event broadcasts',
      'Co-branded email to 2M+ subscriber list',
      'Priority placement in all press materials',
      'Exclusive category ownership',
    ],
    accent: '#C9A451',
    label: 'Top Tier',
  },
  {
    tier: 'Category Exclusive',
    tagline: 'Own Your Category',
    description: 'Lock out the competition in your product or service category. Be the only brand of your kind with in-mall presence — across signage, digital, and event sponsorship.',
    inclusions: [
      'Category exclusivity (no competitor presence)',
      'Dedicated activation space (seasonal)',
      'Digital placements on MOA network',
      'Integration in 4 annual flagship events',
      'Social content production partnership',
    ],
    accent: '#A89F8C',
    label: 'Mid Tier',
  },
  {
    tier: 'Activating Partner',
    tagline: 'Make a Moment',
    description: 'Sponsor specific events, experiences, or zones within MOA. Create a branded moment that reaches tens of thousands in a single weekend.',
    inclusions: [
      'Event sponsorship (single or multi)',
      'On-site branded activation space',
      'Event-day social amplification',
      'Post-event engagement report',
    ],
    accent: '#6B6358',
    label: 'Entry Tier',
  },
];

export const AUDIENCE_DATA = [
  { metric: '40M+', label: 'Annual Visitors' },
  { metric: '60%', label: 'Ages 18–44' },
  { metric: '$75K+', label: 'Avg Household Income' },
  { metric: '20%', label: 'International Visitors' },
  { metric: '44', label: 'US States Represented' },
  { metric: '122', label: 'Countries of Origin' },
];

export const NAV_SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'overview', label: 'Overview' },
  { id: 'retail', label: 'Retail' },
  { id: 'dining', label: 'Dining' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'events', label: 'Events' },
  { id: 'leasing', label: 'Leasing' },
  { id: 'sponsorship', label: 'Sponsorship' },
  { id: 'contact', label: 'Contact' },
];
