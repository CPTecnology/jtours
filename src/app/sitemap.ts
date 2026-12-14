import type { MetadataRoute } from "next";

import { experiences } from "@/src/data/experiences";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://jtourmaio.cv";

export default function sitemap(): MetadataRoute.Sitemap {
  const mainRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/booking",
    "/contact",
    "/destinations",
    "/experiences",
    "/gallery",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/experiences" ? 0.9 : 0.7,
  }));

  const experienceRoutes: MetadataRoute.Sitemap = experiences.map(
    (experience) => ({
      url: `${SITE_URL}/experiences/${experience.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  return [...mainRoutes, ...experienceRoutes];
}
