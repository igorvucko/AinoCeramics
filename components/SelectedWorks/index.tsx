import Link from "next/link"
import type { ShopifyProductEdge } from "@/types/shopify/page"
import { formatPrice } from "@/lib/utils"

export default function SelectedWorks({ products }: { products: ShopifyProductEdge[] }) {
  const works = products.slice(0, 2)

  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-28">
        <div className="mb-12 flex items-end justify-between gap-8 md:mb-16">
          <div>
            <p className="mb-4 text-[10px] tracking-[0.3em] text-stone uppercase">Available now</p>
            <h2 className="font-serif text-3xl leading-[1.08] font-light text-ink md:text-5xl">
              In the studio
            </h2>
          </div>
          <Link
            href="/works"
            className="group hidden items-center gap-3 text-[11px] tracking-[0.2em] text-ink uppercase transition hover:text-taupe md:inline-flex"
          >
            <span className="border-b border-ink/40 pb-1 transition group-hover:border-taupe">All works</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {works.length === 0 ? (
          <p className="font-light text-stone">New works will appear here as they leave the kiln.</p>
        ) : (
          <div className="grid grid-cols-1 gap-x-16 gap-y-14 md:grid-cols-2">
            {works.map(({ node }) => {
              const price = node.variants.edges[0]?.node.price
              return (
                <Link key={node.id} href={`/products/${node.handle}`} className="group block">
                  <div className="aspect-[4/5] bg-[#F3EFE8]">
                    {node.images.edges[0]?.node.url && (
                      <img
                        src={node.images.edges[0].node.url}
                        alt={node.images.edges[0].node.altText || node.title}
                        className="h-full w-full object-contain p-8 transition-transform duration-700 group-hover:scale-[1.02] md:p-12"
                      />
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <p className="font-serif text-2xl font-light text-ink">{node.title}</p>
                    {price && (
                      <p className="text-sm font-light text-stone">{formatPrice(price.amount, price.currencyCode)}</p>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        <Link
          href="/works"
          className="mt-10 inline-flex items-center gap-3 text-[11px] tracking-[0.2em] text-ink uppercase md:hidden"
        >
          <span className="border-b border-ink/40 pb-1">All works</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  )
}
