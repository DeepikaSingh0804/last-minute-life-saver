import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://last-minute-life-saver-697119576339.asia-southeast1.run.app";
  
  const routes = ["", "/features", "/pricing", "/about", "/contact", "/login", "/signup"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString().split("T")[0],
      changeFrequency: "daily" as const,
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  return routes;
}
