import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative bg-black text-[#F6F1EA]"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-[1720px] items-center lg:grid-cols-[minmax(300px,0.78fr)_1.22fr]">
        <div className="hero-copy px-6 pt-28 pb-4 sm:px-10 lg:py-0 lg:pr-6 lg:pl-16">
          <p className="mb-6 font-sans text-[11px] font-medium tracking-[0.28em] text-[#C9BEB0] uppercase">
            Handmade in Croatia
          </p>
          <h1
            id="hero-title"
            className="max-w-[11ch] font-serif text-[clamp(3.4rem,5.4vw,5.75rem)] leading-[0.92] font-light tracking-[-0.03em] text-[#F7F3EC]"
          >
            Where clay
            <br />
            becomes
            <br />
            <span className="italic text-[#E4D5C4]">form.</span>
          </h1>
          <p className="mt-7 max-w-[26rem] font-sans text-base leading-[1.7] font-light text-[#E4D9CC] md:text-[17px]">
            Original ceramic works by sculptor Marija Josipović. Shaped by hand
            in Osijek. Each one is individual.
          </p>
          <div className="mt-9 flex flex-col items-start gap-5">
            <Link
              href="/works"
              className="group inline-flex items-center gap-8 bg-[#F4F0E9] px-7 py-4 font-sans text-[11px] font-medium tracking-[0.2em] text-[#29251F] uppercase transition-colors duration-300 hover:bg-[#E4D5C4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E9]"
            >
              <span>View available pieces</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/studio"
              className="group inline-flex items-center gap-3 font-sans text-[11px] font-medium tracking-[0.18em] text-[#F4F0E9] uppercase transition-colors hover:text-[#E4D5C4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E9]"
            >
              <span className="border-b border-white/40 pb-1 transition group-hover:border-[#E4D5C4]">The studio</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-center px-3 pt-2 pb-12 sm:px-6 lg:h-[100svh] lg:px-4 lg:py-10">
          <div className="hero-plate relative aspect-[4/3] w-[min(96vw,1100px)] lg:h-[min(86svh,920px)] lg:w-auto lg:max-w-full">
            <Image
              src="/hero123.jpg"
              alt="Sculptural ceramic vessel, handmade by Marija Josipović"
              fill
              priority
              quality={90}
              sizes="(max-width: 1024px) 96vw, 1200px"
              className="object-contain object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
