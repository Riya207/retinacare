import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

// Read client with CDN (for static/cached content)
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

// Live client without CDN (for real-time updates)
export const liveClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

// Write client (for server-side mutations only)
export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});
