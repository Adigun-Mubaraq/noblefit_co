"use client"

import { useState } from "react"
import { useStore, type Product } from "@/lib/store"
import { ProductCard } from "@/components/product-card"
import { ProductModal } from "@/components/product-modal"
import { useCountdown } from "@/hooks/use-countdown"

export function FeaturedDropSection() {
  const { products, featuredDrop } = useStore()
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const countdown = useCountdown(6)

  const featuredProducts = products.filter((p) =>
    featuredDrop.featuredProductIds.includes(p.id)
  )

  function handleViewDetails(product: Product) {
    setSelectedProduct(product)
    setModalOpen(true)
  }

  if (featuredProducts.length === 0) return null

  return (
    <section id="collection" className="bg-off-black py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm tracking-[0.3em] text-gold uppercase">
              {featuredDrop.subtext}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-cream md:text-4xl">
              {featuredDrop.headline}
            </h2>
          </div>

          {featuredDrop.countdownEnabled && (
            <div className="flex items-center gap-1">
              <span className="mr-2 text-xs tracking-wider text-cream/40 uppercase">
                Ends in
              </span>
              {[
                { value: countdown.hours, label: "H" },
                { value: countdown.minutes, label: "M" },
                { value: countdown.seconds, label: "S" },
              ].map((unit, i) => (
                <div key={i} className="flex items-center gap-1">
                  <span className="flex h-10 w-10 items-center justify-center bg-charcoal font-mono text-sm text-gold animate-count-pulse">
                    {String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] text-cream/30">{unit.label}</span>
                  {i < 2 && <span className="mx-0.5 text-cream/20">:</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onViewDetails={handleViewDetails} />
          ))}
        </div>
      </div>

      <ProductModal product={selectedProduct} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  )
}
