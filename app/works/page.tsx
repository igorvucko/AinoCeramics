import Header from "@/components/Header"
import { getProducts } from "@/services/product_shopify"
import Link from "next/link"

export const metadata = {
  title: "Works — AINO Studio",
  description: "A collection of unique sculptural ceramics, handmade in Croatia.",
}

export default async function WorksPage() {
  // Dohvaćamo sve proizvode (postavi limit po potrebi, npr. 50)
  const products = await getProducts(50)

  return (
    <>
      <Header />
      <main className="bg-ivory min-h-screen pt-32 md:pt-40 pb-24">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          
          {/* Header sekcije */}
          <div className="max-w-2xl mb-16 md:mb-24">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-8 h-[1px] bg-taupe" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-stone font-medium font-sans">
                The Collection
              </p>
            </div>
            <h1 className="text-ink font-serif text-4xl md:text-6xl leading-[1.1] mb-6">
              All works
            </h1>
            <p className="text-stone font-sans text-base leading-relaxed max-w-md">
              Each piece is shaped by hand in a small studio in Croatia. 
              No two are alike.
            </p>
          </div>

          {/* Grid proizvoda */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {products.map(({ node }) => (
              <Link
                key={node.id}
                href={`/products/${node.handle}`}
                className="group block"
              >
                <div className="aspect-[3/4] overflow-hidden bg-beige">
                  {node.images.edges[0]?.node.url && (
                    <img
                      src={node.images.edges[0].node.url}
                      alt={node.images.edges[0].node.altText || node.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                </div>
                <div className="mt-5 flex justify-between items-start">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-ink mb-1 font-medium">
                      {node.title}
                    </p>
                    <p className="text-[11px] text-stone font-light">
                      Stoneware / 2025
                    </p>
                  </div>
                  {/* Cijena */}
                  <p className="text-[11px] text-stone font-light">
                    {node.variants.edges[0]?.node.price.amount} {node.variants.edges[0]?.node.price.currencyCode}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}