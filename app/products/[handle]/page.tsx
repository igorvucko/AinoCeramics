import { getProduct, getProducts } from "@/services/product_shopify"
import Header from "@/components/Header"
import Link from "next/link"
import { notFound } from "next/navigation"
import ProductGallery from "@/components/ProductGallery"
import AddToCart from "@/components/AddToCart"
import { formatPrice } from "@/lib/utils"

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params

  let product
  try {
    product = await getProduct(handle)
  } catch {
    notFound()
  }

  if (!product) notFound()

  const variant = product.variants.edges[0]?.node
  const price = variant?.price
  const available = Boolean(variant?.availableForSale)
  const related = (await getProducts(8)).filter(({ node }) => node.handle !== product.handle).slice(0, 2)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pt-24 pb-20 md:pt-32">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <nav className="mb-8 text-[10px] tracking-[0.2em] text-stone uppercase md:mb-12" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-ink">Home</Link>
            <span className="mx-3">/</span>
            <Link href="/works" className="transition hover:text-ink">Works</Link>
            <span className="mx-3">/</span>
            <span className="text-ink">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20">
            <ProductGallery images={product.images.edges} title={product.title} />

            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="mb-4 text-[10px] tracking-[0.28em] text-stone uppercase">AINO</p>
              <h1 className="mb-4 font-serif text-3xl leading-[1.05] text-ink md:text-5xl">{product.title}</h1>
              {price && (
                <p className="mb-8 text-lg text-stone md:text-xl">
                  {formatPrice(price.amount, price.currencyCode)}
                </p>
              )}
              {product.description && (
                <p className="mb-10 max-w-md leading-relaxed font-light text-stone">{product.description}</p>
              )}

              <div className="space-y-4 border-t border-ink/10 pt-8">
                <p className="text-[11px] tracking-[0.2em] text-stone uppercase">
                  {available ? "Available" : "Sold"}
                </p>
                <AddToCart variantId={variant?.id} available={available} />
                <p className="pt-2 text-[11px] leading-relaxed font-light text-stone">
                  Ships from Croatia. Outside the EU, import charges are paid on delivery.{" "}
                  <Link href="/shipping" className="border-b border-ink/30 text-ink">Shipping</Link>
                </p>
              </div>

              <div className="mt-12 border-t border-ink/10 pt-8">
                <p className="text-[11px] tracking-[0.18em] text-stone uppercase">Made in Osijek</p>
                <Link
                  href="/custom"
                  className="mt-6 inline-flex items-center gap-3 text-[11px] tracking-[0.22em] text-ink uppercase transition hover:text-taupe"
                >
                  <span className="border-b border-ink/30 pb-1">Commission a piece</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-24 border-t border-ink/10 pt-16">
              <h2 className="mb-10 font-serif text-3xl font-light text-ink">Other works</h2>
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                {related.map(({ node }) => (
                  <Link key={node.id} href={`/products/${node.handle}`} className="group block">
                    <div className="aspect-[4/5] bg-[#F3EFE8]">
                      {node.images.edges[0]?.node.url && (
                        <img
                          src={node.images.edges[0].node.url}
                          alt={node.images.edges[0].node.altText || node.title}
                          className="h-full w-full object-contain p-8"
                        />
                      )}
                    </div>
                    <p className="mt-4 font-serif text-2xl font-light text-ink">{node.title}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  )
}
