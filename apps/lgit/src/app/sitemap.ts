import type { MetadataRoute } from "next";

export const revalidate = 60;

// Production domain. NEXT_PUBLIC_SITE_URL overrides for previews/local.
const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://git-consult.group"
).replace(/\/$/, "");

// Public, indexable routes owned by THIS app. /services and /creative belong
// to the Rogue app (rogue.berlin) and must not be listed on this domain.
const STATIC_ROUTES = [
  "",
  "/auftritt",
  "/about",
  "/contact",
  "/legal/impressum",
  "/legal/privacy",
  "/legal/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
  }));
}
