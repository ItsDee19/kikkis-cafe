import type { MetadataRoute } from "next";

// TODO: replace with the production domain once deployed.
const SITE_URL = "https://kikkis-cafe.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
