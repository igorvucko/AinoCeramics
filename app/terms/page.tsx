import Header from "@/components/Header"
import Link from "next/link"

export const metadata = {
  title: "Terms — AINO",
  description: "Terms of sale for AINO Studio.",
}

export default function TermsPage() {
  return (
    <>
      <Header solid />
      <main className="bg-ivory pt-32 pb-24 md:pt-40 md:pb-32">
        <article className="mx-auto max-w-2xl px-6">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">Legal</p>
          <h1 className="mb-10 font-serif text-4xl font-light text-ink md:text-5xl">Terms</h1>
          <div className="space-y-6 text-sm leading-[1.85] font-light text-stone md:text-base">
            <p>
              These terms apply to purchases and commissions from AINO Studio, Osijek, Croatia. By placing an order you agree to them.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">The work</h2>
            <p>
              Every piece is made by hand. Small differences in form, surface, and tone are part of the work, not defects. Photographs are as accurate as possible, but a screen cannot fully match the material.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Orders</h2>
            <p>
              An order is confirmed when payment is received. Prices are shown in the currency of the shop. Each listed piece is unique and is removed from sale once sold.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Shipping and duties</h2>
            <p>
              Shipping is calculated at checkout. Delivery times are estimates. For orders outside the European Union, the buyer is responsible for any import duty, tax, or customs fee charged by their country. We cannot predict or include those charges.
            </p>
            <p>
              Full shipping notes are on the <Link href="/shipping" className="border-b border-ink/30 text-ink">shipping page</Link>.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Returns</h2>
            <p>
              Because each piece is unique and made to order or one of a kind, we do not accept returns for change of mind. If a piece arrives damaged, write to us within 7 days of delivery with photographs. We will repair, replace, or refund as appropriate.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Commissions</h2>
            <p>
              Custom work is agreed in writing before it begins. A deposit may be required. Commissioned pieces are not returnable once production has started, except in the case of damage in transit.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Contact</h2>
            <p>1studio.aino@gmail.com</p>
          </div>
        </article>
      </main>
    </>
  )
}
