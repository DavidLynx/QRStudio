import type { MetadataRoute } from "next";

// Replace this URL when QR Studio has its final production domain.
const siteUrl = "https://qrstudio.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
