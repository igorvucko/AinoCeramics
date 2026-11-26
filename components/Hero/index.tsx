import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="grid min-h-0 grid-cols-1 bg-[#F1EEE8] text-[#25231F] lg:min-h-[calc(100svh-76px)] lg:grid-cols-[0.82fr_1.18fr]"
    >
      {/* Editorial text panel */}
      <div className="order-2 flex flex-col justify-center px-8 py-16 sm:px-12 sm:py-20 lg:order-1 lg:px-14 lg:py-16 xl:px-20 2xl:px-28">
        <div className="max-w-[35rem]">
          <div className="mb-9 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-9 shrink-0 bg-[#9A8572]"
            />
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#786B5F] sm:text-[11px]">
              Sculptural ceramics <span className="px-1.5">/</span> Made in Croatia
            </p>
          </div>

          <h1
            id="hero-title"
            className="max-w-[11ch] font-serif text-[clamp(3.35rem,5.25vw,5.8rem)] font-normal leading-[0.96] tracking-[-0.055em] text-[#29251F]"
          >
            Where clay
            <br />
            becomes
            <br />
            <span className="font-normal italic text-[#947D68]">form.</span>
          </h1>

          <p className="mt-8 max-w-[25rem] font-sans text-[14px] font-normal leading-[1.9] tracking-[0.005em] text-[#625B53] sm:text-[15px]">
            One-of-a-kind works by artist Marija Josipović. Shaped by hand in
            Croatia, each piece reveals the character of its material and the
            touch of its maker.
          </p>

          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
            <Link
              href="/works"
              className="group inline-flex min-h-14 items-center justify-between gap-9 bg-[#29251F] px-7 py-4 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4F0E9] transition-colors duration-300 hover:bg-[#796858] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#796858]"
            >
              <span>Explore the collection</span>
              <span
                aria-hidden="true"
                className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <Link
              href="/studio"
              className="group inline-flex items-center gap-3 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#49433C] transition-colors duration-300 hover:text-[#947D68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#947D68]"
            >
              <span className="border-b border-[#AFA397] pb-1 transition-colors duration-300 group-hover:border-[#947D68]">
                Meet the artist
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-16 flex max-w-[35rem] items-center justify-between border-t border-[#D8D1C7] pt-5 sm:mt-20">
          <p className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-[#8A8075]">
            Form <span className="px-1">·</span> Texture <span className="px-1">·</span> Presence
          </p>
          <p className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-[#8A8075]">
            AINO Studio
          </p>
        </div>
      </div>

      {/* Full-height artwork image */}
      <figure className="relative order-1 h-[54svh] min-h-[360px] max-h-[640px] overflow-hidden bg-[#171613] sm:h-[60svh] lg:order-2 lg:h-auto lg:min-h-0 lg:max-h-none">
        <Image
          src="/hero123.jpg"
          alt="Sculptural ceramic work with a natural, tactile surface, photographed against a dark background"
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 58vw"
          className="object-cover object-[52%_52%] max-lg:scale-[0.96] lg:scale-[0.90]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/5"
        />
        <figcaption className="absolute bottom-6 left-6 flex items-center gap-3 sm:bottom-8 sm:left-9">
          <span aria-hidden="true" className="h-px w-7 bg-white/65" />
          <span className="font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-white/80">
            Hand-formed in Croatia
          </span>
        </figcaption>
      </figure>
    </section>
  )
}
