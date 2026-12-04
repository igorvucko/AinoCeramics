import { shopifyFetch } from "@/services/shopify_client/page"
import type { ShopifyProductEdge, ShopifyProduct } from "@/types/shopify/page"

const PRODUCT_FIELDS = `
  id
  title
  handle
  description
  variants(first: 10) {
    edges {
      node {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
      }
    }
  }
`

const IMAGE_FIELDS = `
  url
  altText
  width
  height
`

function shopifyConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN &&
      process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN
  )
}

export async function getProducts(first: number = 10): Promise<ShopifyProductEdge[]> {
  if (!shopifyConfigured()) return []

  const query = `
    query GetProducts($first: Int!) {
      products(first: $first) {
        edges {
          node {
            ${PRODUCT_FIELDS}
            images(first: 1) {
              edges {
                node {
                  ${IMAGE_FIELDS}
                }
              }
            }
          }
        }
      }
    }
  `

  try {
    const response = await shopifyFetch({ query, variables: { first } })
    return response.data?.products?.edges ?? []
  } catch (error) {
    console.error("Could not load products:", error)
    return []
  }
}

export async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  if (!shopifyConfigured()) return null

  const query = `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        ${PRODUCT_FIELDS}
        descriptionHtml
        images(first: 8) {
          edges {
            node {
              ${IMAGE_FIELDS}
            }
          }
        }
      }
    }
  `

  const response = await shopifyFetch({ query, variables: { handle } })
  return response.data?.product ?? null
}
