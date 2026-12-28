import type { MetadataRoute } from "next";
import { blogPosts } from "./data/blogs";
import { landingPages } from "./data/landing-pages";
import { brassProducts, products } from "./data/products";
import { brassSeoCategories } from "./data/brass-seo-categories";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://linhaogarden.com").replace(/\/$/, "");
const productTemplateUpdatedAt = "2026-10-20";
const latestDate = (itemDate: string | undefined, templateDate: string) =>
  itemDate && itemDate > templateDate ? itemDate : templateDate;

const corePages = [
  { path: "", lastModified: "2026-12-28", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/products", lastModified: "2026-12-28", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/products/materials/lead-free-brass", lastModified: "2026-12-28", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/products/materials/aluminum", lastModified: "2026-10-04", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/capabilities", lastModified: "2026-12-28", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/about", lastModified: "2026-11-19", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/resources", lastModified: "2026-12-25", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/contact", lastModified: "2026-12-28", changeFrequency: "monthly" as const, priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...corePages.map((page) => ({ ...page, url: `${siteUrl}${page.path}` })),
    ...landingPages.filter((page) => page.slug !== "oem-garden-tools-supplier").map((page) => ({
      url: `${siteUrl}/solutions/${page.slug}`,
      lastModified: latestDate(page.updatedAt, "2026-10-20"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogPosts.filter((post) => post.slug !== "how-to-specify-a-durable-hose-nozzle-range").map((post) => ({
      url: `${siteUrl}/resources/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...brassSeoCategories.filter((category) => brassProducts.some((product) => product.brassCategory === category.category)).map((category) => ({
      url: `${siteUrl}/products/categories/${category.slug}`,
      lastModified: category.updatedAt || "2026-09-28",
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...products.filter((product) => product.indexable).map((product) => ({
      url: `${siteUrl}/products/${product.slug}`,
      lastModified: latestDate(product.updatedAt, productTemplateUpdatedAt),
      changeFrequency: "monthly" as const,
      priority: product.category === "Brass Fittings & Valves" ? 0.8 : 0.7,
    })),
  ];
}

