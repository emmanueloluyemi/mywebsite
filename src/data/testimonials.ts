export interface ClientTestimonial {
  id: string;
  rating: number;
  ratingLabel: string;
  project: string;
  category: string;
  date: string;
  platform: "Upwork";
  quote: string;
  featured?: boolean;
  published: boolean;
}

/**
 * Published public Upwork reviews only.
 * Exact client wording is preserved verbatim — do not shorten or rewrite.
 *
 * NOTE: A fourth piece of feedback from a private Upwork conversation
 * (VELTRIX / Younes) is intentionally kept unpublished and must NOT be
 * added to public rendering until explicit client permission is obtained.
 */
export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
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

export const PUBLISHED_TESTIMONIALS = CLIENT_TESTIMONIALS.filter(
  (item) => item.published
);
