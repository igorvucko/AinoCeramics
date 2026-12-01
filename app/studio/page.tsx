import Header from "@/components/Header"
import Link from "next/link"

export const metadata = {
  title: "Studio — AINO",
  description:
    "Marija Josipović, academic sculptor and ceramic artist based in Osijek, Croatia.",
}

export default function StudioPage() {
  return (
    <>
      <Header />
      <main className="bg-ivory">
        <section className="pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <div className="relative lg:col-span-6">
                <div className="group relative aspect-[4/5] overflow-hidden bg-beige lg:aspect-[5/6]">
                  <img
                    src="/studiohero.png"
                    alt="Sculptural ceramic bowl with dried botanicals"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-6 left-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="text-[10px] tracking-[0.3em] text-ivory/90 uppercase">
                      The Studio · 2025
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="mb-8 flex items-center gap-4">
                  <span className="h-px w-10 bg-taupe" />
                  <p className="text-[10px] tracking-[0.3em] text-stone uppercase">
                    The Studio
                  </p>
                </div>
                <h1 className="mb-8 font-serif text-5xl leading-[1.05] font-light text-ink md:text-6xl lg:text-7xl">
                  Marija<br />
                  Josipović
                </h1>
                <p className="max-w-md text-base leading-relaxed font-light text-stone md:text-lg">
                  Visual artist and sculptor based in Osijek, Croatia. Founder
                  of Studio Aino.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <div className="mb-10 flex items-center gap-3">
                  <span className="h-px w-6 bg-taupe" />
                  <p className="text-[10px] tracking-[0.3em] text-stone uppercase">
                    The practice
                  </p>
                </div>

                <h2 className="mb-10 max-w-xl font-serif text-3xl leading-[1.15] font-light text-ink md:text-4xl lg:text-5xl">
                  Form, function,<br />
                  and play.
                </h2>

                <div className="max-w-2xl space-y-7 text-base leading-[1.85] font-light text-stone md:text-lg">
                  <p>
                    Studio Aino emerged as a continuation of my personal
                    exploration of sculptural form and its relationship to
                    function. At the core of my artistic practice lies the
                    concept of modularity, through which I explore the
                    possibilities of reshaping and combining sculptural
                    elements. The objects I create exist at the intersection of
                    sculpture and functional design, with an emphasis on
                    interaction and play.
                  </p>
                  <p>
                    I am a visual artist based in Osijek, Croatia, and the
                    founder of Studio Aino. In 2023, I graduated in Visual
                    Arts, specialising in Sculpture, from the Academy of Arts
                    and Culture in Osijek. I have presented my work in 14 group
                    exhibitions and one solo exhibition, and I am a member of
                    the Croatian Association of Artists (HDLU).
                  </p>
                </div>

                <div className="mt-12 max-w-2xl border-t border-ink/10 pt-8">
                  <p className="mb-5 text-[10px] tracking-[0.3em] text-stone uppercase">
                    Selected awards
                  </p>
                  <ul className="space-y-4">
                    <li className="grid gap-1 sm:grid-cols-[5.5rem_1fr] sm:gap-6">
                      <span className="text-[11px] text-stone">2023</span>
                      <span className="text-sm leading-relaxed font-light text-ink">
                        First Ivan Kožarić Award for Young Artists, Museum of
                        Contemporary Art, Zagreb
                      </span>
                    </li>
                    <li className="grid gap-1 sm:grid-cols-[5.5rem_1fr] sm:gap-6">
                      <span className="text-[11px] text-stone">2025</span>
                      <span className="text-sm leading-relaxed font-light text-ink">
                        Ujević Foundry Award, 15th Croatian Sculpture Triennial,
                        Museum of Contemporary Art, Zagreb
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-4 lg:col-start-9">
                <div className="group relative aspect-[3/4] overflow-hidden bg-beige">
                  <img
                    src="/tradition.png"
                    alt="Close-up of ceramic texture"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/20 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <p className="text-[10px] leading-relaxed tracking-[0.3em] text-ivory/90 uppercase">
                      Tradition<br />
                      meets<br />
                      experiment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:sticky lg:top-32 lg:col-span-3 lg:self-start">
                <div className="mb-8 flex items-center gap-3">
                  <span className="h-px w-6 bg-taupe" />
                  <p className="text-[10px] tracking-[0.3em] text-stone uppercase">
                    Exhibitions
                  </p>
                </div>
                <h2 className="mb-8 font-serif text-3xl leading-[1.1] font-light text-ink md:text-4xl lg:text-5xl">
                  Selected<br />
                  milestones
                </h2>
                <p className="max-w-xs text-sm leading-relaxed font-light text-stone">
                  A selection of exhibitions that shaped the practice.
                </p>
              </div>

              <div className="lg:col-span-6 lg:col-start-5">
                <ul className="divide-y divide-ink/10">
                  <MilestoneRow year="2025" text="15th Croatian Sculpture Triennial, Museum of Contemporary Art, Zagreb" />
                  <MilestoneRow year="2025" text="Finalist, 16th Two Keramik Memorial, Croatian Triennial of Medal Art and Small-Scale Sculpture" />
                  <MilestoneRow year="2024" text="Pre/Formations, curated by The Rose Collective, Pogon Jedinstvo, Zagreb" />
                  <MilestoneRow year="2023" text="Objects of Trauma, Gallery Knifer, Osijek" />
                  <MilestoneRow year="2022" text="Tenk Servis, Gallery Knifer, Osijek" />
                  <MilestoneRow year="2021" text="Movie Outside, Academy of Arts and Culture, Osijek" />
                  <MilestoneRow year="2021" text="The Course and Character of the River, Gallery Knifer, Osijek" />
                  <MilestoneRow year="2021" text="One to Us, Gallery of Fine Arts, Vinkovci" />
                  <MilestoneRow year="2020" text="5th Film Round Festival, Student Films Category, Cinema Urania, Osijek" />
                  <MilestoneRow year="2020" text="5th Amtsalon, Gallery Siva and AKC Medika, Zagreb" />
                </ul>
              </div>

              <div className="lg:col-span-3 lg:col-start-11">
                <div className="group relative aspect-[4/5] overflow-hidden bg-beige">
                  <img
                    src="/mileston.png"
                    alt="Sculptural ceramic vase"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 space-y-1">
                  <p className="text-[10px] tracking-[0.3em] text-stone uppercase">Ceramics</p>
                  <p className="text-[10px] tracking-[0.3em] text-stone uppercase">Sculpture</p>
                  <p className="text-[10px] tracking-[0.3em] text-stone uppercase">Installation</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/10">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
            <p className="mb-8 text-[10px] tracking-[0.3em] text-stone uppercase">
              Commissions & Collaborations
            </p>
            <h2 className="mx-auto mb-10 max-w-2xl font-serif text-3xl leading-tight font-light text-ink md:text-4xl lg:text-5xl">
              For custom pieces, project enquiries, and collaborations.
            </h2>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 text-[11px] tracking-[0.25em] text-ink uppercase transition hover:text-taupe"
            >
              <span className="border-b border-ink/40 pb-1 transition group-hover:border-taupe">
                Get in touch
              </span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}

function MilestoneRow({ year, text }: { year: string; text: string }) {
  return (
    <li className="group grid grid-cols-12 gap-6 py-4">
      <span className="col-span-2 text-[11px] font-light text-stone transition group-hover:text-taupe">
        {year}
      </span>
      <span className="col-span-10 text-sm leading-relaxed font-light text-ink">
        {text}
      </span>
    </li>
  )
}
