import Link from "next/link"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ivory/15 bg-[#12100E] text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-6 md:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="font-serif text-2xl tracking-[0.14em] text-ivory md:text-3xl">
              AINO
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed font-light text-ivory/60">
              Sculptural ceramics shaped by hand in Osijek, Croatia.
            </p>
            <a
              href="mailto:1studio.aino@gmail.com"
              className="mt-6 inline-block text-sm font-light text-ivory/80 underline-offset-4 hover:underline"
            >
              1studio.aino@gmail.com
            </a>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <p className="mb-4 text-[10px] tracking-[0.3em] text-ivory/45 uppercase">Shop</p>
            <ul className="space-y-3">
              <li><Link href="/works" className="text-sm font-light text-ivory/70 transition hover:text-ivory">Works</Link></li>
              <li><Link href="/custom" className="text-sm font-light text-ivory/70 transition hover:text-ivory">Custom</Link></li>
              <li><Link href="/shipping" className="text-sm font-light text-ivory/70 transition hover:text-ivory">Shipping</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="mb-4 text-[10px] tracking-[0.3em] text-ivory/45 uppercase">Studio</p>
            <ul className="space-y-3">
              <li><Link href="/studio" className="text-sm font-light text-ivory/70 transition hover:text-ivory">About</Link></li>
              <li><Link href="/for-designers" className="text-sm font-light text-ivory/70 transition hover:text-ivory">For Designers</Link></li>
              <li><Link href="/contact" className="text-sm font-light text-ivory/70 transition hover:text-ivory">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-[11px] font-light text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} AINO Studio</p>
          <div className="flex gap-6">
            <Link href="/shipping" className="transition hover:text-ivory/80">Shipping</Link>
            <Link href="/privacy" className="transition hover:text-ivory/80">Privacy</Link>
            <Link href="/terms" className="transition hover:text-ivory/80">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
