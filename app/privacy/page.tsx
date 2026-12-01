import Header from "@/components/Header"

export const metadata = {
  title: "Privacy — AINO",
  description: "How AINO Studio handles personal information.",
}

export default function PrivacyPage() {
  return (
    <>
      <Header solid />
      <main className="bg-ivory pt-32 pb-24 md:pt-40 md:pb-32">
        <article className="mx-auto max-w-2xl px-6">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">Legal</p>
          <h1 className="mb-10 font-serif text-4xl font-light text-ink md:text-5xl">Privacy</h1>
          <div className="space-y-6 text-sm leading-[1.85] font-light text-stone md:text-base">
            <p>
              AINO Studio is operated from Osijek, Croatia. This page explains what information we collect when you use this website, place an order, or write to us.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">What we collect</h2>
            <p>
              If you place an order, we receive your name, email, shipping address, and the details of the piece you bought. Payment is handled by Shopify. We do not see or store your card number.
            </p>
            <p>
              If you send an inquiry, we receive your name, email, and the message you write. Commission forms also include project type and timeline.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">How we use it</h2>
            <p>
              We use this information to fulfil orders, reply to messages, arrange shipping, and, if you ask, send occasional studio notes. We do not sell your information.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Who else sees it</h2>
            <p>
              Shopify processes checkout and payments. A shipping carrier receives the address needed to deliver the piece. Resend delivers inquiry emails to the studio. These services process data only to do that work.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">How long we keep it</h2>
            <p>
              Order records are kept as required for accounting and tax in Croatia. Inquiry messages are kept only as long as needed to respond and follow up.
            </p>
            <h2 className="pt-4 font-serif text-2xl font-light text-ink">Your rights</h2>
            <p>
              You may ask what we hold about you, ask for a correction, or ask us to delete it where the law allows. Write to 1studio.aino@gmail.com.
            </p>
          </div>
        </article>
      </main>
    </>
  )
}
