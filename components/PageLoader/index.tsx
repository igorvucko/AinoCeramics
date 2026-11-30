"use client"

import { useLayoutEffect, useState } from "react"
import { usePathname } from "next/navigation"

export default function PageLoader() {
  const pathname = usePathname()
  const [loading, setLoading] = useState(true)
  const [visible, setVisible] = useState(true)

  useLayoutEffect(() => {
    setLoading(true)
    setVisible(true)

    const fadeTimer = setTimeout(() => {
      setLoading(false)
    }, 1400)

    const removeTimer = setTimeout(() => {
      setVisible(false)
    }, 1900)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(removeTimer)
    }
  }, [pathname])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ivory transition-opacity duration-500 ${
        loading ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex flex-col items-center gap-10">
        <svg
          className="h-28 w-16 text-ink"
          viewBox="0 0 100 180"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle className="loader-circle loader-circle-top" cx="50" cy="32" r="13" />
          <circle className="loader-circle loader-circle-mid" cx="50" cy="90" r="17" />
          <circle className="loader-circle loader-circle-bot" cx="50" cy="148" r="21" />
        </svg>

        <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-stone">
          AINO Studio
        </p>
      </div>
    </div>
  )
}
