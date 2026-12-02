import Header from "@/components/Header"
import Hero from "@/components/Hero"
import SelectedWorks from "@/components/SelectedWorks"
import { getProducts } from "@/services/product_shopify"
import Image from "next/image"
import Link from "next/link"

export default async function Home() {
  const products = await getProducts()

  return (
    <>
      <Header overlay />
      <main className="min-h-screen bg-ivory">
        <Hero />

        <SelectedWorks products={products} />

        <section className="border-t border-ink/10">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-12 md:px-6 md:py-24">
            <div className="relative aspect-[4/5] bg-[#F3EFE8] md:col-span-5">
              <Image
                src="/studiohero.png"
                alt="Ceramic work in the AINO studio"
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-contain p-6"
              />
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <p className="mb-4 text-[10px] tracking-[0.3em] text-stone uppercase">The artist</p>
              <h2 className="max-w-xl font-serif text-3xl leading-[1.12] font-light text-ink md:text-4xl">
                Sculpture that can live in a room.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-[1.8] font-light text-stone">
                Marija Josipović is a sculptor in Osijek. She graduated in Visual
                Arts, specialising in Sculpture, from the Academy of Arts and
                Culture in 2023. The work is built from modular forms, between
                sculpture and use.
              </p>
              <Link
                href="/studio"
                className="group mt-8 inline-flex items-center gap-3 text-[11px] tracking-[0.2em] text-ink uppercase"
              >
                <span className="border-b border-ink/30 pb-1 transition group-hover:border-taupe">The studio</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto grid max-w-6xl gap-16 px-5 py-16 md:grid-cols-2 md:px-6 md:py-24">
            <div>
              <p className="mb-4 text-[10px] tracking-[0.3em] text-stone uppercase">Commissions</p>
              <h2 className="font-serif text-3xl leading-[1.12] font-light text-ink md:text-4xl">
                A piece that does not exist yet.
              </h2>
              <p className="mt-6 max-w-md leading-[1.8] font-light text-stone">
                Private clients and designers can ask for a single object.
                Shape, size and price are agreed before any work begins.
              </p>
              <Link href="/custom" className="mt-8 inline-block border-b border-ink/30 pb-1 text-[11px] tracking-[0.2em] text-ink uppercase">
                Commission
              </Link>
            </div>
            <div>
              <p className="mb-4 text-[10px] tracking-[0.3em] text-stone uppercase">For studios</p>
              <h2 className="font-serif text-3xl leading-[1.12] font-light text-ink md:text-4xl">
                Designers and architects.
              </h2>
              <p className="mt-6 max-w-md leading-[1.8] font-light text-stone">
                AINO works with a small number of studios on residential and
                hospitality projects. Write with the project, not a catalogue request.
              </p>
              <Link href="/for-designers" className="mt-8 inline-block border-b border-ink/30 pb-1 text-[11px] tracking-[0.2em] text-ink uppercase">
                For designers
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
