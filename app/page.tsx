import Header from "@/components/Header"
import Hero from "@/components/Hero"
import SelectedWorks from "@/components/SelectedWorks"
import { getProducts } from "@/services/product_shopify"
import Link from "next/link"

export default async function Home() {
  const products = await getProducts()

  return (
    <>
      <Header overlay />
      <main className="min-h-screen bg-ivory">
        <Hero />

        <section className="border-b border-ink/10">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-12 md:px-6 md:py-24">
            <p className="text-[10px] uppercase tracking-[0.3em] text-stone md:col-span-3">
              The artist
            </p>
            <div className="md:col-span-6">
              <h2 className="max-w-xl font-serif text-3xl leading-[1.15] font-light text-ink md:text-4xl">
                Sculpture that can live in a room.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed font-light text-stone">
                Marija Josipović is a sculptor based in Osijek. She graduated in
                Visual Arts, specialising in Sculpture, from the Academy of Arts
                and Culture in 2023. The objects sit between sculpture and use.
              </p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <Link
                href="/studio"
                className="group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] text-ink uppercase transition hover:text-taupe"
              >
                <span className="border-b border-ink/30 pb-1 transition group-hover:border-taupe">
                  The studio
                </span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </section>

        <SelectedWorks products={products} />
      </main>
    </>
  )
}
