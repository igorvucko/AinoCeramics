"use client"

import { useState } from "react"
import { addVariantToCart } from "@/lib/shopify-cart"

export default function AddToCart({
  variantId,
  available,
}: {
  variantId?: string
  available: boolean
}) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const [added, setAdded] = useState(false)

  async function onAdd() {
    if (!variantId || !available) return
    setPending(true)
    setError("")
    try {
      const cart = await addVariantToCart(variantId)
      setAdded(true)
      if (cart.checkoutUrl) window.location.assign(cart.checkoutUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : "The piece could not be added.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={onAdd}
        disabled={!available || !variantId || pending}
        className="w-full bg-ink px-8 py-4 font-sans text-[11px] uppercase tracking-[0.22em] text-ivory transition hover:bg-taupe focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-stone/40"
      >
        {pending ? "Opening checkout\u2026" : available ? (added ? "Added" : "Add to cart") : "Sold out"}
      </button>
      {error && (
        <p className="mt-3 text-center text-[11px] italic text-stone" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
