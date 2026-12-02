export type PageRoute = '/' | '/residential' | '/commercial' | '/our-work';

export type ProjectCategory =
  | 'All'
  | 'Metallic & Marble'
  | 'Flake Systems'
  | 'Residential'
  | 'Commercial'
  | 'Installation & Brand';

export interface EpoxyProjectImage {
  id: string;
  src: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All'>[];
  location: string;
  finishNote: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export const BRAND_INFO = {
  name: 'Epoxy Direct',
  tagline: 'Simple · Timeless',
  market: 'Houston, Texas',
  primaryPhone: '+1 832-338-0583',
  primaryPhoneHref: 'tel:+18323380583',
  secondaryPhone: '+1 713-598-7264',
  secondaryPhoneHref: 'tel:+17135987264',
  email: 'epoxydirect.solutions@gmail.com',
  emailHref: 'mailto:epoxydirect.solutions@gmail.com',
  instagramUrl: 'https://www.instagram.com/epoxydirect1/',
  instagramHandle: '@epoxydirect1',
  facebookUrl: 'https://www.facebook.com/people/Epoxy-Direct/100089603870224/',
  facebookSecondaryRefUrl: 'https://www.facebook.com/112534701742722',
  facebookDescription:
    'We are the best choice for Houston TX epoxy flooring. Diamond blade grinding, material, labor, cracks filled, flake systems, polished concrete, commercial or residential.',
  instagramDescription:
    'Epoxy professionally installed. Customize your colors to create a marble effect.',
  emblemSrc: '/assets/images/epoxy-direct/logo/epoxy-direct-emblem.png',
  logoLightSrc: '/assets/images/epoxy-direct/logo/epoxy-direct-logo-light.png',
  verifiedLocations: ['Houston, TX', 'The Woodlands, TX'],
  surroundingHoustonAreas: [
    'Cypress, TX',
    'Pasadena, TX',
    'Humble, TX',
    'Texas City, TX',
    'Lake Conroe Forest, TX',
  ],
} as const;

export const TORGINOL_FLAKE_OPTIONS = [
  { index: '01', name: 'Coyote', tone: 'Warm Sand, Charcoal & Cream' },
  { index: '02', name: 'Domino', tone: 'Onyx Black & Crisp White' },
  { index: '03', name: 'Orbit', tone: 'Cobalt Blue, Grey & White' },
  { index: '04', name: 'Cabin Fever', tone: 'Warm Copper, Earth & Ivory' },
  { index: '05', name: 'Shoreline', tone: 'Coastal Tan, Pewter & Slate' },
  { index: '06', name: 'Wombat', tone: 'Steel Grey & Graphite' },
  { index: '07', name: 'Outback', tone: 'Desert Taupe & Obsidian' },
  { index: '08', name: 'Gravel', tone: 'Classic Stone Grey & Black' },
  { index: '09', name: 'Tidal Wave', tone: 'Deep Navy, Slate & Frost' },
  { index: '10', name: 'Nightfall', tone: 'Dark Charcoal & Silver Fleck' },
  { index: '11', name: 'Carbon', tone: 'Deep Black Monolith' },
  { index: '12', name: 'Creekbed', tone: 'Light Mist & River Grey' },
] as const;

export const EPOXY_GALLERY_ITEMS: EpoxyProjectImage[] = [
  {
    id: 'cobalt-lobby',
    src: '/assets/images/epoxy-direct/commercial/cobalt-blue-silver-metallic-lobby.jpg',
    title: 'Cobalt Blue & Silver Marble-Effect Commercial Floor',
    category: 'Metallic & Marble',
    secondaryCategories: ['Commercial'],
    location: 'Houston, TX',
    finishNote: 'Hand-troweled metallic epoxy swirl in electric cobalt, silver pearl, and cloud white.',
    aspect: 'square',
  },
  {
    id: 'kitchen-marble',
    src: '/assets/images/epoxy-direct/residential/kitchen-silver-marble-epoxy-floor.jpg',
    title: 'Residential Kitchen Marble-Effect Floor & Countertops',
    category: 'Residential',
    secondaryCategories: ['Metallic & Marble'],
    location: 'Houston, TX',
    finishNote: 'Continuous silver-grey marbled epoxy floor paired with matching custom epoxy counters.',
    aspect: 'square',
  },
  {
    id: 'garage-silver-pearl',
    src: '/assets/images/epoxy-direct/residential/garage-silver-pearl-marble-epoxy.jpg',
    title: 'Silver & Pearl Metallic Garage Floor',
    category: 'Residential',
    secondaryCategories: ['Metallic & Marble'],
    location: 'Houston, TX',
    finishNote: 'Seamless high-gloss silver metallic veins flowing across a residential garage bay.',
    aspect: 'portrait',
  },
  {
    id: 'office-black-silver',
    src: '/assets/images/epoxy-direct/commercial/office-suite-black-silver-marble-epoxy.jpg',
    title: 'Obsidian & Pewter Commercial Office Suite',
    category: 'Commercial',
    secondaryCategories: ['Metallic & Marble'],
    location: 'Houston, TX',
    finishNote: 'Mirror-sheen charcoal and platinum marble-effect epoxy across an open interior suite.',
    aspect: 'portrait',
  },
  {
    id: 'flake-closeup',
    src: '/assets/images/epoxy-direct/flake-systems/grey-charcoal-garage-flake-closeup.jpg',
    title: 'Full-Broadcast Decorative Flake Surface Detail',
    category: 'Flake Systems',
    secondaryCategories: ['Residential'],
    location: 'Houston, TX',
    finishNote: 'Textured multi-tone grey, charcoal, and white decorative flake system with protective topcoat.',
    aspect: 'portrait',
  },
  {
    id: 'garage-flake-full',
    src: '/assets/images/epoxy-direct/flake-systems/residential-garage-flake-floor.jpg',
    title: 'Multi-Level Residential Garage Flake Installation',
    category: 'Flake Systems',
    secondaryCategories: ['Residential'],
    location: 'Houston, TX',
    finishNote: 'Full garage slab and perimeter stem-wall curb coated in classic grey-and-black flake.',
    aspect: 'portrait',
  },
  {
    id: 'violet-gold-studio',
    src: '/assets/images/epoxy-direct/commercial/studio-royal-purple-gold-metallic-epoxy.jpg',
    title: 'Royal Violet & Champagne Gold Commercial Studio',
    category: 'Commercial',
    secondaryCategories: ['Metallic & Marble'],
    location: 'Houston, TX',
    finishNote: 'Custom deep violet pigment accented with metallic champagne gold veining under studio lighting.',
    aspect: 'portrait',
  },
  {
    id: 'crimson-copper-marble',
    src: '/assets/images/epoxy-direct/metallic-marble/crimson-copper-onyx-marble-epoxy.jpg',
    title: 'Crimson, Warm Copper & Onyx Metallic Floor',
    category: 'Metallic & Marble',
    secondaryCategories: ['Residential'],
    location: 'Houston, TX',
    finishNote: 'Custom rich crimson and bronze-copper metallic swirls with mirror outdoor reflection.',
    aspect: 'square',
  },
  {
    id: 'emerald-shop-bay',
    src: '/assets/images/epoxy-direct/commercial/shop-bay-emerald-green-marble-epoxy.jpg',
    title: 'Emerald & Graphite Custom Commercial Bay',
    category: 'Commercial',
    secondaryCategories: ['Metallic & Marble'],
    location: 'Houston, TX',
    finishNote: 'Custom vibrant emerald green, charcoal, and white marble-effect installation.',
    aspect: 'portrait',
  },
  {
    id: 'garage-step-curb',
    src: '/assets/images/epoxy-direct/residential/garage-step-curb-silver-marble-epoxy.jpg',
    title: 'Stepped Garage Slab & Perimeter Curb Marble Finish',
    category: 'Residential',
    secondaryCategories: ['Metallic & Marble'],
    location: 'The Woodlands, TX',
    finishNote: 'Soft cloud-grey and pearl metallic epoxy wrapping cleanly around entry steps and stem curbs.',
    aspect: 'portrait',
  },
  {
    id: 'storefront-charcoal-red',
    src: '/assets/images/epoxy-direct/commercial/storefront-charcoal-red-metallic-epoxy.jpg',
    title: 'Glass-Front Retail Space in Charcoal & Crimson Metallic',
    category: 'Commercial',
    secondaryCategories: ['Metallic & Marble'],
    location: 'Houston, TX',
    finishNote: 'High-clarity commercial storefront surface reflecting streetscape daylight.',
    aspect: 'portrait',
  },
  {
    id: 'corridor-obsidian-smoke',
    src: '/assets/images/epoxy-direct/commercial/corridor-obsidian-smoke-marble-epoxy.jpg',
    title: 'Charcoal & Smoke Wave Commercial Hallway',
    category: 'Commercial',
    secondaryCategories: ['Metallic & Marble'],
    location: 'Houston, TX',
    finishNote: 'Sweeping monochrome metallic flow engineered for uninterrupted corridor continuity.',
    aspect: 'portrait',
  },
  {
    id: 'emerald-detail',
    src: '/assets/images/epoxy-direct/metallic-marble/emerald-green-slate-marble-epoxy.jpg',
    title: 'Emerald, Slate & Ivory Pigment Flow Detail',
    category: 'Metallic & Marble',
    secondaryCategories: ['Commercial'],
    location: 'Houston, TX',
    finishNote: 'Close-range detail showing layered pigment depth and high-gloss clarity.',
    aspect: 'portrait',
  },
  {
    id: 'violet-hallway',
    src: '/assets/images/epoxy-direct/metallic-marble/hallway-violet-champagne-marble-epoxy.jpg',
    title: 'Violet & Gold Vein Commercial Suite Corridor',
    category: 'Metallic & Marble',
    secondaryCategories: ['Commercial'],
    location: 'Houston, TX',
    finishNote: 'Continuous metallic suite corridor flowing cleanly through interior doorways.',
    aspect: 'portrait',
  },
  {
    id: 'crew-process',
    src: '/assets/images/epoxy-direct/installation-process/epoxy-direct-crew-installation-process.jpg',
    title: 'Epoxy Direct Crew, Two-Part Resin & Sample Boards',
    category: 'Installation & Brand',
    location: 'Houston, TX',
    finishNote: 'Real worksite pouring, mechanical drum mixing, color board selection, and spiked-shoe squeegee work.',
    aspect: 'square',
  },
  {
    id: 'flake-chart-brand',
    src: '/assets/images/epoxy-direct/brand-identity/epoxy-direct-torginol-flake-chart.jpg',
    title: 'Epoxy Direct Torginol Decorative Flake Reference',
    category: 'Installation & Brand',
    secondaryCategories: ['Flake Systems'],
    location: 'Houston, TX',
    finishNote: 'Official Epoxy Direct decorative flake blend reference featuring 12 signature blends.',
    aspect: 'portrait',
  },
];
