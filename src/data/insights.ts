export interface InsightArticle {
  slug: string;
  title: string;
  topic:
    | "Website design for small businesses"
    | "Search engine optimisation"
    | "Google Business Profile optimisation"
    | "AI video advertising"
    | "Branding and digital presence";
  excerpt: string;
  publishedAt?: string;
  author?: string;
  body: string[];
  published: boolean;
}

/**
 * Extensible Insights architecture.
 * Do not publish placeholder, thin or unverified articles.
 * Add articles here and expose an /insights route + sitemap entry only once
 * real written content is ready and `published: true` is set.
 */
export const INSIGHT_ARTICLES: InsightArticle[] = [];

export const PUBLISHED_INSIGHTS = INSIGHT_ARTICLES.filter(
  (article) => article.published
);
