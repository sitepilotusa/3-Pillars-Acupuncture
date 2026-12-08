import { siteUrl } from "./lib/seo";

export default function sitemap() {
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/acupuncture`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/ayurveda`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/herbal-medicine`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...[
      "/cupping",
      "/nutrition-therapy",
      "/conditions",
      "/conditions/pain-management",
      "/conditions/headaches-migraines",
      "/conditions/anxiety-stress-sleep",
      "/conditions/digestive-health",
      "/conditions/womens-health-fertility",
      "/acupuncture-lakewood-co",
    ].map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    {
      url: `${siteUrl}/about`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/community-partners`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
