import { MetadataRoute } from "next";
import { getAreas, getArticles } from "@/lib/strapi";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kimberlybarreto.com.br";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [areas, { articles }] = await Promise.all([
    getAreas(),
    getArticles({ pageSize: 100 }),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/nossa-essencia`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/areas`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/contato`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const areaPages: MetadataRoute.Sitemap =
    areas.length > 0
      ? areas.map((a) => ({
          url: `${BASE_URL}/areas/${a.slug}`,
          lastModified: new Date(),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }))
      : [
          { url: `${BASE_URL}/areas/direito-de-familia`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
          { url: `${BASE_URL}/areas/direito-das-sucessoes`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
          { url: `${BASE_URL}/areas/direito-internacional-de-familia-e-sucessoes`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
          { url: `${BASE_URL}/areas/consultoria-juridica`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
        ];

  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${BASE_URL}/blog/${a.slug}`,
    lastModified: new Date(a.publishedAt || a.createdAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...areaPages, ...articlePages];
}
