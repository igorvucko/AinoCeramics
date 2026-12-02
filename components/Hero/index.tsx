import Image from "next/image"
import Link from "next/link"

function HeroCopy({ onDark }: { onDark: boolean }) {
  const eyebrow = onDark ? "text-[#E4D5C4]" : "text-stone"
  const title = onDark ? "text-[#F7F3EC]" : "text-ink"
  const word = onDark ? "italic text-[#E4D5C4]" : "italic text-taupe"
  const body = onDark ? "text-[#F0E6DA]" : "text-stone"
  const button = onDark
    ? "bg-[#F4F0E9] text-[#29251F] hover:bg-[#E4D5C4] focus-visible:outline-[#F4F0E9]"
    : "bg-ink text-ivory hover:bg-taupe focus-visible:outline-ink"
  const link = onDark
    ? "text-[#F4F0E9] hover:text-[#E4D5C4] focus-visible:outline-[#F4F0E9]"
    : "text-ink hover:text-taupe focus-visible:outline-ink"
  const line = onDark
    ? "border-white/40 group-hover:border-[#E4D5C4]"
    : "border-ink/30 group-hover:border-taupe"

  return (
    <div className="hero-copy max-w-xl">
      <p className={`mb-6 font-sans text-[11px] font-medium uppercase tracking-[0.28em] ${eyebrow}`}>
        Handmade in Croatia
      </p>
      <h1
        id={onDark ? "hero-title" : undefined}
        className={`max-w-[11ch] font-serif text-[clamp(3.4rem,5.2vw,5.6rem)] font-light leading-[0.92] tracking-tight ${title}`}
      >
        Where clay
        <br />
        becomes
        <br />
        <span className={word}>form.</span>
      </h1>
      <p className={`mt-7 max-w-[28rem] font-sans text-base font-light leading-[1.7] md:text-[17px] ${body}`}>
        Original ceramic works by sculptor Marija Josipović. Shaped by hand in
        Osijek. Each one is individual.
      </p>
      <div className="mt-9 flex flex-col items-start gap-5">
        <Link
          href="/works"
          className={`group inline-flex items-center gap-8 px-7 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${button}`}
        >
          <span>View available pieces</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
        <Link
          href="/studio"
          className={`group inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${link}`}
        >
          <span className={`border-b pb-1 transition ${line}`}>The studio</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-black">
      <div className="relative">
        <Image
          src="/hero123.jpg"
          alt="Sculptural ceramic vessel, handmade by Marija Josipović"
          width={2048}
          height={1536}
          priority
          quality={90}
          sizes="100vw"
          className="block h-auto w-full"
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-black/50 via-black/20 to-transparent lg:block" />
        <div className="absolute inset-0 hidden items-center lg:flex">
          <div className="w-full max-w-[680px] px-10 xl:px-16">
            <HeroCopy onDark />
          </div>
        </div>
      </div>
      <div className="bg-ivory px-6 py-12 sm:px-10 lg:hidden">
        <HeroCopy onDark={false} />
      </div>
    </section>
  )
}
