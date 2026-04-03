import type { MetadataRoute } from "next";

const SITE_URL = "https://www.devisassurancelaval.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const mainPages = [
    { url: SITE_URL, priority: 1.0, changeFrequency: "monthly" as const },
    {
      url: `${SITE_URL}/assurance-auto`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${SITE_URL}/assurance-2-roues`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${SITE_URL}/devis-gratuit`,
      priority: 1.0,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${SITE_URL}/mentions-legales`,
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  const seoPages = [
    "/assurance-auto-laval",
    "/assurance-jeune-conducteur-laval",
    "/assurance-malusse-resilie-laval",
    "/assurance-taxi-vtc-laval",
    "/assurance-moto-scooter-laval",
    "/assurance-voiture-sans-permis-laval",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  return [...mainPages, ...seoPages].map((page) => ({
    ...page,
    lastModified: now,
  }));
}
