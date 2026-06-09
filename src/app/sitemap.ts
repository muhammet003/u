import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/seo";
import { properties } from "@/lib/data/properties";
import { landListings } from "@/lib/data/land";
import { blogPosts } from "@/lib/data/blog";

const staticPaths = ["", "/properties", "/land", "/about", "/services", "/blog", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "daily",
        priority: path === "" ? 1 : 0.8,
      });
    }

    for (const property of properties) {
      entries.push({
        url: `${siteConfig.url}/${locale}/properties/${property.slug}`,
        lastModified: new Date(property.createdAt),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }

    for (const land of landListings) {
      entries.push({
        url: `${siteConfig.url}/${locale}/land/${land.slug}`,
        lastModified: new Date(land.createdAt),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }

    for (const post of blogPosts) {
      entries.push({
        url: `${siteConfig.url}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
