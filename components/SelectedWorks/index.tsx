import Image from "next/image"
import Link from "next/link"
import type { ShopifyProductEdge } from "@/types/shopify/page"
import { formatPrice } from "@/lib/utils"

const FEATURED = ["boru", "kishur", "hagane"]

export default function SelectedWorks({ products }: { products: ShopifyProductEdge[] }) {
  const byHandle = new Map(products.map((edge) => [edge.node.handle, edge]))
  const works = FEATURED.map((handle) => byHandle.get(handle)).filter((edge) => edge != null)

  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-[1152px] px-5 py-16 md:px-8 md:py-24">
        <div className="mb-10 flex items-end justify-between gap-8 md:mb-14">
          <div>
            <p className="mb-4 text-[11px] tracking-[0.28em] text-stone uppercase">Available now</p>
            <h2 className="font-serif text-[clamp(2.3rem,4vw,3.4rem)] leading-[1.05] font-light text-ink">
              In the studio
            </h2>
          </div>
          <Link
            href="/works"
            className="group hidden items-center gap-3 text-[12px] tracking-[0.16em] text-ink uppercase transition hover:text-taupe md:inline-flex"
          >
            <span className="border-b border-ink/40 pb-1 transition group-hover:border-taupe">All works</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {works.length === 0 ? (
          <p className="text-base font-light text-stone">New works will appear here as they leave the kiln.</p>
        ) : (
          <div className="grid grid-cols-1 gap-y-14 md:grid-cols-3 md:gap-x-8">
            {works.map(({ node }) => {
              const variant = node.variants.edges[0]?.node
              const price = variant?.price
              const image = node.images.edges[0]?.node
              return (
                <Link key={node.id} href={`/products/${node.handle}`} className="work-card group block">
                  <div className="overflow-hidden bg-[#F3EFE8]">
                    {image?.url && (
                      <Image
                        src={image.url}
                        alt={image.altText || node.title}
                        width={1200}
                        height={1500}
                        sizes="(max-width: 768px) 92vw, 360px"
                        className="h-auto w-full transition duration-700 ease-out group-hover:scale-[1.015]"
                        style={{ width: "100%", height: "auto" }}
                      />
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <p className="font-serif text-[1.7rem] leading-none font-light text-ink">{node.title}</p>
                    <p className="text-[11px] tracking-[0.14em] text-stone uppercase">
                      {variant?.availableForSale ? "Available" : "Sold"}
                    </p>
                  </div>
                  {price && (
                    <p className="mt-2 text-[13px] font-light text-stone">
                      {formatPrice(price.amount, price.currencyCode)}
                    </p>
                  )}
                </Link>
              )
            })}
          </div>
        )}

        <Link
          href="/works"
          className="mt-12 inline-flex items-center gap-3 text-[12px] tracking-[0.16em] text-ink uppercase md:hidden"
        >
          <span className="border-b border-ink/40 pb-1">All works</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  )
}
