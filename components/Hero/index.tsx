import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] bg-black text-[#F4F0E9]"
    >
      <Image
        src="/hero123.jpg"
        alt="Sculptural ceramic vessel photographed against a dark ground"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_46%]"
      />

      <div className="relative z-10 flex min-h-[100svh] items-end px-6 pt-28 pb-14 sm:px-10 md:items-center md:px-14 md:pb-0 lg:px-20">
        <div className="w-full max-w-[26rem]">
          <div className="mb-8 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-9 shrink-0 bg-[#C4B6A4]" />
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#E7DFD4] sm:text-[11px]">
              Sculptural ceramics <span className="px-1.5 text-[#C4B6A4]">/</span> Made in Croatia
            </p>
          </div>

          <h1
            id="hero-title"
            className="font-serif text-[clamp(3.4rem,6vw,6.4rem)] leading-[0.92] tracking-[-0.045em] text-[#F7F3EC]"
          >
            Where clay
            <br />
            becomes
            <br />
            <span className="italic text-[#D9CBBA]">form.</span>
          </h1>

          <p className="mt-8 max-w-[24rem] font-sans text-[14px] leading-[1.85] text-[#E6DED3] sm:text-[15px]">
            One-of-a-kind works by artist Marija Josipović. Shaped by hand in
            Croatia, each piece reveals the character of its material and the
            touch of its maker.
          </p>

          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
            <Link
              href="/works"
              className="group inline-flex min-h-14 items-center justify-between gap-9 bg-[#F4F0E9] px-7 py-4 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#29251F] transition-colors duration-300 hover:bg-[#D9CBBA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E9]"
            >
              <span>Explore the collection</span>
              <span aria-hidden="true" className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/studio"
              className="group inline-flex items-center gap-3 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#F4F0E9] transition-colors duration-300 hover:text-[#D9CBBA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E9]"
            >
              <span className="border-b border-white/40 pb-1 transition-colors duration-300 group-hover:border-[#D9CBBA]">
                Meet the artist
              </span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      <p className="absolute right-6 bottom-7 z-10 hidden items-center gap-3 sm:right-10 sm:flex lg:right-14">
        <span aria-hidden="true" className="h-px w-7 bg-white/55" />
        <span className="font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-white/75">
          Hand-formed in Croatia
        </span>
      </p>
    </section>
  )
}
