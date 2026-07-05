import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sanjayamotor.co.id",
      lastModified: new Date("2026-06-29"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
