import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-[#070707] text-[#F7F3EC]">
      <div className="grid items-center lg:grid-cols-[minmax(300px,42%)_58%]">
        <div className="order-2 px-5 py-12 sm:px-8 lg:order-1 lg:py-20 lg:pr-12 lg:pl-[max(2rem,calc((100vw-1152px)/2))]">
          <div className="hero-copy max-w-md">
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
            <p className="mt-6 max-w-sm font-sans text-[15px] leading-[1.7] font-light text-[#F0E6DA] md:text-base">
              Original ceramic works by sculptor Marija Josipović, shaped by hand in Osijek.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4">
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

        <div className="order-1 lg:order-2">
          <Image
            src="/hero123.jpg"
            alt="Sculptural ceramic vessel, handmade by Marija Josipović"
            width={11467}
            height={8600}
            priority
            quality={90}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="hero-plate h-auto w-full"
            style={{ width: "100%", height: "auto" }}
          />
        </div>
      </div>
    </section>
  )
}
