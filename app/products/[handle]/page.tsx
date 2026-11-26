import { getProduct } from "@/services/product_shopify"
import Header from "@/components/Header"
import Link from "next/link"
import { notFound } from "next/navigation"
import ProductGallery from "@/components/ProductGallery"

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params
  
  let product
  try {
    product = await getProduct(handle)
  } catch (error) {
    notFound()
  }

  if (!product) {
    notFound()
  }

  const variant = product.variants.edges[0]?.node
  const price = variant?.price
  const available = variant?.availableForSale

  return (
    <>
      <Header />
      
      <main className="bg-ivory min-h-screen pt-24 md:pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          
          <nav className="mb-8 md:mb-12 text-[10px] uppercase tracking-[0.2em] text-stone">
            <Link href="/" className="hover:text-ink transition">Home</Link>
            <span className="mx-3">/</span>
            <Link href="/works" className="hover:text-ink transition">Works</Link>
            <span className="mx-3">/</span>
            <span className="text-ink">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
            
            {/* Lijeva strana — Galerija */}
            <ProductGallery 
              images={product.images.edges} 
              title={product.title} 
            />

            {/* Desna strana — Informacije */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              
              <h1 className="font-serif text-3xl md:text-5xl text-ink leading-[1.1] mb-4">
                {product.title}
              </h1>
              
              {price && (
                <p className="text-lg md:text-xl text-stone mb-8">
                  {price.amount} {price.currencyCode}
                </p>
              )}

              {product.description && (
                <div className="prose prose-sm text-stone leading-relaxed mb-10 max-w-md">
                  <p>{product.description}</p>
                </div>
              )}

              <div className="border-t border-ink/10 pt-8 space-y-4">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em]">
                  <span className={`w-2 h-2 rounded-full ${available ? 'bg-green-700' : 'bg-red-700'}`} />
                  <span className="text-stone">
                    {available ? "Available" : "Sold out"}
                  </span>
                </div>

                <button
                  disabled={!available}
                  className="w-full bg-ink text-ivory py-4 px-8 text-[11px] uppercase tracking-[0.2em] hover:bg-taupe transition disabled:bg-stone/40 disabled:cursor-not-allowed"
                >
                  {available ? "Add to cart" : "Sold out"}
                </button>
                
                <p className="text-[10px] text-stone/70 text-center pt-2">
                  Handmade in Croatia — each piece is unique
                </p>
              </div>

              <div className="mt-12 space-y-3 text-[11px] text-stone border-t border-ink/10 pt-8">
                <div className="flex justify-between">
                  <span className="uppercase tracking-[0.15em]">Material</span>
                  <span>Stoneware</span>
                </div>
                <div className="flex justify-between">
                  <span className="uppercase tracking-[0.15em]">Origin</span>
                  <span>Croatia</span>
                </div>
                <div className="flex justify-between">
                  <span className="uppercase tracking-[0.15em]">Year</span>
                  <span>2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}