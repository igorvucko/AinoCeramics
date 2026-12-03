"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useCart } from "@/components/CartProvider"

const links = [
  { href: "/works", label: "Works" },
  { href: "/studio", label: "Studio" },
  { href: "/custom", label: "Custom" },
  { href: "/contact", label: "Contact" },
  { href: "/for-designers", label: "For Designers" },
]

export default function Header({ overlay = false, solid = false }: { overlay?: boolean; solid?: boolean }) {
  const cart = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const quantity = cart?.totalQuantity ?? 0
  const light = overlay && !solid && !scrolled && !menuOpen

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  const tone = light ? "text-[#F4F0E9] hover:text-white" : "text-ink hover:text-taupe"
  const bar = light ? "bg-[#F4F0E9]" : "bg-ink"

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          light
            ? "bg-transparent py-6"
            : "bg-ivory/92 py-4 shadow-[0_1px_0_rgba(43,38,32,0.06)] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-[1152px] items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            className={`font-serif text-xl tracking-[0.18em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:text-2xl ${tone}`}
          >
            AINO
          </Link>

          <nav className={`hidden items-center gap-8 font-sans text-[11px] font-medium uppercase tracking-[0.2em] md:flex ${light ? "text-[#F4F0E9]" : "text-ink"}`} aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${tone}`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${light ? "bg-[#F4F0E9]" : "bg-taupe"}`} />
              </Link>
            ))}
          </nav>

          <div className={`flex items-center gap-6 font-sans text-[11px] font-medium uppercase tracking-[0.2em] ${light ? "text-[#F4F0E9]" : "text-ink"}`}>
            {quantity > 0 && cart?.checkoutUrl ? (
              <a href={cart.checkoutUrl} className={`transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${tone}`}>
                Cart ({quantity})
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="group flex w-6 flex-col gap-1.5 md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span className={`block h-px w-full transition-colors ${bar}`} />
              <span className={`block h-px w-full transition-colors ${bar}`} />
              <span className={`block h-px w-full transition-colors ${bar}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-ivory transition-opacity duration-500 md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        hidden={!menuOpen}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-6">
            <Link href="/" onClick={() => setMenuOpen(false)} className="font-serif text-xl tracking-[0.18em] text-ink">
              AINO
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="text-3xl leading-none text-ink transition-colors hover:text-taupe"
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <nav className="flex flex-1 flex-col items-center justify-center gap-8 px-6" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-4xl text-ink transition-colors hover:text-taupe focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe"
              >
                {link.label}
              </Link>
            ))}
            {quantity > 0 && cart?.checkoutUrl ? (
              <a href={cart.checkoutUrl} className="font-serif text-4xl text-ink">
                Cart ({quantity})
              </a>
            ) : null}
          </nav>
        </div>
      </div>
    </>
  )
}
