import { client, liveClient } from "./client";
import {
  addonsQuery,
  blogPostBySlugQuery,
  blogPostSlugsQuery,
  blogPostsQuery,
  equipmentQuery,
  featuresQuery,
  pricingPackagesQuery,
} from "./queries";
import type {
  Addon,
  BlogPost,
  Equipment,
  Feature,
  PricingPackage,
} from "./types";

// Blog functions (using liveClient for real-time updates)
export async function getBlogPosts(): Promise<BlogPost[]> {
  return liveClient.fetch(blogPostsQuery);
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  return liveClient.fetch(blogPostBySlugQuery, { slug });
}

export async function getBlogPostSlugs(): Promise<{ slug: string }[]> {
  return liveClient.fetch(blogPostSlugsQuery);
}

// Pricing functions (using liveClient for real-time updates)
export async function getPricingPackages(): Promise<PricingPackage[]> {
  return liveClient.fetch(pricingPackagesQuery);
}

export async function getAddons(): Promise<Addon[]> {
  return liveClient.fetch(addonsQuery);
}

// Feature functions (using CDN client - less frequently updated)
export async function getFeatures(): Promise<Feature[]> {
  return client.fetch(featuresQuery);
}

// Equipment functions (using CDN client - less frequently updated)
export async function getEquipment(): Promise<Equipment[]> {
  return client.fetch(equipmentQuery);
}
