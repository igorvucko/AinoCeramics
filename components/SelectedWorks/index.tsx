import Link from "next/link"
import type { ShopifyProductEdge } from "@/types/shopify/page"
import { formatPrice } from "@/lib/utils"

export default function SelectedWorks({ products }: { products: ShopifyProductEdge[] }) {
  const works = products.slice(0, 3)

  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-stone">Selected works</p>
            <h2 className="mb-6 font-serif text-3xl font-light leading-[1.08] text-ink md:text-5xl">
              Recent pieces from the studio
            </h2>
            <p className="mb-8 max-w-sm font-light leading-relaxed text-stone">
              Each object is finished by hand. What you see here is what is currently in the studio.
            </p>
            <Link
              href="/works"
              className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-ink transition hover:text-taupe"
            >
              <span className="border-b border-ink/40 pb-1 transition group-hover:border-taupe">View all works</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>

          <div className="lg:col-span-8">
            {works.length === 0 ? (
              <p className="font-light text-stone">New works will appear here as they leave the kiln.</p>
            ) : (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                {works.map(({ node }) => {
                  const price = node.variants.edges[0]?.node.price
                  return (
                    <Link key={node.id} href={`/products/${node.handle}`} className="group block">
                      <div className="aspect-3/4 overflow-hidden bg-beige">
                        {node.images.edges[0]?.node.url && (
                          <img
                            src={node.images.edges[0].node.url}
                            alt={node.images.edges[0].node.altText || node.title}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>
                      <div className="mt-5 flex items-baseline justify-between gap-3">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-ink">{node.title}</p>
                        {price && (
                          <p className="text-[11px] text-stone">{formatPrice(price.amount, price.currencyCode)}</p>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
