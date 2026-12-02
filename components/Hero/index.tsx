import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-ivory text-ink lg:relative lg:h-[100svh] lg:min-h-[680px] lg:overflow-hidden lg:bg-black lg:text-[#F7F3EC]"
    >
      <div className="relative aspect-[4/3] w-full bg-black lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
        <Image
          src="/hero123.jpg"
          alt="Sculptural ceramic vessel, handmade by Marija Josipović"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-contain object-center lg:object-cover lg:object-bottom"
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[48%] bg-gradient-to-b from-black/55 via-black/25 to-transparent lg:block" />

      <div className="px-6 pt-10 pb-12 sm:px-10 lg:absolute lg:top-[18%] lg:left-0 lg:w-full lg:max-w-[34rem] lg:bg-transparent lg:px-16 lg:py-0">
        <div className="hero-copy">
          <p className="mb-5 font-sans text-[11px] font-medium tracking-[0.28em] text-stone uppercase lg:text-[#E4D5C4]">
            Handmade in Croatia
          </p>
          <h1
            id="hero-title"
            className="font-serif text-[clamp(3rem,12vw,5rem)] leading-[0.92] font-light tracking-tight text-ink lg:text-[clamp(3rem,5vw,5rem)] lg:text-[#F7F3EC]"
          >
            Where clay
            <br />
            becomes
            <br />
            <span className="text-taupe italic lg:text-[#E4D5C4]">form.</span>
          </h1>
          <p className="mt-5 max-w-sm font-sans text-[15px] leading-[1.65] font-light text-stone md:text-base lg:text-[#F0E6DA]">
            Original ceramic works by sculptor Marija Josipović, shaped by hand in Osijek.
          </p>
          <div className="mt-7 flex flex-col items-start gap-4">
            <Link
              href="/works"
              className="group inline-flex items-center gap-6 bg-ink px-6 py-3.5 font-sans text-[11px] font-medium tracking-[0.18em] text-ivory uppercase transition-colors duration-300 hover:bg-taupe focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink lg:bg-[#F4F0E9] lg:text-[#29251F] lg:hover:bg-[#E4D5C4] lg:focus-visible:outline-[#F4F0E9]"
            >
              <span>View available pieces</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/studio"
              className="group inline-flex items-center gap-3 font-sans text-[11px] font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:text-taupe focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink lg:text-[#F4F0E9] lg:hover:text-[#E4D5C4] lg:focus-visible:outline-[#F4F0E9]"
            >
              <span className="border-b border-ink/30 pb-1 transition group-hover:border-taupe lg:border-white/40 lg:group-hover:border-[#E4D5C4]">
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
