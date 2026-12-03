import Header from "@/components/Header"
import InquiryForm from "@/components/InquiryForm"

export const metadata = {
  title: "Contact",
  description: "Write to AINO Studio about a work, a visit, or a commission.",
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="bg-ivory">
        <section className="mx-auto max-w-3xl px-6 pt-36 pb-24 md:pt-44 md:pb-32">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">The studio</p>
          <h1 className="mb-8 max-w-xl font-serif text-4xl leading-[1.05] font-light text-ink md:text-6xl">
            A note is enough.
          </h1>
          <p className="mb-4 max-w-md text-base leading-relaxed font-light text-stone">
            For a piece in the collection, a commission, or a question about the work. Marija reads every message.
          </p>
          <a href="mailto:1studio.aino@gmail.com" className="mb-16 inline-block text-sm font-light text-ink underline-offset-4 hover:underline">
            1studio.aino@gmail.com
          </a>
          <InquiryForm eyebrow="Write to the studio" topic="contact" />
        </section>
      </main>
    </>
  )
}
