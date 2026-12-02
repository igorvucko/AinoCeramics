import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative h-[100svh] min-h-[680px] overflow-hidden bg-black text-[#F7F3EC]">
      <Image
        src="/hero123.jpg"
        alt="Sculptural ceramic vessel, handmade by Marija Josipović"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover"
        style={{ objectFit: "cover", objectPosition: "center bottom" }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-black/55 via-black/25 to-transparent" />

      <div className="absolute top-[18%] left-0 w-full max-w-[34rem] px-6 sm:px-10 lg:px-16">
        <div className="hero-copy">
          <p className="mb-5 font-sans text-[11px] font-medium tracking-[0.28em] text-[#E4D5C4] uppercase">
            Handmade in Croatia
          </p>
          <h1
            id="hero-title"
            className="font-serif text-[clamp(3rem,5vw,5rem)] leading-[0.92] font-light tracking-tight text-[#F7F3EC]"
          >
            Where clay
            <br />
            becomes
            <br />
            <span className="text-[#E4D5C4] italic">form.</span>
          </h1>
          <p className="mt-5 max-w-sm font-sans text-[15px] leading-[1.65] font-light text-[#F0E6DA] md:text-base">
            Original ceramic works by sculptor Marija Josipović, shaped by hand in Osijek.
          </p>
          <div className="mt-7 flex flex-col items-start gap-4">
            <Link
              href="/works"
              className="group inline-flex items-center gap-6 bg-[#F4F0E9] px-6 py-3.5 font-sans text-[11px] font-medium tracking-[0.18em] text-[#29251F] uppercase transition-colors duration-300 hover:bg-[#E4D5C4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E9]"
            >
              <span>View available pieces</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/studio"
              className="group inline-flex items-center gap-3 font-sans text-[11px] font-medium tracking-[0.18em] text-[#F4F0E9] uppercase transition-colors hover:text-[#E4D5C4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E9]"
            >
              <span className="border-b border-white/40 pb-1 transition group-hover:border-[#E4D5C4]">
                The studio
              </span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
