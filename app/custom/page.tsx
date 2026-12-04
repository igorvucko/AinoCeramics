import Header from "@/components/Header"
import Link from "next/link"

export const metadata = {
  title: "Custom",
  description: "Ask AINO Studio about a one-of-a-kind ceramic piece.",
}

export default function CustomPage() {
  return (
    <>
      <Header />
      <main className="bg-ivory">
        <section className="mx-auto max-w-[1152px] px-5 pt-32 pb-16 md:px-8 md:pt-44 md:pb-24">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">Commissions</p>
          <h1 className="mb-8 max-w-3xl font-serif text-4xl leading-[1.05] font-light text-ink md:text-6xl">
            A piece for a specific room.
          </h1>
          <p className="max-w-xl text-base leading-[1.8] font-light text-stone">
            The studio accepts a small number of commissions for private clients and designers. Nothing is made until the form, size and price are agreed in writing.
          </p>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto grid max-w-[1152px] gap-12 px-5 py-16 md:grid-cols-3 md:px-8 md:py-24">
            <Note index="01" title="The request" text="Describe the room, the rough size, and whether the object needs to hold anything." />
            <Note index="02" title="The proposal" text="The studio replies with a direction and a price. There is no obligation before you accept it." />
            <Note index="03" title="The making" text="The piece is shaped and fired in Osijek. Timing is part of the proposal, not a standing promise." />
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto max-w-[1152px] px-5 py-16 md:px-8 md:py-24">
            <h2 className="mb-10 font-serif text-3xl font-light text-ink">What can be asked for</h2>
            <ul className="max-w-2xl divide-y divide-ink/10">
              <Item title="Sculptural vases" text="A single vessel, made to stand in a particular place." />
              <Item title="Pairs and small groups" text="Related pieces that share a form, each still individual." />
              <Item title="Objects without a use" text="Sculptural forms for a shelf, a niche, or a table." />
            </ul>
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
            <p className="mb-8 text-[10px] tracking-[0.3em] text-stone uppercase">The next step</p>
            <h2 className="mx-auto mb-10 max-w-xl font-serif text-3xl leading-tight font-light text-ink md:text-4xl">
              Write to the studio. A short note is enough to begin.
            </h2>
            <Link
              href="/contact?topic=commission"
              className="group inline-flex items-center gap-3 text-[11px] tracking-[0.25em] text-ink uppercase transition hover:text-taupe"
            >
              <span className="border-b border-ink/40 pb-1 transition group-hover:border-taupe">Request a commission</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}

function Note({ index, title, text }: { index: string; title: string; text: string }) {
  return (
    <div>
      <p className="mb-4 text-[10px] tracking-[0.3em] text-stone uppercase">{index}</p>
      <h2 className="mb-4 font-serif text-2xl font-light text-ink">{title}</h2>
      <p className="text-sm leading-relaxed font-light text-stone">{text}</p>
    </div>
  )
}

function Item({ title, text }: { title: string; text: string }) {
  return (
    <li className="py-6">
      <h3 className="font-serif text-xl font-light text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed font-light text-stone">{text}</p>
    </li>
  )
}
