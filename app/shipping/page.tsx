import Header from "@/components/Header"

export const metadata = {
  title: "Shipping — AINO",
  description: "How AINO Studio ships, and what to expect with duties.",
}

export default function ShippingPage() {
  return (
    <>
      <Header solid />
      <main className="bg-ivory pt-32 pb-24 md:pt-40 md:pb-32">
        <article className="mx-auto max-w-2xl px-6">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">Orders</p>
          <h1 className="mb-10 font-serif text-4xl font-light text-ink md:text-5xl">Shipping</h1>
          <div className="space-y-6 text-sm leading-[1.85] font-light text-stone md:text-base">
            <p>
              Pieces leave the studio in Osijek, Croatia, packed for a fragile ceramic object. Shipping is calculated at checkout based on destination.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Where we ship</h2>
            <p>
              We ship within the European Union, to the United Kingdom, and to the United States. Other destinations can be arranged by writing to the studio before you order.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Timing</h2>
            <p>
              Orders are packed within a few working days. Transit is typically 3 to 7 days inside the EU, and 5 to 12 days to the UK and the US. Customs can add time we cannot control.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Duties and tax</h2>
            <p>
              Inside the EU, VAT is included as required and there is no import duty between member states.
            </p>
            <p>
              Orders to the United Kingdom and the United States may be charged import duty, VAT, or a brokerage fee by the destination country. Those charges are the buyer’s responsibility. They are not included in the price or the shipping fee, and we cannot quote them in advance.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Damage</h2>
            <p>
              If a piece arrives damaged, write to 1studio.aino@gmail.com within 7 days, with photographs of the piece and the packaging. We will make it right.
            </p>
          </div>
        </article>
      </main>
    </>
  )
}
