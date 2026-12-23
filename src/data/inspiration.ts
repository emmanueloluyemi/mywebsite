export type InspirationCategory =
  | "Agencies & Studios"
  | "Technology & SaaS"
  | "Architecture & Design"
  | "Product & E-commerce"
  | "Lifestyle & Industry";

export interface InspirationSite {
  id: string;
  index: string;
  name: string;
  url: string;
  displayUrl: string;
  industry: string;
  category: InspirationCategory;
  image: string;
  description: string;
  featured?: boolean;
  size: "wide" | "tall" | "standard";
}

export const INSPIRATION_FILTERS: Array<"All" | InspirationCategory> = [
  "All",
  "Agencies & Studios",
  "Technology & SaaS",
  "Architecture & Design",
  "Product & E-commerce",
  "Lifestyle & Industry",
];

export const INSPIRATION_SITES: InspirationSite[] = [
  {
    id: "snohetta",
    index: "01",
    name: "Snøhetta",
    url: "https://www.snohetta.com",
    displayUrl: "snohetta.com",
    industry: "Architecture & Interior Design",
    category: "Architecture & Design",
    image: "/inspiration/snohetta.webp",
    description:
      "A restrained, gallery-paced architectural monograph that pairs dark negative space with crisp typography and horizontal project framing so structural photography commands immediate focus.",
    featured: true,
    size: "wide",
  },
  {
    id: "linear",
    index: "02",
    name: "Linear",
    url: "https://linear.app",
    displayUrl: "linear.app",
    industry: "Technology & Software",
    category: "Technology & SaaS",
    image: "/inspiration/linear.webp",
    description:
      "Precision dark-mode software storytelling that puts real interface craftsmanship front and centre through calm hierarchy, sharp typography and purposeful micro-interactions.",
    featured: true,
    size: "standard",
  },
  {
    id: "stripe",
    index: "03",
    name: "Stripe",
    url: "https://stripe.com",
    displayUrl: "stripe.com",
    industry: "Finance & Fintech",
    category: "Technology & SaaS",
    image: "/inspiration/stripe.webp",
    description:
      "A benchmark in technical clarity and visual polish, blending fluid motion graphics, disciplined grids and straightforward product explanations for complex financial infrastructure.",
    featured: true,
    size: "standard",
  },
  {
    id: "teenage-engineering",
    index: "04",
    name: "Teenage Engineering",
    url: "https://teenage.engineering",
    displayUrl: "teenage.engineering",
    industry: "E-commerce & Industrial Product",
    category: "Product & E-commerce",
    image: "/inspiration/teenage-engineering.webp",
    description:
      "Unmistakable industrial design translated directly into the browser through tactile iconography, disciplined grid geometry and bold monochromatic restraint.",
    featured: true,
    size: "wide",
  },
  {
    id: "leica",
    index: "05",
    name: "Leica Camera",
    url: "https://leica-camera.com/en-int",
    displayUrl: "leica-camera.com",
    industry: "Photography & Optics",
    category: "Product & E-commerce",
    image: "/inspiration/leica.webp",
    description:
      "Luxury optical heritage presented with full-bleed monochrome hardware photography, confident red brand accents and quiet editorial product navigation.",
    featured: true,
    size: "wide",
  },
  {
    id: "pentagram",
    index: "06",
    name: "Pentagram",
    url: "https://www.pentagram.com",
    displayUrl: "pentagram.com",
    industry: "Corporate Design & Branding",
    category: "Agencies & Studios",
    image: "/inspiration/pentagram.webp",
    description:
      "An editorial showcase where oversized typographic identity systems sit effortlessly inside a crisp white frame with smart discipline-based project discovery.",
    featured: true,
    size: "standard",
  },
  {
    id: "instrument",
    index: "07",
    name: "Instrument",
    url: "https://www.instrument.com",
    displayUrl: "instrument.com",
    industry: "Creative Agency & Digital Studio",
    category: "Agencies & Studios",
    image: "/inspiration/instrument.webp",
    description:
      "Commanding ultra-wide display typography balanced with pill navigation, warm off-white editorial framing and confident pacing around featured case studies.",
    size: "standard",
  },
  {
    id: "work-co",
    index: "08",
    name: "Work & Co",
    url: "https://work.co",
    displayUrl: "work.co",
    industry: "Digital Product Agency",
    category: "Agencies & Studios",
    image: "/inspiration/work-co.webp",
    description:
      "Swiss-inspired minimalism that strips away decorative noise so sharp copywriting, stark contrast and a disciplined red-and-black palette lead the conversation.",
    size: "standard",
  },
  {
    id: "analogue",
    index: "09",
    name: "Analogue",
    url: "https://www.analogue.co",
    displayUrl: "analogue.co",
    industry: "Hardware & Consumer Tech",
    category: "Product & E-commerce",
    image: "/inspiration/analogue.webp",
    description:
      "Atmospheric studio product photography on deep matte black, proving how minimal navigation and careful lighting elevate specialist hardware into collectible design.",
    size: "wide",
  },
  {
    id: "rivian",
    index: "10",
    name: "Rivian",
    url: "https://rivian.com",
    displayUrl: "rivian.com",
    industry: "Automotive",
    category: "Lifestyle & Industry",
    image: "/inspiration/rivian.webp",
    description:
      "Editorial automotive storytelling that balances large-format lifestyle photography with clear vehicle positioning and structured calls to explore further.",
    size: "wide",
  },
  {
    id: "notion",
    index: "11",
    name: "Notion",
    url: "https://www.notion.com",
    displayUrl: "notion.com",
    industry: "SaaS & Productivity",
    category: "Technology & SaaS",
    image: "/inspiration/notion.webp",
    description:
      "Warm, approachable software communication combining confident headline typography, generous breathing room and realistic product window previews.",
    size: "standard",
  },
  {
    id: "figma",
    index: "12",
    name: "Figma",
    url: "https://www.figma.com",
    displayUrl: "figma.com",
    industry: "Collaborative Software & Design",
    category: "Technology & SaaS",
    image: "/inspiration/figma.webp",
    description:
      "Clean, inviting layout structure that mirrors the collaborative clarity of the platform itself while keeping complex product ecosystems easy to browse.",
    size: "standard",
  },
  {
    id: "brilliant",
    index: "13",
    name: "Brilliant",
    url: "https://brilliant.org",
    displayUrl: "brilliant.org",
    industry: "Education & Learning Platforms",
    category: "Lifestyle & Industry",
    image: "/inspiration/brilliant.webp",
    description:
      "Thoughtful edtech presentation using calm editorial serif headings, clear audience pathways and tactile interactive lesson previews that show how learning feels.",
    size: "standard",
  },
  {
    id: "headspace",
    index: "14",
    name: "Headspace",
    url: "https://www.headspace.com",
    displayUrl: "headspace.com",
    industry: "Healthcare & Wellness",
    category: "Lifestyle & Industry",
    image: "/inspiration/headspace.webp",
    description:
      "Human-centred wellness design using soft neutral surfaces, clear service segmentation and reassuring tone to lower friction for first-time visitors.",
    size: "standard",
  },
  {
    id: "allpress",
    index: "15",
    name: "Allpress Espresso",
    url: "https://www.allpressespresso.com",
    displayUrl: "allpressespresso.com",
    industry: "Food & Beverage",
    category: "Lifestyle & Industry",
    image: "/inspiration/allpress.webp",
    description:
      "Rich dark espresso tones paired with warm craft photography and crisp retail navigation that translate physical coffeehouse atmosphere directly to the web.",
    size: "wide",
  },
  {
    id: "apple",
    index: "16",
    name: "Apple",
    url: "https://www.apple.com",
    displayUrl: "apple.com",
    industry: "Consumer Electronics & Retail",
    category: "Product & E-commerce",
    image: "/inspiration/apple.webp",
    description:
      "Disciplined global retail hierarchy using unmistakable typographic clarity, crisp focal points and effortless navigation across vast product lines.",
    size: "standard",
  },
  {
    id: "loom",
    index: "17",
    name: "Loom",
    url: "https://www.loom.com",
    displayUrl: "loom.com",
    industry: "Video & Communication SaaS",
    category: "Technology & SaaS",
    image: "/inspiration/loom.webp",
    description:
      "Focused single-message hero composition that communicates product utility immediately with crisp primary actions and balanced whitespace.",
    size: "standard",
  },
];
