import Header from "@/components/Header"
import InquiryForm from "@/components/InquiryForm"

export const metadata = {
  title: "For Interior Designers — AINO Studio",
  description:
    "Trade program for interior designers and architects. Trade pricing, priority production, and support for custom ceramic commissions.",
}

export default function ForDesignersPage() {
  return (
    <>
      <Header />
      <main className="bg-ivory">
        
        {/* HERO — Split Screen */}
        <section className="relative w-full h-screen min-h-[600px] overflow-hidden flex flex-col md:flex-row">
          {/* Lijeva strana — Tekst */}
          <div className="w-full md:w-1/2 h-full flex items-center justify-center px-6 md:px-12 lg:px-24 pt-32 pb-16 md:py-0 z-10">
            <div className="max-w-xl w-full">
              <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                <span className="w-8 md:w-12 h-[1px] bg-taupe" />
                <p className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-taupe font-medium font-sans">
                  Trade Program
                </p>
              </div>

              <h1 className="text-ink font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6">
                For interior designers<br />
                & architects.
              </h1>

              <p className="text-stone font-sans text-sm md:text-base leading-relaxed mb-10 max-w-md">
                AINO works with a small number of interior designers and
                architects on residential and hospitality projects. Members
                receive trade pricing, priority production slots, and direct
                access to the studio for custom commissions.
              </p>
            </div>
          </div>

                   {/* Desna strana — Slika */}
                    {/* Desna strana — Slika */}
          <div className="w-full md:w-1/2 h-full relative min-h-[50vh] md:min-h-full overflow-hidden">
            <img
              src="/fordesigners34.jpg"
              alt="Sculptural ceramic objects on a wooden table"
              /* 
                Vraćamo se na najčišći pristup:
                object-cover ispunjava cijeli desni okvir.
                Bez scale, bez paddinga. Slika je onakva kakva je.
              */
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
          </section>

        {/* Three pillars */}
        <section className="border-t border-ink/10">
          <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              <Pillar
                index="01"
                title="Apply"
                text="Share a few details about your studio and current projects."
              />
              <Pillar
                index="02"
                title="Review"
                text="We respond within two business days with access details."
              />
              <Pillar
                index="03"
                title="Collaborate"
                text="Trade pricing, priority production, and direct support."
              />
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="border-t border-ink/10">
          <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
            <InquiryForm />
          </div>
        </section>
      </main>
    </>
  )
}

function Pillar({
  index,
  title,
  text,
}: {
  index: string
  title: string
  text: string
}) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.3em] text-stone mb-4">
        {index}
      </p>
      <h3 className="font-serif text-2xl text-ink mb-4">{title}</h3>
      <p className="text-stone text-sm leading-relaxed font-light">{text}</p>
    </div>
  )
}