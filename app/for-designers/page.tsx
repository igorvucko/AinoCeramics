import Header from "@/components/Header"
import Image from "next/image"
import Link from "next/link"

export const metadata = {
  title: "For Designers",
  description: "AINO works with interior designers, architects and hospitality projects.",
}

export default function ForDesignersPage() {
  return (
    <>
      <Header />
      <main className="bg-ivory">
        <section className="mx-auto grid max-w-[1152px] items-center gap-12 px-5 pt-32 pb-16 md:grid-cols-2 md:px-8 md:pt-40 md:pb-24">
          <div>
            <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">Studios</p>
            <h1 className="font-serif text-4xl leading-[1.05] font-light text-ink md:text-6xl">
              For interior designers and architects.
            </h1>
            <p className="mt-6 max-w-md leading-[1.8] font-light text-stone">
              AINO collaborates with a small number of studios on residential and hospitality projects. Each project is discussed individually, before anything is made.
            </p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden">
            <Image
              src="/fordesigners34.jpg"
              alt="Sculptural ceramic object"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-center"
            />
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto grid max-w-[1152px] gap-12 px-5 py-16 md:grid-cols-3 md:px-8 md:py-24">
            <Note index="01" title="The project" text="The space, the number of pieces, and whether any must be made to a size." />
            <Note index="02" title="The reply" text="The studio replies by email. Nothing is reserved until it is agreed in writing." />
            <Note index="03" title="The work" text="Existing pieces can be specified, or a related form can be commissioned." />
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
            <p className="mb-8 text-[10px] tracking-[0.3em] text-stone uppercase">The next step</p>
            <h2 className="mx-auto mb-10 max-w-xl font-serif text-3xl leading-tight font-light text-ink md:text-4xl">
              One message is enough to open a project.
            </h2>
            <Link
              href="/contact?topic=project"
              className="group inline-flex items-center gap-3 text-[11px] tracking-[0.25em] text-ink uppercase transition hover:text-taupe"
            >
              <span className="border-b border-ink/40 pb-1 transition group-hover:border-taupe">Write to the studio</span>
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
