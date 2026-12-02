import Header from "@/components/Header"
import InquiryForm from "@/components/InquiryForm"
import Image from "next/image"

export const metadata = {
  title: "For Designers",
  description: "AINO works with interior designers, architects and hospitality projects.",
}

export default function ForDesignersPage() {
  return (
    <>
      <Header />
      <main className="bg-ivory">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-32 pb-16 md:grid-cols-2 md:px-6 md:pt-40 md:pb-24">
          <div>
            <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">Studios</p>
            <h1 className="font-serif text-4xl leading-[1.05] font-light text-ink md:text-6xl">
              For interior designers and architects.
            </h1>
            <p className="mt-6 max-w-md leading-[1.8] font-light text-stone">
              AINO works with a small number of studios on residential and
              hospitality projects. Write with the room, the number of pieces,
              and the timing you have in mind.
            </p>
          </div>
          <div className="relative aspect-[4/5] bg-[#F3EFE8]">
            <Image
              src="/fordesigners34.jpg"
              alt="Sculptural ceramic objects"
              fill
              sizes="(max-width: 768px) 100vw, 540px"
              className="object-contain p-8"
            />
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-3 md:px-6 md:py-24">
            <Note index="01" title="The project" text="Tell us the space, the number of pieces, and whether any must be made to a size." />
            <Note index="02" title="The reply" text="The studio replies by email. Nothing is reserved until it is agreed in writing." />
            <Note index="03" title="The work" text="Existing pieces can be specified, or a related form can be commissioned." />
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto max-w-3xl px-5 py-20 md:px-6 md:py-28">
            <InquiryForm
              eyebrow="Project inquiry"
              messageLabel="The project"
            />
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
