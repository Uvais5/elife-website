import type { MetadataRoute } from "next";
import { elifeSpecialties, shopProductCatalog } from "@/data/elifeData";

const BASE_URL = "https://elife.clinic/en";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/get-started",
    "/treatments",
    "/products",
    "/cosmetics",
    "/guide",
    "/about",
    "/sitemap",
    "/privacy",
    "/terms",
    "/legal",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const treatmentRoutes = elifeSpecialties.map((spec) => ({
    url: `${BASE_URL}/treatments/${spec.slug}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const productRoutes = shopProductCatalog.map((prod) => ({
    url: `${BASE_URL}/products/${prod.slug}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...treatmentRoutes, ...productRoutes];
}
