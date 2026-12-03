import { getProduct, getProducts } from "@/services/product_shopify"
import Header from "@/components/Header"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import ProductGallery from "@/components/ProductGallery"
import AddToCart from "@/components/AddToCart"
import { formatPrice } from "@/lib/utils"

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params
  const product = await getProduct(handle).catch(() => null)
  if (!product) return { title: "Work" }
  const image = product.images.edges[0]?.node.url
  return {
    title: product.title,
    description: product.description || `${product.title}, a ceramic work by Marija Josipović.`,
    openGraph: image ? { images: [image] } : undefined,
  }
}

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
  const image = product.images.edges[0]?.node

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description || undefined,
    image: image?.url,
    brand: { "@type": "Brand", name: "AINO" },
    offers: price
      ? {
          "@type": "Offer",
          priceCurrency: price.currencyCode,
          price: price.amount,
          availability: available ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
          url: `https://ainoceramics.com/products/${product.handle}`,
        }
      : undefined,
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pt-24 pb-20 md:pt-32">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <nav className="mb-8 text-[10px] tracking-[0.2em] text-stone uppercase md:mb-12" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-ink">Home</Link>
            <span className="mx-3">/</span>
            <Link href="/works" className="transition hover:text-ink">Works</Link>
            <span className="mx-3">/</span>
            <span className="text-ink">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <ProductGallery images={product.images.edges} title={product.title} />

            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="mb-4 text-[10px] tracking-[0.28em] text-stone uppercase">AINO</p>
              <h1 className="mb-4 font-serif text-4xl leading-[1.05] font-light text-ink md:text-5xl">{product.title}</h1>
              {price && (
                <p className="mb-8 text-lg font-light text-stone md:text-xl">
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
                  {" · "}
                  <Link href="/terms" className="border-b border-ink/30 text-ink">Terms</Link>
                </p>
              </div>

              <div className="mt-12 border-t border-ink/10 pt-8">
                <p className="text-[11px] tracking-[0.18em] text-stone uppercase">Made in Osijek</p>
                <Link
                  href="/custom"
                  className="group mt-6 inline-flex items-center gap-3 text-[11px] tracking-[0.22em] text-ink uppercase transition hover:text-taupe"
                >
                  <span className="border-b border-ink/30 pb-1">Commission a piece</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-24 border-t border-ink/10 pt-16">
              <h2 className="mb-10 font-serif text-3xl font-light text-ink">Other works</h2>
              <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
                {related.map(({ node }) => {
                  const relatedImage = node.images.edges[0]?.node
                  return (
                    <Link key={node.id} href={`/products/${node.handle}`} className="group block">
                      {relatedImage?.url && (
                        <Image
                          src={relatedImage.url}
                          alt={relatedImage.altText || node.title}
                          width={relatedImage.width || 1200}
                          height={relatedImage.height || 1500}
                          sizes="(max-width: 640px) 100vw, 540px"
                          className="h-auto w-full transition duration-700 ease-out group-hover:scale-[1.015]"
                          style={{ width: "100%", height: "auto" }}
                        />
                      )}
                      <p className="mt-4 font-serif text-2xl font-light text-ink">{node.title}</p>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  )
}
