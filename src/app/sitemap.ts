import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/ourWork";
import { PRODUCTS, STORE_CATEGORIES } from "@/data/store";
import { STORIES } from "@/data/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://beejom.example";
  const staticRoutes = ["", "/stay", "/our-work", "/store", "/stories", "/about", "/visit"];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  for (const project of PROJECTS) {
    entries.push({
      url: `${baseUrl}/our-work/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const cat of STORE_CATEGORIES) {
    entries.push({
      url: `${baseUrl}/store/category/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.65,
    });
  }

  for (const product of PRODUCTS) {
    entries.push({
      url: `${baseUrl}/store/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.65,
    });
  }

  for (const story of STORIES) {
    entries.push({
      url: `${baseUrl}/stories/${story.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.65,
    });
  }

  return entries;
}
