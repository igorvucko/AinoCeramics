import type { MetadataRoute } from "next"
import { getProducts } from "@/services/product_shopify"

const base = "https://ainoceramics.com"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts(50)
  const paths = ["", "/works", "/studio", "/custom", "/for-designers", "/contact", "/shipping", "/privacy", "/terms"]

  return [
    ...paths.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...products.map(({ node }) => ({
      url: `${base}/products/${node.handle}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ]
}
