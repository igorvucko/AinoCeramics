import Header from "@/components/Header"
import { getProducts } from "@/services/product_shopify"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

export const metadata = {
  title: "Works",
  description: "Sculptural ceramics by Marija Josipović, handmade in Croatia.",
}

export default async function WorksPage() {
  const products = await getProducts(50)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pt-32 pb-24 md:pt-40">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <div className="mb-16 max-w-2xl md:mb-24">
            <p className="mb-6 text-[10px] tracking-[0.3em] text-stone uppercase">The collection</p>
            <h1 className="mb-6 font-serif text-4xl leading-[1.05] text-ink md:text-6xl">All works</h1>
            <p className="max-w-md leading-relaxed font-light text-stone">
              Each piece is shaped by hand in a small studio in Croatia. No two are alike.
            </p>
          </div>

          {products.length === 0 ? (
            <p className="font-light text-stone">The collection is being prepared.</p>
          ) : (
            <div className="grid grid-cols-1 gap-x-16 gap-y-16 md:grid-cols-2">
              {products.map(({ node }) => {
                const price = node.variants.edges[0]?.node.price
                return (
                  <Link key={node.id} href={`/products/${node.handle}`} className="group block">
                    <div className="aspect-[4/5] bg-[#F3EFE8]">
                      {node.images.edges[0]?.node.url && (
                        <img
                          src={node.images.edges[0].node.url}
                          alt={node.images.edges[0].node.altText || node.title}
                          className="h-full w-full object-contain p-8 md:p-12"
                        />
                      )}
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <p className="font-serif text-2xl font-light text-ink">{node.title}</p>
                      {price && (
                        <p className="text-sm font-light text-stone">
                          {formatPrice(price.amount, price.currencyCode)}
                        </p>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
