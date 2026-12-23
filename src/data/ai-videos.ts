export type AiVideoCategory =
  | "AI Product Advertisements"
  | "AI UGC and Promotional Videos"
  | "Animated Commercial Concepts";

export interface AiVideoProject {
  id: string;
  index: string;
  title: string;
  category: AiVideoCategory;
  durationLabel: string;
  aspectRatio: "9:16";
  src: string;
  poster: string;
  description: string;
  note?: string;
  published: boolean;
}

export const AI_VIDEO_CATEGORIES: Array<"All" | AiVideoCategory> = [
  "All",
  "AI Product Advertisements",
  "AI UGC and Promotional Videos",
  "Animated Commercial Concepts",
];

/**
 * All 15 videos were downloaded from the supplied Google Drive folder,
 * visually inspected frame by frame, compressed for web playback where needed,
 * and paired with WebP poster thumbnails extracted from each video.
 * Speculative brand concepts are clearly noted so no client commission is implied.
 */
export const AI_VIDEO_PROJECTS: AiVideoProject[] = [
  {
    id: "ai-video-01",
    index: "01",
    title: "Leather Jacket Studio Showcase",
    category: "AI Product Advertisements",
    durationLabel: "0:31",
    aspectRatio: "9:16",
    src: "/ai-videos/video-01.mp4",
    poster: "/ai-videos/posters/video-01.webp",
    description:
      "Moody dark-studio fashion product film highlighting a black distressed leather jacket under dramatic overhead lighting.",
    published: true,
  },
  {
    id: "ai-video-02",
    index: "02",
    title: "Natural Haircare UGC Clip",
    category: "AI UGC and Promotional Videos",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-02.mp4",
    poster: "/ai-videos/posters/video-02.webp",
    description:
      "Soft daylight beauty portrait framed in a relatable creator-style format for short-form social haircare promotion.",
    published: true,
  },
  {
    id: "ai-video-03",
    index: "03",
    title: "Chocolate Bar Spotlight Concept",
    category: "AI Product Advertisements",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-03.mp4",
    poster: "/ai-videos/posters/video-03.webp",
    description:
      "Dramatic spotlighted confectionery product reveal set on a reflective dark surface for social advertising.",
    note: "Speculative concept video demonstrating product lighting and motion.",
    published: true,
  },
  {
    id: "ai-video-04",
    index: "04",
    title: "Editorial Handbag Runway Concept",
    category: "AI Product Advertisements",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-04.mp4",
    poster: "/ai-videos/posters/video-04.webp",
    description:
      "Minimal studio fashion sequence transitioning from a cream structured handbag close-up to a full-length studio walk.",
    note: "Self-initiated concept demonstration; not an official brand commission.",
    published: true,
  },
  {
    id: "ai-video-05",
    index: "05",
    title: "Everyday Slides UGC Ad",
    category: "AI UGC and Promotional Videos",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-05.mp4",
    poster: "/ai-videos/posters/video-05.webp",
    description:
      "Creator-led footwear advertisement combining warm indoor presentation, close-up product shots and crisp kinetic captions.",
    published: true,
  },
  {
    id: "ai-video-06",
    index: "06",
    title: "AI Insights Mobile App Promo",
    category: "AI UGC and Promotional Videos",
    durationLabel: "0:15",
    aspectRatio: "9:16",
    src: "/ai-videos/video-06.mp4",
    poster: "/ai-videos/posters/video-06.webp",
    description:
      "Talking-head mobile app walkthrough demonstrating a smartphone dashboard screen in a natural home setting.",
    published: true,
  },
  {
    id: "ai-video-07",
    index: "07",
    title: "Mechanical Keyboard Desk Setup",
    category: "AI UGC and Promotional Videos",
    durationLabel: "0:15",
    aspectRatio: "9:16",
    src: "/ai-videos/video-07.mp4",
    poster: "/ai-videos/posters/video-07.webp",
    description:
      "Tech creator-style video filmed at a dual-monitor workstation showcasing an RGB mechanical keyboard in use.",
    published: true,
  },
  {
    id: "ai-video-08",
    index: "08",
    title: "Real Estate App Walkthrough",
    category: "AI UGC and Promotional Videos",
    durationLabel: "0:15",
    aspectRatio: "9:16",
    src: "/ai-videos/video-08.mp4",
    poster: "/ai-videos/posters/video-08.webp",
    description:
      "Outdoor presenter-led property advertisement filmed outside a residential listing to introduce a mobile property app.",
    published: true,
  },
  {
    id: "ai-video-09",
    index: "09",
    title: "Sparkling Cola Animated Concept",
    category: "Animated Commercial Concepts",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-09.mp4",
    poster: "/ai-videos/posters/video-09.webp",
    description:
      "Bright 3D character animation ending on a splash-framed beverage product pack shot for vertical social feeds.",
    note: "Speculative concept video; not commissioned by or affiliated with Pepsi.",
    published: true,
  },
  {
    id: "ai-video-10",
    index: "10",
    title: "Curl Care 3D Product Ad",
    category: "Animated Commercial Concepts",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-10.mp4",
    poster: "/ai-videos/posters/video-10.webp",
    description:
      "Stylised 3D animated haircare advertisement illustrating frizz control and curl definition with benefit callouts.",
    note: "Concept demonstration created to showcase animated product storytelling.",
    published: true,
  },
  {
    id: "ai-video-11",
    index: "11",
    title: "Wireless Earbuds Lifestyle Ad",
    category: "Animated Commercial Concepts",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-11.mp4",
    poster: "/ai-videos/posters/video-11.webp",
    description:
      "Split-screen 3D animated commercial pairing running and commuter scenes with a confetti-framed product close-up.",
    published: true,
  },
  {
    id: "ai-video-12",
    index: "12",
    title: "Chocolate Chip Cookie Campaign",
    category: "Animated Commercial Concepts",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-12.mp4",
    poster: "/ai-videos/posters/video-12.webp",
    description:
      "Playful animated family snack spot transitioning from a kitchen moment into a chocolate-splash hero pack shot.",
    note: "Concept demonstration created for portfolio showcase.",
    published: true,
  },
  {
    id: "ai-video-13",
    index: "13",
    title: "Structured Handbag 3D Ad",
    category: "Animated Commercial Concepts",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-13.mp4",
    poster: "/ai-videos/posters/video-13.webp",
    description:
      "Sleek animated accessory advertisement moving from close-up leather hardware to a studio character shot and pedestal finale.",
    published: true,
  },
  {
    id: "ai-video-14",
    index: "14",
    title: "Aloe Vera Gel Skincare Spot",
    category: "Animated Commercial Concepts",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-14.mp4",
    poster: "/ai-videos/posters/video-14.webp",
    description:
      "Fresh 3D animated skincare commercial highlighting hydration texture and a water-splash product jar reveal.",
    note: "Concept demonstration created for portfolio showcase.",
    published: true,
  },
  {
    id: "ai-video-15",
    index: "15",
    title: "Summer Citrus Drink Promo",
    category: "Animated Commercial Concepts",
    durationLabel: "0:10",
    aspectRatio: "9:16",
    src: "/ai-videos/video-15.mp4",
    poster: "/ai-videos/posters/video-15.webp",
    description:
      "Sunlit poolside 3D animated beverage spot combining ice-cold product staging, citrus graphics and energetic callouts.",
    published: true,
  },
];

export const PUBLISHED_AI_VIDEOS = AI_VIDEO_PROJECTS.filter((v) => v.published);
