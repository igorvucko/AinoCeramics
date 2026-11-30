"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { readCart, type StoredCart } from "@/lib/shopify-cart"

const CartContext = createContext<StoredCart | null>(null)

export function useCart() {
  return useContext(CartContext)
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<StoredCart | null>(null)

  useEffect(() => {
    const sync = () => setCart(readCart())
    sync()
    window.addEventListener("aino-cart", sync)
    window.addEventListener("storage", sync)
    return () => {
      window.removeEventListener("aino-cart", sync)
      window.removeEventListener("storage", sync)
    }
  }, [])

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>
}
