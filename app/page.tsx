import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Reveal from "@/components/Reveal"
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
          <Reveal className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
            <div className="relative aspect-[4/5] bg-[#F3EFE8] md:col-span-6">
              <Image
                src="/studiohero.png"
                alt="Ceramic work photographed in the AINO studio"
                fill
                sizes="(max-width: 768px) 100vw, 680px"
                className="object-contain p-8 md:p-12"
              />
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <p className="mb-5 text-[11px] tracking-[0.28em] text-stone uppercase">The artist</p>
              <h2 className="font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[1.05] font-light text-ink">
                Sculpture that can live in a room.
              </h2>
              <p className="mt-7 max-w-lg text-base leading-[1.75] font-light text-stone md:text-[17px]">
                Marija Josipović is a sculptor based in Osijek. In 2023 she
                graduated in Visual Arts, specialising in Sculpture, from the
                Academy of Arts and Culture. Her objects are built from modular
                forms, between sculpture and use.
              </p>
              <Link
                href="/studio"
                className="group mt-8 inline-flex items-center gap-3 text-[12px] tracking-[0.16em] text-ink uppercase"
              >
                <span className="border-b border-ink/30 pb-1 transition group-hover:border-taupe">Read the studio</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>
        </section>

        <section className="border-t border-ink/10 bg-ivory">
          <Reveal className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
            <div className="md:col-span-7">
              <p className="mb-5 text-[11px] tracking-[0.28em] text-stone uppercase">Commissions</p>
              <h2 className="max-w-xl font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[1.05] font-light text-ink">
                A piece that does not exist yet.
              </h2>
              <p className="mt-7 max-w-md text-base leading-[1.75] font-light text-stone md:text-[17px]">
                A single object can be made for a room. Form, size and price are
                agreed in writing before any work begins.
              </p>
              <Link href="/custom" className="mt-8 inline-flex border-b border-ink pb-1 text-[12px] tracking-[0.16em] text-ink uppercase">
                Request a commission
              </Link>
            </div>
          </Reveal>
        </section>

        <section className="bg-ink text-ivory">
          <Reveal className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
            <div className="md:col-span-6 md:col-start-7">
              <p className="mb-5 text-[11px] tracking-[0.28em] text-ivory/50 uppercase">For studios</p>
              <h2 className="font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[1.05] font-light text-ivory">
                Designers and architects.
              </h2>
              <p className="mt-7 max-w-md text-base leading-[1.75] font-light text-ivory/70 md:text-[17px]">
                AINO works with a small number of studios on residential and
                hospitality projects. Write with the room, not a catalogue request.
              </p>
              <Link href="/for-designers" className="mt-8 inline-flex border-b border-ivory/50 pb-1 text-[12px] tracking-[0.16em] text-ivory uppercase">
                Start a project
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  )
}
