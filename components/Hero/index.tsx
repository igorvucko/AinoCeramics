import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] overflow-hidden bg-black text-[#F7F3EC]"
    >
      <div className="absolute inset-x-[8%] top-[48%] bottom-[6%] md:top-[12%] md:right-[5%] md:bottom-[8%] md:left-[40%] lg:right-[7%] lg:bottom-[9%] lg:left-[42%]">
        <Image
          src="/hero123.jpg"
          alt="Sculptural ceramic vessel photographed against a dark ground"
          fill
          priority
          sizes="(max-width: 768px) 84vw, 55vw"
          className="object-contain object-center"
        />
      </div>

      <div className="relative z-10 flex min-h-[100svh] items-start px-6 pt-28 sm:px-10 md:px-14 md:pt-36 lg:px-20 lg:pt-40">
        <div className="w-full max-w-[22rem] sm:max-w-[24rem]">
          <p className="mb-7 font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#E7DFD4] sm:text-[11px]">
            Handmade in Croatia
          </p>

          <h1
            id="hero-title"
            className="font-serif text-[clamp(3.4rem,5.2vw,6rem)] leading-[0.9] tracking-[-0.045em] text-[#F7F3EC]"
          >
            Where clay
            <br />
            becomes
            <br />
            <span className="italic text-[#E4D5C4]">form.</span>
          </h1>

          <p className="mt-7 max-w-[22rem] font-sans text-[14px] leading-[1.75] text-[#E8E0D4] sm:text-[15px]">
            One-of-a-kind works by Marija Josipović. Shaped by hand in a small
            studio in Croatia.
          </p>

          <div className="mt-8 flex flex-col items-start gap-5">
            <Link
              href="/works"
              className="group inline-flex items-center gap-8 bg-[#F4F0E9] px-7 py-4 font-sans text-[10px] font-medium uppercase tracking-[0.22em] whitespace-nowrap text-[#29251F] transition-colors duration-300 hover:bg-[#E4D5C4]"
            >
              <span>Explore the collection</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/studio"
              className="group inline-flex items-center gap-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#F4F0E9] transition-colors hover:text-[#E4D5C4]"
            >
              <span className="border-b border-white/40 pb-1 group-hover:border-[#E4D5C4]">
                Meet the artist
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
