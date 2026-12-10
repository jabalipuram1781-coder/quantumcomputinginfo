import postsCache from "./posts-cache.json";
import type { Article } from "./content";

export interface ArticleWithContent extends Article {
  /** Raw MDX body content */
  content: string;
}

const fullPosts = postsCache as ArticleWithContent[];

/**
 * Retrieve every published post including full MDX body content.
 * Only use in statically generated contexts (e.g. RSS feed) to avoid
 * bundling full post bodies into client or edge bundles.
 */
export async function getAllPostsWithContent(): Promise<ArticleWithContent[]> {
  return fullPosts;
}

/**
 * Fetch a single post (including full MDX body content) by its slug.
 */
export async function getPostBySlug(slug: string): Promise<ArticleWithContent | null> {
  return fullPosts.find((p) => p.slug === slug) ?? null;
}
