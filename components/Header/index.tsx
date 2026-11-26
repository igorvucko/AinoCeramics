"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-md bg-ivory/90 py-4 shadow-[0_1px_0_rgba(43,38,32,0.05)]"
            : "bg-ivory py-6" // <-- OVDJE JE KLJUČNA PROMJENA: umjesto bg-transparent, sada je bg-ivory
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex items-center justify-between">
          
          {/* LOGO */}
          <Link
            href="/"
            className="font-serif text-xl md:text-2xl tracking-wide text-ink hover:text-taupe transition-colors"
          >
            AINO
          </Link>

          {/* DESKTOP NAVIGACIJA */}
          <nav className="hidden md:flex items-center gap-10 text-[11px] tracking-[0.2em] uppercase text-ink font-medium">
            <Link href="/works" className="relative group hover:text-taupe transition-colors">
              Works
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-taupe transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/studio" className="relative group hover:text-taupe transition-colors">
              Studio
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-taupe transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/custom" className="relative group hover:text-taupe transition-colors">
              Custom
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-taupe transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/contact" className="relative group hover:text-taupe transition-colors">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-taupe transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/for-designers" className="relative group hover:text-taupe transition-colors">
              For Designers
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-taupe transition-all duration-300 group-hover:w-full" />
            </Link>
          </nav>

          {/* DESNA STRANA */}
          <div className="flex items-center gap-6 text-[11px] tracking-[0.2em] uppercase text-ink font-medium">
            <button className="hover:text-taupe transition-colors">
              Cart (0)
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden flex flex-col gap-1.5 w-6 group"
              aria-label="Open menu"
            >
              <span className="block w-full h-[1px] bg-ink group-hover:bg-taupe transition-colors" />
              <span className="block w-full h-[1px] bg-ink group-hover:bg-taupe transition-colors" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden fixed inset-0 z-[60] bg-ivory transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-5 py-6">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="font-serif text-xl text-ink tracking-wide"
            >
              AINO
            </Link>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-ink text-3xl leading-none hover:text-taupe transition-colors"
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <nav className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
            <Link href="/works" onClick={() => setMenuOpen(false)} className="font-serif text-4xl text-ink hover:text-taupe transition-colors">Works</Link>
            <Link href="/studio" onClick={() => setMenuOpen(false)} className="font-serif text-4xl text-ink hover:text-taupe transition-colors">Studio</Link>
            <Link href="/custom" onClick={() => setMenuOpen(false)} className="font-serif text-4xl text-ink hover:text-taupe transition-colors">Custom</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="font-serif text-4xl text-ink hover:text-taupe transition-colors">Contact</Link>
            <Link href="/for-designers" onClick={() => setMenuOpen(false)} className="font-serif text-4xl text-ink hover:text-taupe transition-colors">For Designers</Link>
          </nav>

          <div className="px-5 py-8 text-center border-t border-ink/5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-stone">
              AINO Studio © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}