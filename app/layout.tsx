import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import Footer from "@/components/Footer"
import PageLoader from "@/components/PageLoader"
import CartProvider from "@/components/CartProvider"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "AINO Studio — Sculptural Ceramics",
    template: "%s — AINO Studio",
  },
  description:
    "Handmade sculptural ceramics by academic sculptor Marija Josipović, shaped in a small studio in Croatia.",
  openGraph: {
    title: "AINO Studio — Sculptural Ceramics",
    description:
      "One-of-a-kind ceramic works by Marija Josipović. Shaped by hand in Croatia.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-ivory text-ink antialiased">
        <CartProvider>
          <PageLoader />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
