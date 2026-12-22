export type WorkCategory =
  | "Website Design"
  | "Website Development"
  | "E-commerce"
  | "Branding and Identity"
  | "Web Applications"
  | "SaaS and Digital Products"
  | "Creative and Interactive Experiences";

export interface WorkProject {
  id: string;
  index: string;
  name: string;
  url: string;
  displayUrl: string;
  industry: string;
  category: WorkCategory;
  designStyle: string;
  image?: string;
  description: string;
  notableFeatures: string;
  interactionHighlights: string;
  location?: string;
}

export const WORK_CATEGORIES: Array<"All" | WorkCategory> = [
  "All",
  "Website Design",
  "Website Development",
  "E-commerce",
  "Branding and Identity",
  "Creative and Interactive Experiences",
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "haadad-studio",
    index: "01",
    name: "Haadad Studio",
    url: "https://www.haadaddesign.com/",
    displayUrl: "haadaddesign.com",
    industry: "Interior design and renovation",
    location: "Lagos",
    category: "Creative and Interactive Experiences",
    designStyle: "Warm, dark editorial with a cinematic photo mosaic",
    image: "/work/haadad-studio.png",
    description:
      "A warm, dark editorial website built around a tiled photo mosaic behind a cream and terracotta serif headline with numbered chapter navigation.",
    notableFeatures:
      "Tiled project and site photography behind serif display type, paired with small-caps location labels.",
    interactionHighlights:
      "Numbered 00 to 05 chapter slider with arrow controls, a 3D Space navigation item and smooth scrolling.",
  },
  {
    id: "gee-interior",
    index: "02",
    name: "Gee Interior",
    url: "https://geeinterior.com/",
    displayUrl: "geeinterior.com",
    industry: "Interior design",
    location: "Lagos",
    category: "Website Design",
    designStyle: "Deep navy luxury with expressive mixed typography",
    image: "/work/gee-interior.png",
    description:
      "An interior design presentation combining solid serif, gold outline and italic accents with a framed hero photograph over a subtle dot-grid backdrop.",
    notableFeatures:
      "Stacked mixed-type hero headline, gold-framed project photograph and restrained grid texture.",
    interactionHighlights:
      "Direct path across Portfolio, Services and Process with a single persistent consultation call to action.",
  },
  {
    id: "studio-dado",
    index: "03",
    name: "Studio DADO",
    url: "https://www.studiodado.com/",
    displayUrl: "studiodado.com",
    industry: "Hospitality interior design",
    location: "Miami",
    category: "Branding and Identity",
    designStyle: "Soft, earthy minimalism",
    image: "/work/studio-dado.png",
    description:
      "A story-led hospitality interior design website pairing calm earthy minimalism with project tagging across guestrooms, spas and public spaces.",
    notableFeatures:
      "Branded monogram intro screen, manifesto headline and space-type project categorisation.",
    interactionHighlights:
      "Animated intro transition leading into a narrative homepage layout.",
  },
  {
    id: "lpas",
    index: "04",
    name: "LPAS Architecture + Interiors",
    url: "https://lpas.com/",
    displayUrl: "lpas.com",
    industry: "Architecture",
    location: "Sacramento and Oakland",
    category: "Website Development",
    designStyle: "Clean, process-driven corporate",
    image: "/work/lpas.png",
    description:
      "A structured architecture and interiors platform featuring a sector carousel, category project counts and a concise process statement.",
    notableFeatures:
      "Sector carousel spanning housing to commercial work alongside visible project counts per category.",
    interactionHighlights:
      "Device-aware exploration prompts and scroll-driven sector reveals.",
  },
  {
    id: "studio-rhe",
    index: "05",
    name: "Studio RHE",
    url: "https://studiorhe.com/",
    displayUrl: "studiorhe.com",
    industry: "Architecture",
    location: "London",
    category: "Creative and Interactive Experiences",
    designStyle: "Bold, confident architectural editorial",
    image: "/work/studio-rhe.png",
    description:
      "An architectural editorial experience anchored by oversized project panels, a percentage preloader counter and a dedicated Journal section.",
    notableFeatures:
      "Heritage counter intro, large-format project panels and integrated studio journal.",
    interactionHighlights:
      "Percentage preloader transitioning into large image reveals across featured projects.",
  },
  {
    id: "oh-les-fleurs",
    index: "06",
    name: "Oh les Fleurs !",
    url: "https://www.ohlesfleurs.com/",
    displayUrl: "ohlesfleurs.com",
    industry: "Florist",
    location: "Lille, France",
    category: "E-commerce",
    designStyle: "Fresh, colourful artisan e-commerce",
    image: "/work/oh-les-fleurs.png",
    description:
      "An artisan online florist balancing poetic editorial storytelling with seasonal bouquet edits, plant browsing and direct local ordering.",
    notableFeatures:
      "Seasonal bouquet collections, plant section and craft story detailing florist practice.",
    interactionHighlights:
      "Working storefront supporting bouquet size and pricing variations with rapid local delivery options.",
  },
  {
    id: "gosha",
    index: "07",
    name: "goshá",
    url: "https://goshaflowers.com/",
    displayUrl: "goshaflowers.com",
    industry: "Luxury florist",
    location: "Dubai",
    category: "E-commerce",
    designStyle: "Poetic, lowercase art-gallery aesthetic",
    image: "/work/gosha.png",
    description:
      "A floral design storefront shaped by an all-lowercase editorial voice and numbered seasonal edits covering flowers, candles and objects.",
    notableFeatures:
      "Lowercase typographic voice with numbered edits functioning as primary navigation.",
    interactionHighlights:
      "Online shop supporting same-day delivery across curated floral and object collections.",
  },
  {
    id: "ombia-studio",
    index: "08",
    name: "Ōmbia Studio",
    url: "https://ombiastudio.com/",
    displayUrl: "ombiastudio.com",
    industry: "Ceramics and furniture studio",
    location: "Los Angeles",
    category: "Branding and Identity",
    designStyle: "Gallery-like, museum-catalogue minimalism",
    image: "/work/ombia-studio.png",
    description:
      "A sparse catalogue-style presentation treating handmade ceramics and furniture like museum plates with numbered labels and exact dimensions.",
    notableFeatures:
      "Figure-numbered product labels paired with concise dimensional specifications.",
    interactionHighlights:
      "Line-drawn intro animation resolving into an uncluttered product index.",
  },
  {
    id: "post-familiar",
    index: "09",
    name: "Post Familiar Wine",
    url: "https://postfamiliar.com/",
    displayUrl: "postfamiliar.com",
    industry: "Independent winery",
    location: "Portland, Oregon",
    category: "Branding and Identity",
    designStyle: "Playful type-led packaging aesthetic",
    image: "/work/post-familiar.png",
    description:
      "A distinctive type-led winery storefront using bracketed copy, rotating brand values and a seasonal release shop with club sign-up.",
    notableFeatures:
      "Bracketed typographic headlines, rotating descriptive keywords and press quote strip.",
    interactionHighlights:
      "Opening screen leading directly into seasonal wine drops and club membership.",
  },
  {
    id: "finca-ses-talaioles",
    index: "10",
    name: "Finca Ses Talaioles",
    url: "https://sestalaioles.com/",
    displayUrl: "sestalaioles.com",
    industry: "Family winery",
    location: "Mallorca",
    category: "E-commerce",
    designStyle: "Sun-washed Mediterranean storytelling",
    image: "/work/finca-ses-talaioles.png",
    description:
      "A Mediterranean winery website combining family heritage storytelling and chaptered wine collections with an integrated retail cart.",
    notableFeatures:
      "Editorial hero framing, family quote and numbered wine-line chapters.",
    interactionHighlights:
      "Integrated cart featuring per-litre pricing details and age verification notice.",
  },
  {
    id: "ceremony-coffee",
    index: "11",
    name: "Ceremony Coffee Roasters",
    url: "https://ceremonycoffee.com/",
    displayUrl: "ceremonycoffee.com",
    industry: "Specialty coffee roaster and cafés",
    location: "Annapolis, MD",
    category: "E-commerce",
    designStyle: "Bright, friendly product-led",
    description:
      "A product-focused specialty coffee storefront bringing origin notes, flavour profiles, subscriptions, pickup ordering and wholesale paths together.",
    notableFeatures:
      "Coffee cards highlighting origin and tasting notes beneath a seasonal hero.",
    interactionHighlights:
      "Quick Add controls alongside subscribe-and-save, order-ahead pickup and wholesale journeys.",
  },
  {
    id: "porem-barbershop",
    index: "12",
    name: "Porem Barbershop",
    url: "https://www.porembarbershop.nl/",
    displayUrl: "porembarbershop.nl",
    industry: "Barbershop",
    location: "Amsterdam",
    category: "Website Design",
    designStyle: "Street-photo hero with a dark UI card",
    image: "/work/porem-barbershop.png",
    description:
      "A conversion-focused local service website placing transparent pricing, live opening status and review signals directly above the fold.",
    notableFeatures:
      "Hero pricing display, Google review badge and live open status indicator.",
    interactionHighlights:
      "Two-tap booking widget for selecting location and treatment connected to Fresha.",
  },
  {
    id: "qissa",
    index: "13",
    name: "Qissa – A Tale of Food",
    url: "https://www.qissa.co.uk/",
    displayUrl: "qissa.co.uk",
    industry: "Indian restaurant",
    location: "Sevenoaks, Kent",
    category: "Creative and Interactive Experiences",
    designStyle: "Midnight-navy and gold fine dining",
    image: "/work/qissa.png",
    description:
      "A fine-dining website pairing deep navy and gold accents with narrative scroll chapters, clear reservation actions and a course-by-course menu explorer.",
    notableFeatures:
      "Gold reservation calls to action, story-led scroll cue and atmospheric dining imagery.",
    interactionHighlights:
      "Narrative scroll progression leading into an interactive course-by-course menu view.",
  },
  {
    id: "casa-momo",
    index: "14",
    name: "Casa Momo",
    url: "https://www.casamomo.at/",
    displayUrl: "casamomo.at",
    industry: "Boutique holiday apartments",
    location: "Graz, Austria",
    category: "Website Design",
    designStyle: "Warm, characterful typographic",
    image: "/work/casa-momo.png",
    description:
      "A boutique apartment website pairing custom display typography with clear room dimensions, guest capacities and a personal host introduction.",
    notableFeatures:
      "Named apartment listings showing size and capacity alongside a warm host profile.",
    interactionHighlights:
      "Animated letter-stagger typographic accents across primary booking prompts.",
  },
  {
    id: "pale-hall",
    index: "15",
    name: "Palé Hall",
    url: "https://palehall.co.uk/",
    displayUrl: "palehall.co.uk",
    industry: "Country-house hotel",
    location: "Snowdonia, Wales",
    category: "Website Design",
    designStyle: "Quiet heritage luxury",
    image: "/work/pale-hall.png",
    description:
      "A calm heritage hotel experience organised cleanly around Stay, Dine and Explore paths, showcasing estate experiences alongside direct booking.",
    notableFeatures:
      "Three-pillar navigation with editorial descriptions of estate experiences.",
    interactionHighlights:
      "Measured pacing with clear, distraction-free reservation pathways.",
  },
  {
    id: "moke-valley",
    index: "16",
    name: "Moke Valley",
    url: "https://mokevalley.co.nz/",
    displayUrl: "mokevalley.co.nz",
    industry: "Single-cabin retreat",
    location: "Queenstown, New Zealand",
    category: "Website Design",
    designStyle: "Split-screen, nature-cut-out collage",
    image: "/work/moke-valley.png",
    description:
      "A distinctive split-screen retreat website pairing organic cropped landscape imagery with calm earth tones and concise cabin specifications.",
    notableFeatures:
      "Organic cropped photography beside an olive panel and concise headline copy.",
    interactionHighlights:
      "Split-screen layout with minimal navigation leading directly to cabin details.",
  },
  {
    id: "sakai-kids-dental",
    index: "17",
    name: "Sakai Kids Dental Clinic",
    url: "https://sakai-kids-dc.com/",
    displayUrl: "sakai-kids-dc.com",
    industry: "Children's dental clinic",
    location: "Inazawa, Japan",
    category: "Website Design",
    designStyle: "Playful, gentle and family-friendly",
    image: "/work/sakai-kids-dental.png",
    description:
      "A warm healthcare website designed specifically for young patients and parents using soft organic masks, gentle colour accents and vertical Japanese typography.",
    notableFeatures:
      "Cloud-shaped photo masks, playful illustration touches and vertical editorial text.",
    interactionHighlights:
      "Numbered slide indicators paired with soft animated content reveals.",
  },
];
