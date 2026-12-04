import Header from "@/components/Header"
import InquiryForm from "@/components/InquiryForm"

export const metadata = {
  title: "Contact",
  description: "Write to AINO Studio about a work, a visit, or a commission.",
}

const intents = {
  note: {
    eyebrow: "Write to the studio",
    label: "Message",
    intro: "For a piece in the collection, a commission, or a question about the work. Marija reads every message.",
  },
  commission: {
    eyebrow: "A commission",
    label: "The piece",
    intro: "Describe the room, the rough size, and whether the object needs to hold anything. Nothing is made until it is agreed in writing.",
  },
  project: {
    eyebrow: "A project",
    label: "The project",
    intro: "For designers and architects. Share the space, the number of pieces, and when they are needed.",
  },
} as const

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>
}) {
  const { topic } = await searchParams
  const key = topic === "commission" || topic === "project" ? topic : "note"
  const intent = intents[key]

  return (
    <>
      <Header />
      <main className="bg-ivory">
        <section className="mx-auto max-w-3xl px-6 pt-36 pb-24 md:pt-44 md:pb-32">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">The studio</p>
          <h1 className="mb-8 max-w-xl font-serif text-4xl leading-[1.05] font-light text-ink md:text-6xl">
            A note is enough.
          </h1>
          <p className="mb-4 max-w-md text-base leading-relaxed font-light text-stone">{intent.intro}</p>
          <a href="mailto:1studio.aino@gmail.com" className="mb-16 inline-block text-sm font-light text-ink underline-offset-4 hover:underline">
            1studio.aino@gmail.com
          </a>
          <InquiryForm eyebrow={intent.eyebrow} messageLabel={intent.label} topic={key} />
        </section>
      </main>
    </>
  )
}
