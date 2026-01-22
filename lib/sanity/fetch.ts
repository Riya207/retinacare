import { client } from "./client";
import {
  blogPostBySlugQuery,
  blogPostSlugsQuery,
  blogPostsQuery,
} from "./queries";
import type { BlogPost } from "./types";

export async function getBlogPosts(): Promise<BlogPost[]> {
  return client.fetch(blogPostsQuery);
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  return client.fetch(blogPostBySlugQuery, { slug });
}

export async function getBlogPostSlugs(): Promise<{ slug: string }[]> {
  return client.fetch(blogPostSlugsQuery);
}
