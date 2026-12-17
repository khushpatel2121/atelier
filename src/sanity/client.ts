import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

// Public identifiers (not secrets): the dataset is public and only published content is read,
// so no token is needed. Override with env vars if the project ever moves again.
export const projectId = process.env.SANITY_PROJECT_ID ?? "o3q5f6fi";
export const dataset = process.env.SANITY_DATASET ?? "production";

export const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-02-19",
  // Read straight from the API, not Sanity's CDN: results are cached by Next (see content.ts) and
  // refreshed by the publish webhook, which fires before the CDN has updated.
  useCdn: false,
  perspective: "published",
});

export const imageBuilder = createImageUrlBuilder({ projectId, dataset });
