import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative bg-[#070707] text-[#F7F3EC]">
      <div className="relative lg:min-h-[100svh]">
        <div className="relative aspect-[4/3] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%]">
          <Image
            src="/hero123.jpg"
            alt="Sculptural ceramic vessel, handmade by Marija Josipović"
            fill
            priority
            quality={90}
            sizes="(max-width: 1024px) 100vw, 64vw"
            className="hero-plate object-cover object-[center_72%] lg:object-[center_46%]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070707] to-transparent lg:hidden" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-48 bg-gradient-to-r from-[#070707] to-transparent lg:block" />
        </div>

        <div className="relative z-10 flex lg:min-h-[100svh] lg:items-center">
          <div className="w-full px-5 py-12 text-center sm:px-8 lg:w-[40%] lg:py-28 lg:pr-6 lg:pl-[max(2rem,calc((100vw-1152px)/2))] lg:text-left">
            <div className="hero-copy mx-auto max-w-md lg:mx-0">
              <p className="mb-5 font-sans text-[11px] font-medium tracking-[0.28em] text-[#E4D5C4] uppercase">
                Handmade in Croatia
              </p>
              <h1
                id="hero-title"
                className="font-serif text-[clamp(3.1rem,6vw,4.8rem)] leading-[0.92] font-light tracking-tight text-[#F7F3EC]"
              >
                Where clay
                <br />
                becomes
                <br />
                <span className="text-[#E4D5C4] italic">form.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-sm font-sans text-[15px] leading-[1.7] font-light text-[#F0E6DA] md:text-base lg:mx-0">
                Original ceramic works by sculptor Marija Josipović, shaped by hand in Osijek.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 lg:items-start">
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
        </div>
      </div>
    </section>
  )
}
