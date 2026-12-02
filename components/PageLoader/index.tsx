"use client"

import { useLayoutEffect, useState } from "react"

export default function PageLoader() {
  const [phase, setPhase] = useState<"hidden" | "in" | "out">("hidden")

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || sessionStorage.getItem("aino-intro") === "1") return

    sessionStorage.setItem("aino-intro", "1")
    setPhase("in")

    const fadeTimer = setTimeout(() => setPhase("out"), 520)
    const hideTimer = setTimeout(() => setPhase("hidden"), 900)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (phase === "hidden") return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ivory transition-opacity duration-300 ${
        phase === "in" ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden="true"
    >
      <p className="font-serif text-2xl tracking-[0.28em] text-ink">AINO</p>
    </div>
  )
}
