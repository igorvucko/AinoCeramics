import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[#070707] text-[#F4F0E9]"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-[1440px] items-center gap-10 px-6 pt-28 pb-16 sm:px-10 md:px-14 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:pt-28 lg:pb-20">
        <div className="hero-copy lg:col-span-5">
          <p className="mb-6 font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-[#C9BEB0] sm:text-[11px]">
            Handmade in Croatia
          </p>

          <h1
            id="hero-title"
            className="max-w-[11ch] font-serif text-[clamp(3.25rem,6vw,5.5rem)] leading-[0.92] font-light tracking-[-0.03em] text-[#F7F3EC]"
          >
            Where clay
            <br />
            becomes
            <br />
            <span className="italic text-[#E4D5C4]">form.</span>
          </h1>

          <p className="mt-7 max-w-[28rem] font-sans text-[15px] leading-[1.7] font-light text-[#D9D0C4] sm:text-base">
            Original works by Marija Josipović. Shaped by hand in a small
            studio in Croatia. Each piece is individual.
          </p>

          <div className="mt-9 flex flex-col items-start gap-5">
            <Link
              href="/works"
              className="group inline-flex items-center gap-8 bg-[#F4F0E9] px-7 py-4 font-sans text-[10px] font-medium tracking-[0.22em] text-[#29251F] uppercase transition-colors duration-300 hover:bg-[#E4D5C4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E9]"
            >
              <span>View available pieces</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/studio"
              className="group inline-flex items-center gap-3 font-sans text-[10px] font-medium tracking-[0.2em] text-[#F4F0E9] uppercase transition-colors hover:text-[#E4D5C4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E9]"
            >
              <span className="border-b border-white/35 pb-1 transition group-hover:border-[#E4D5C4]">
                The studio
              </span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-7 lg:justify-end">
          <div className="hero-plate relative aspect-[4/3] w-[min(88vw,720px)] xl:w-[min(42vw,860px)] 2xl:w-[min(38vw,920px)]">
            <Image
              src="/hero123.jpg"
              alt="Sculptural ceramic vessel, handmade by Marija Josipović"
              fill
              priority
              quality={90}
              sizes="(max-width: 1024px) 88vw, 920px"
              className="object-contain object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
