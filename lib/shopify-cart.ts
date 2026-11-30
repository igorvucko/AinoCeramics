const CART_KEY = "aino-cart"

export type StoredCart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
}

function endpoint() {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN
  if (!domain || !token) return null
  return {
    url: `https://${domain}/api/2024-01/graphql.json`,
    token,
  }
}

async function storefront<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const config = endpoint()
  if (!config) throw new Error("Shopify is not configured.")

  const result = await fetch(config.url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": config.token,
    },
    body: JSON.stringify({ query, variables }),
  })

  const body = await result.json()
  if (body.errors?.length) {
    throw new Error(body.errors.map((error: { message: string }) => error.message).join(", "))
  }
  return body.data as T
}

export function readCart(): StoredCart | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(CART_KEY)
    return raw ? (JSON.parse(raw) as StoredCart) : null
  } catch {
    return null
  }
}

export function writeCart(cart: StoredCart | null) {
  if (typeof window === "undefined") return
  if (!cart) window.localStorage.removeItem(CART_KEY)
  else window.localStorage.setItem(CART_KEY, JSON.stringify(cart))
  window.dispatchEvent(new Event("aino-cart"))
}

type CartPayload = {
  cart: StoredCart | null
  userErrors: { message: string }[]
}

export async function addVariantToCart(variantId: string): Promise<StoredCart> {
  const existing = readCart()

  if (existing) {
    try {
      const data = await storefront<{
        cartLinesAdd: CartPayload
      }>(
        `mutation Add($cartId: ID!, $lines: [CartLineInput!]!) {
          cartLinesAdd(cartId: $cartId, lines: $lines) {
            cart { id checkoutUrl totalQuantity }
            userErrors { message }
          }
        }`,
        { cartId: existing.id, lines: [{ merchandiseId: variantId, quantity: 1 }] }
      )
      const payload = data.cartLinesAdd
      if (payload.userErrors?.length) throw new Error(payload.userErrors[0].message)
      if (!payload.cart) throw new Error("Cart could not be updated.")
      writeCart(payload.cart)
      return payload.cart
    } catch {
      writeCart(null)
    }
  }

  const created = await storefront<{ cartCreate: CartPayload }>(
    `mutation Create($lines: [CartLineInput!]!) {
      cartCreate(input: { lines: $lines }) {
        cart { id checkoutUrl totalQuantity }
        userErrors { message }
      }
    }`,
    { lines: [{ merchandiseId: variantId, quantity: 1 }] }
  )

  const payload = created.cartCreate
  if (payload.userErrors?.length) throw new Error(payload.userErrors[0].message)
  if (!payload.cart) throw new Error("Cart could not be created.")
  writeCart(payload.cart)
  return payload.cart
}
