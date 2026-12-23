import type { MetadataRoute } from "next";
import { initiatives } from "@/content/initiatives";
import { siteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1 },
    { path: "/initiatives", priority: 0.9 },
    { path: "/portal", priority: 0.8 },
    { path: "/experience/speak", priority: 0.8 },
    { path: "/experience/gallery", priority: 0.7 },
    { path: "/experience/streak", priority: 0.6 },
    { path: "/community/circles", priority: 0.9 },
    { path: "/community/campuses", priority: 0.8 },
    { path: "/opportunities", priority: 0.9 },
    { path: "/roadmap", priority: 0.9 },
    { path: "/community/committee", priority: 0.7 },
    { path: "/community/announcements", priority: 0.6 },
    { path: "/community/team", priority: 0.4 },
    { path: "/programmes/immersion", priority: 0.8 },
    { path: "/programmes/startup", priority: 0.7 },
    { path: "/programmes/nutrients", priority: 0.7 },
    { path: "/partnerships", priority: 0.8 },
    { path: "/impact", priority: 0.7 },
  ];

  return [
    ...routes.map((r) => ({
      url: `${siteUrl}${r.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r.priority,
    })),
    ...initiatives.map((i) => ({
      url: `${siteUrl}/initiatives/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
