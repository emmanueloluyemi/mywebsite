export type WorkCategory =
  | "Interior & Architecture"
  | "E-commerce & Product"
  | "Hospitality & Dining"
  | "Services & Wellness"
  | "Creative & Portfolio";

export interface WorkProject {
  id: string;
  index: string;
  name: string;
  url: string;
  displayUrl: string;
  industry: string;
  category: WorkCategory;
  image: string;
  description: string;
  highlights: string[];
  role?: string;
  workPerformed?: string;
  objective?: string;
  year?: string;
  results?: string;
  featuredCaseStudy?: boolean;
}

export const WORK_CATEGORIES: Array<"All" | WorkCategory> = [
  "All",
  "Interior & Architecture",
  "E-commerce & Product",
  "Hospitality & Dining",
  "Services & Wellness",
  "Creative & Portfolio",
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "haadad-studio",
    index: "01",
    name: "Haadad Studio",
    url: "https://haadaddesign.com",
    displayUrl: "haadaddesign.com",
    industry: "Interior Design and Renovation",
    category: "Interior & Architecture",
    image: "/work/haadad-studio.webp",
    description:
      "Warm, dark editorial interior design website built around a tiled photo mosaic behind a cream and terracotta serif headline.",
    highlights: [
      "Numbered 00 to 05 chapter slider",
      "Tiled project and site mosaic hero",
      "Dedicated 3D Space navigation path",
    ],
  },
  {
    id: "gee-interior",
    index: "02",
    name: "Gee Interior",
    url: "https://geeinterior.com",
    displayUrl: "geeinterior.com",
    industry: "Interior Design",
    category: "Interior & Architecture",
    image: "/work/gee-interior.webp",
    description:
      "Deep navy luxury interior design website pairing expressive mixed serif and italic display typography with a framed hero photograph.",
    highlights: [
      "Expressive solid, outline and italic headline",
      "Framed living room hero photography",
      "Direct consultation call to action",
    ],
  },
  {
    id: "ceremony-coffee",
    index: "03",
    name: "Ceremony Coffee",
    url: "https://ceremonycoffee.com",
    displayUrl: "ceremonycoffee.com",
    industry: "Coffee and E-commerce",
    category: "E-commerce & Product",
    image: "/work/ceremony-coffee.webp",
    description:
      "Specialty coffee roaster and café storefront combining seasonal product storytelling, origin tasting notes and online ordering paths.",
    highlights: [
      "Origin and flavour-note coffee cards",
      "Quick Add and subscription journeys",
      "Pickup and wholesale navigation",
    ],
  },
  {
    id: "porem-barbershop",
    index: "04",
    name: "Porem Barbershop",
    url: "https://porembarbershop.nl",
    displayUrl: "porembarbershop.nl",
    industry: "Barbershop and Professional Services",
    category: "Services & Wellness",
    image: "/work/porem-barbershop.webp",
    description:
      "Conversion-focused barbershop website featuring street-level hero photography, transparent pricing and a two-tap booking card above the fold.",
    highlights: [
      "Above-the-fold location and treatment picker",
      "Live open status and review badge",
      "Clear pricing right beside booking",
    ],
  },
  {
    id: "sweety-ice-cream",
    index: "05",
    name: "Sweety Ice Cream",
    url: "https://sweetyicecream.com",
    displayUrl: "sweetyicecream.com",
    industry: "Food and E-commerce",
    category: "E-commerce & Product",
    image: "/work/sweety-ice-cream.webp",
    description:
      "Playful, vibrant family-made mochi ice cream storefront framed by bold close-up product photography and crisp cobalt-blue retail navigation.",
    highlights: [
      "Full-bleed textured dessert photography",
      "Central scalloped Shop Now badge",
      "Clean Flavors, Story and Locations navigation",
    ],
  },
  {
    id: "pxr",
    index: "06",
    name: "PXR",
    url: "https://pxr.law",
    displayUrl: "pxr.law",
    industry: "Legal and Professional Services",
    category: "Services & Wellness",
    image: "/work/pxr.webp",
    description:
      "Contemporary legal advisory website pairing generous off-white space, oversized grotesque typography and soft highlighted headline accents.",
    highlights: [
      "Minimalist editorial headline composition",
      "Restrained pill-outlined emphasis keyword",
      "Uncluttered navigation and corner menu trigger",
    ],
  },
  {
    id: "inner-flow-studio",
    index: "07",
    name: "Inner Flow Studio",
    url: "https://innerflow.es",
    displayUrl: "innerflow.es",
    industry: "Fitness and Wellness",
    category: "Services & Wellness",
    image: "/work/inner-flow-studio.webp",
    description:
      "Barcelona gym and spa experience uniting atmospheric motion photography with clear pathways for Studio, Lifestyle, Timetable and Spa Treatments.",
    highlights: [
      "Live Barcelona time display",
      "Pill navigation for Packs and Join Now",
      "Dual Studio and Lifestyle entry links",
    ],
  },
  {
    id: "krisztian-eder",
    index: "08",
    name: "Studio Krisztián Éder",
    url: "https://krisztianeder.com",
    displayUrl: "krisztianeder.com",
    industry: "Photography and Creative Portfolio",
    category: "Creative & Portfolio",
    image: "/work/krisztian-eder.webp",
    description:
      "Ultra-minimal photographic portfolio anchored by numbered editorial plates, crisp serif contact details and expansive white gallery pacing.",
    highlights: [
      "Numbered vertical index (01 to 05)",
      "Selection, Archive and Editions structure",
      "Stark editorial negative space",
    ],
  },
  {
    id: "dix-hectares",
    index: "09",
    name: "Dix Hectares",
    url: "https://dixhectares.com",
    displayUrl: "dixhectares.com",
    industry: "Skincare and E-commerce",
    category: "E-commerce & Product",
    image: "/work/dix-hectares.webp",
    description:
      "Botanical skincare website crafted around sunlit estate photography, warm terracotta accents and an oversized classical serif wordmark.",
    highlights: [
      "Full-bleed portrait hero with soft lighting",
      "Oversized bottom-edge serif logotype",
      "Quiet Menu and Bag retail frame",
    ],
  },
  {
    id: "double-dimanche",
    index: "10",
    name: "Double Dimanche",
    url: "https://doubledimanche.fr",
    displayUrl: "doubledimanche.fr",
    industry: "Restaurant and Hospitality",
    category: "Hospitality & Dining",
    image: "/work/double-dimanche.webp",
    description:
      "Bold editorial restaurant website framing coastal photography between oversized black display lettering on a calm warm off-white canvas.",
    highlights: [
      "Monumental split display wordmark",
      "Centered portrait coastal photograph",
      "Clean pill buttons for Reserve and Privatise",
    ],
  },
  {
    id: "hotel-bella-grande",
    index: "11",
    name: "Hotel Bella Grande",
    url: "https://hotelbellagrande.com",
    displayUrl: "hotelbellagrande.com",
    industry: "Hospitality and Hotels",
    category: "Hospitality & Dining",
    image: "/work/hotel-bella-grande.webp",
    description:
      "Boutique Copenhagen hotel experience pairing architectural facade photography, classical sculptural imagery and understated booking navigation.",
    highlights: [
      "Warm architectural hero photography",
      "Centered classical emblem and minimal bar",
      "Direct Menu and Book controls",
    ],
  },
  {
    id: "scullion-architects",
    index: "12",
    name: "Scullion Architects",
    url: "https://scullion.ie",
    displayUrl: "scullion.ie",
    industry: "Architecture",
    category: "Interior & Architecture",
    image: "/work/scullion-architects.webp",
    description:
      "Minimalist Irish architecture practice presenting residential extensions and spatial studies inside a layered gallery grid against deep black.",
    highlights: [
      "Layered multi-frame architectural project cards",
      "Stark high-contrast gallery composition",
      "Direct Discuss Your Project enquiry button",
    ],
  },
  {
    id: "hard-sun",
    index: "13",
    name: "Hard Sun",
    url: "https://www.hardsun.com",
    displayUrl: "hardsun.com",
    industry: "Skincare and E-commerce",
    category: "E-commerce & Product",
    image: "/work/hard-sun.webp",
    description:
      "Editorial mineral SPF skincare storefront pairing tactile texture photography, clinical ingredient transparency and an interactive skin-tone switcher.",
    highlights: [
      "Split product and editorial portrait layout",
      "Interactive skin-tone shade selector (VL / L / M)",
      "Persistent Add to Bag bar with live price",
    ],
  },
  {
    id: "mala-project",
    index: "14",
    name: "Málà Project",
    url: "https://malaproject.com",
    displayUrl: "malaproject.com",
    industry: "Restaurant and Hospitality",
    category: "Hospitality & Dining",
    image: "/work/mala-project.webp",
    description:
      "Vibrant bilingual restaurant website combining expressive Chinese calligraphy, playful colour contrast and clear ordering and reservation links.",
    highlights: [
      "Bilingual English and Chinese navigation",
      "Expressive animated brand visual hero",
      "Direct Order, Reserve and Cater pathways",
    ],
  },
  {
    id: "jakobsen-copenhagen",
    index: "15",
    name: "Jakobsen Copenhagen",
    url: "https://jakobsencopenhagen.com",
    displayUrl: "jakobsencopenhagen.com",
    industry: "Furniture and Product Design",
    category: "E-commerce & Product",
    image: "/work/jakobsen-copenhagen.webp",
    description:
      "Copenhagen furniture and product design website anchored by warm lifestyle photography, Scandinavian restraint and a simple multilingual header.",
    highlights: [
      "Full-bleed interior studio photography",
      "Products, Retailers and Stories navigation",
      "Clean EN / DE language toggle",
    ],
  },
  {
    id: "cenee",
    index: "16",
    name: "Cénée",
    url: "https://www.cenee-paris.com/en",
    displayUrl: "cenee-paris.com",
    industry: "Beauty and Cosmetics",
    category: "E-commerce & Product",
    image: "/work/cenee.webp",
    description:
      "Dermo-active beauty flagship uniting split full-bleed portrait and product photography with delicate serif typography and understated French retail navigation.",
    highlights: [
      "Split full-bleed beauty and still-life hero",
      "Centered serif logotype over dual imagery",
      "Clean Face, Eyes, Lips and Nails navigation",
    ],
  },
  {
    id: "grapa-studio",
    index: "17",
    name: "Grapa Studio",
    url: "https://studiograpa.com",
    displayUrl: "studiograpa.com",
    industry: "Interior Design and Architecture",
    category: "Interior & Architecture",
    image: "/work/grapa-studio.webp",
    description:
      "Warm, serene interior architecture website using full-bleed residential photography, delicate inline navigation and subtle slide counters.",
    highlights: [
      "Full-bleed residential photography slider",
      "Integrated horizontal navigation across the hero",
      "PT / EN toggle and slide counter (2 / 3)",
    ],
  },
];
