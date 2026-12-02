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
          <Reveal className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 md:grid-cols-12 md:gap-16 md:px-8 md:py-28">
            <div className="overflow-hidden md:col-span-7">
              <Image
                src="/studiohero.png"
                alt="Ceramic work photographed in the AINO studio"
                width={1600}
                height={2000}
                sizes="(max-width: 768px) 100vw, 820px"
                className="h-auto w-full"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
            <div className="md:col-span-5">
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

        <section className="border-t border-ink/10">
          <Reveal className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
            <div className="md:col-span-6">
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
            <ol className="md:col-span-5 md:col-start-8 md:pt-4">
              <Step n="01" title="The room" text="You describe the place, the rough size, and whether the object needs to hold anything." />
              <Step n="02" title="The agreement" text="The studio replies with a direction and a price. Nothing starts before you accept it." />
              <Step n="03" title="The making" text="The piece is shaped and fired in Osijek." />
            </ol>
          </Reveal>
        </section>

        <section className="grid items-stretch bg-[#1A1714] text-ivory lg:grid-cols-2">
          <div className="relative h-[78vh] min-h-[520px] lg:h-full lg:min-h-[760px]">
            <Image
              src="/fordesigners34.jpg"
              alt="Stacked sculptural ceramic by Marija Josipović"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              style={{ objectFit: "cover", objectPosition: "center 46%" }}
            />
          </div>
          <div className="flex items-center px-6 py-16 md:px-14 lg:px-20 lg:py-24">
            <div className="max-w-md">
              <p className="mb-5 text-[11px] tracking-[0.28em] text-ivory/55 uppercase">For studios</p>
              <h2 className="font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[1.05] font-light text-ivory">
                Designers and architects.
              </h2>
              <p className="mt-7 text-base leading-[1.75] font-light text-ivory/75 md:text-[17px]">
                AINO works with a small number of studios on residential and
                hospitality projects. Write with the room, not a catalogue request.
              </p>
              <Link href="/for-designers" className="mt-8 inline-flex border-b border-ivory/50 pb-1 text-[12px] tracking-[0.16em] text-ivory uppercase">
                Start a project
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

function Step({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <li className="border-t border-ink/10 py-6 first:border-t-0 first:pt-0">
      <p className="text-[11px] tracking-[0.22em] text-stone uppercase">{n}</p>
      <h3 className="mt-2 font-serif text-2xl font-light text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed font-light text-stone">{text}</p>
    </li>
  )
}
