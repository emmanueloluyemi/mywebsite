export interface UpworkReview {
  id: string;
  rating: number;
  ratingLabel: string;
  project: string;
  category: "AI Video Production";
  date: string;
  platform: "Upwork";
  quote: string;
  featured?: boolean;
  published: boolean;
}

export interface WebsiteTestimonial {
  id: string;
  clientName: string;
  project: string;
  category: "Website Design & Development";
  quote: string;
  published: boolean;
}

/**
 * 1. Direct website-client testimonials (no star ratings or surnames invented).
 * Exact client wording preserved verbatim.
 */
export const WEBSITE_TESTIMONIALS: WebsiteTestimonial[] = [
  {
    id: "website-samuel",
    clientName: "Samuel",
    project: "Business Website",
    category: "Website Design & Development",
    quote:
      "Emmanuel and the Digit Studio team went beyond design, translating my business needs into a website that communicates clearly, builds trust, and drives conversions. Exceptional attention to detail!",
    published: true,
  },
  {
    id: "website-kadijah",
    clientName: "Kadijah",
    project: "Studio Photography Portfolio Website",
    category: "Website Design & Development",
    quote:
      "Honestly, I really love the great work you did on my website. The design looks stunning, everything is properly arranged, and the website looks professional and easy to navigate. You paid attention to the little details, and I really appreciate that. I'm very satisfied with the outcome. Keep up the great work.",
    published: true,
  },
];

/**
 * 2. Published public Upwork reviews (AI video projects).
 * Exact client wording preserved verbatim.
 *
 * NOTE: A private Upwork conversation with Younes (VELTRIX — four
 * German-language vertical video advertisements) is intentionally kept
 * unpublished and must NOT be added to public rendering without permission.
 */
export const UPWORK_REVIEWS: UpworkReview[] = [
  {
    id: "upwork-short-form-ai-videos",
    rating: 5,
    ratingLabel: "5.0/5 stars",
    project: "AI Video Creator Needed for Short-Form Videos",
    category: "AI Video Production",
    date: "September–October 2026",
    platform: "Upwork",
    quote:
      "He did a great job with the AI video project. He understood what I wanted, was open to my feedback, and made the necessary adjustments. The final video came out really well, and I'm happy with the result. I'd definitely work with him again.",
    featured: true,
    published: true,
  },
  {
    id: "upwork-cinematic-video",
    rating: 5,
    ratingLabel: "5.0/5 stars",
    project: "AI Video Creator Needed for a 5-Minute Cinematic Video",
    category: "AI Video Production",
    date: "September 2026",
    platform: "Upwork",
    quote:
      "Great work on the 5-minute Korean cinematic video. Professional, creative, and delivered exactly what I needed. Highly recommended!",
    featured: false,
    published: true,
  },
  {
    id: "upwork-skincare-product-ad",
    rating: 5,
    ratingLabel: "5.0/5 stars",
    project: "AI Video Creator Needed to Create 5 High-Quality AI Videos",
    category: "AI Video Production",
    date: "September 2026",
    platform: "Upwork",
    quote:
      "I'm really happy with the skincare product ad. He understood what I wanted and the final result came out really nice. I'm impressed with the quality of the video and would be happy to work with him again.",
    featured: false,
    published: true,
  },
];

export const PUBLISHED_WEBSITE_TESTIMONIALS = WEBSITE_TESTIMONIALS.filter(
  (item) => item.published
);

export const PUBLISHED_UPWORK_REVIEWS = UPWORK_REVIEWS.filter(
  (item) => item.published
);
