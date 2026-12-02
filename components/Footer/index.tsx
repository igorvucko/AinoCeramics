import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/footer.png"
          alt=""
          fill
          sizes="100vw"
          quality={75}
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      </div>

      <div className="relative">
        <div className="border-b border-ivory/10">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-12 md:gap-12 md:px-6 md:py-20">
            <div className="md:col-span-7">
              <p className="mb-4 text-[10px] tracking-[0.3em] text-ivory/50 uppercase md:mb-6">
                The studio
              </p>
              <h3 className="mb-6 max-w-md font-serif text-2xl leading-tight text-ivory md:text-3xl">
                New pieces are announced by the studio, not a list.
              </h3>
              <a
                href="mailto:1studio.aino@gmail.com"
                className="group inline-flex items-center gap-3 text-[11px] tracking-[0.25em] text-ivory uppercase transition hover:text-taupe"
              >
                <span className="border-b border-ivory/40 pb-1 transition group-hover:border-taupe">
                  1studio.aino@gmail.com
                </span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-12 md:gap-12">
            <div className="col-span-2 md:col-span-5">
              <Link href="/" className="font-serif text-2xl tracking-wide text-ivory md:text-3xl">
                AINO
              </Link>
              <p className="mt-4 max-w-xs text-sm font-light text-ivory/60">
                Sculptural ceramics shaped by hand in Croatia. Each piece is
                fired in a small studio kiln — no two are alike.
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="mb-4 text-[10px] tracking-[0.3em] text-ivory/50 uppercase md:mb-6">
                Shop
              </p>
              <ul className="space-y-3">
                <li><Link href="/works" className="text-sm font-light text-ivory/70 transition hover:text-ivory">All works</Link></li>
                <li><Link href="/custom" className="text-sm font-light text-ivory/70 transition hover:text-ivory">Custom</Link></li>
                <li><Link href="/shipping" className="text-sm font-light text-ivory/70 transition hover:text-ivory">Shipping</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="mb-4 text-[10px] tracking-[0.3em] text-ivory/50 uppercase md:mb-6">
                Studio
              </p>
              <ul className="space-y-3">
                <li><Link href="/studio" className="text-sm font-light text-ivory/70 transition hover:text-ivory">About</Link></li>
                <li><Link href="/for-designers" className="text-sm font-light text-ivory/70 transition hover:text-ivory">For Designers</Link></li>
                <li><Link href="/contact" className="text-sm font-light text-ivory/70 transition hover:text-ivory">Contact</Link></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-3">
              <p className="mb-4 text-[10px] tracking-[0.3em] text-ivory/50 uppercase md:mb-6">
                Visit
              </p>
              <p className="text-sm font-light text-ivory/70">Osijek, Croatia</p>
            </div>
          </div>
        </div>

        <div className="border-t border-ivory/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 md:flex-row md:gap-4 md:px-6 md:py-8">
            <p className="text-[11px] font-light text-ivory/50">
              © {year} AINO Studio. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/shipping" className="text-[11px] font-light text-ivory/50 transition hover:text-ivory/80">Shipping</Link>
              <Link href="/privacy" className="text-[11px] font-light text-ivory/50 transition hover:text-ivory/80">Privacy</Link>
              <Link href="/terms" className="text-[11px] font-light text-ivory/50 transition hover:text-ivory/80">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
