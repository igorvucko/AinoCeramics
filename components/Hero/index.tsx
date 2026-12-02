import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[#070707] text-[#F4F0E9]"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-[1600px] items-center gap-8 px-6 pt-28 pb-14 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-14 lg:pt-24">
        <div className="hero-copy order-1 lg:col-span-4">
          <p className="mb-5 font-sans text-[10px] font-medium tracking-[0.32em] text-[#C9BEB0] uppercase">
            Handmade in Croatia
          </p>

          <h1
            id="hero-title"
            className="max-w-[12ch] font-serif text-[clamp(2.7rem,4.2vw,4.25rem)] leading-[0.95] font-light tracking-[-0.03em] text-[#F7F3EC]"
          >
            Where clay
            <br />
            becomes
            <br />
            <span className="italic text-[#E4D5C4]">form.</span>
          </h1>

          <p className="mt-6 max-w-[24rem] font-sans text-[15px] leading-[1.7] font-light text-[#D9D0C4]">
            Original works by Marija Josipović. Each piece is shaped by hand.
          </p>

          <div className="mt-8 flex flex-col items-start gap-5">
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
              href="/shipping"
              className="font-sans text-[10px] tracking-[0.18em] text-[#C9BEB0] uppercase underline-offset-4 transition hover:text-[#F4F0E9] hover:underline"
            >
              Ships from Croatia
            </Link>
          </div>
        </div>

        <div className="order-2 flex justify-center lg:col-span-8 lg:justify-end">
          <div className="hero-plate relative aspect-[4/3] w-[min(92vw,1040px)]">
            <Image
              src="/hero123.jpg"
              alt="Sculptural ceramic vessel, handmade by Marija Josipović"
              fill
              priority
              quality={90}
              sizes="(max-width: 1024px) 92vw, 1040px"
              className="object-contain object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
