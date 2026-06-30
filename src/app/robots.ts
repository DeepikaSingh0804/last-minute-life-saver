import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: "https://last-minute-life-saver-697119576339.asia-southeast1.run.app/sitemap.xml",
  };
}
