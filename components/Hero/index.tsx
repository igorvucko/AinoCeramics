import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative bg-[#070707] text-[#F7F3EC]">
      <div className="relative min-h-[70vw] lg:absolute lg:inset-y-0 lg:right-0 lg:min-h-0 lg:w-[56%]">
        <div className="relative aspect-[4/3] w-full lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
          <Image
            src="/hero123.jpg"
            alt="Sculptural ceramic vessel, handmade by Marija Josipović"
            fill
            priority
            quality={90}
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="object-cover object-[center_62%] lg:object-[center_70%]"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-0 max-w-[1152px] items-center px-5 py-12 sm:px-8 lg:min-h-[100svh] lg:px-8 lg:py-28">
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
    </section>
  )
}
