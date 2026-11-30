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
        <section className="mx-auto max-w-3xl px-6 pb-24 pt-36 md:pb-32 md:pt-44">
          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-stone">The studio</p>
          <h1 className="mb-8 max-w-xl font-serif text-4xl font-light leading-[1.05] text-ink md:text-6xl">
            A note is enough.
          </h1>
          <p className="mb-16 max-w-md text-base font-light leading-relaxed text-stone">
            For a piece in the collection, a commission, or a question about the work. Marija reads every message.
          </p>
          <InquiryForm eyebrow="Write to the studio" topic="contact" />
        </section>
      </main>
    </>
  )
}
