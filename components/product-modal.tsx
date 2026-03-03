"use client"

import { useState } from "react"
import Image from "next/image"
import { type Product, formatPrice, useStore } from "@/lib/store"
import { useCountdown } from "@/hooks/use-countdown"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Clock, Truck, ShieldCheck, RotateCcw } from "lucide-react"

interface ProductModalProps {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function LiveCountdown({ hours }: { hours: number }) {
  const time = useCountdown(hours)
  return (
    <span className="inline-flex items-center gap-0.5 font-mono text-xs font-bold text-gold tabular-nums">
      <span className="bg-gold/15 px-1 py-px">{String(time.hours).padStart(2, "0")}</span>
      <span className="animate-count-pulse text-gold">:</span>
      <span className="bg-gold/15 px-1 py-px">{String(time.minutes).padStart(2, "0")}</span>
      <span className="animate-count-pulse text-gold">:</span>
      <span className="bg-gold/15 px-1 py-px">{String(time.seconds).padStart(2, "0")}</span>
    </span>
  )
}

export function ProductModal({ product, open, onOpenChange }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const { urgency, addToCart } = useStore()

  if (!product) return null

  const showDiscount = product.oldPrice > product.price
  const discount = showDiscount
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0
  const isLowStock = product.stockCount <= urgency.stockWarningThreshold

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size first.")
      return
    }
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      quantity: 1
    })
    toast.success(`${product.name} added to cart!`)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[860px] gap-0 overflow-hidden rounded-none border-border bg-charcoal p-0 sm:max-w-[860px] max-h-[90vh]"
      >
        <DialogTitle className="sr-only">{product.name}</DialogTitle>
        <DialogDescription className="sr-only">{product.description}</DialogDescription>
        {/* Scrollable wrapper for mobile, constrained on desktop */}
        <div className="overflow-y-auto overscroll-contain max-h-[90vh] md:overflow-hidden">
          <div className="flex flex-col md:grid md:grid-cols-2">

            {/* LEFT — Image + Description + Specs */}
            <div className="flex flex-col bg-off-black">
              {/* Image — compact ratio */}
              <div className="relative aspect-[5/4] w-full shrink-0 md:aspect-[4/5] md:max-h-[420px]">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {showDiscount && (
                    <Badge className="rounded-none bg-gold text-off-black border-gold text-sm tracking-tight uppercase font-semibold px-3 py-1 shadow-[0_0_20px_rgba(200,169,126,0.3)]">
                      {discount}% OFF
                    </Badge>
                  )}
                  {isLowStock && (
                    <Badge className="rounded-none bg-red-600 text-cream border-red-600 text-[11px] tracking-wide uppercase font-semibold px-2 py-0.5 shadow-lg">
                      {product.stockCount} left
                    </Badge>
                  )}
                </div>
              </div>

              {/* Description + Specs — tight padding */}
              <div className="p-3 md:p-4 space-y-3">
                <p className="text-[13px] leading-relaxed text-cream/70">
                  {product.description}
                </p>
                {/* Mobile-only Specs */}
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 md:hidden">
                  {product.specs.map((spec) => (
                    <span key={spec} className="flex items-center gap-2 text-[11px] text-cream/50">
                      <span className="size-1 shrink-0 rounded-full bg-gold/40" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Purchase panel */}
            <div className="flex flex-col p-4 md:p-5">
              {/* Category + Title */}
              <p className="text-[9px] tracking-[0.3em] text-gold uppercase font-medium">{product.category}</p>
              <h2 className="mt-0.5 font-serif text-lg text-cream leading-tight text-balance md:text-xl">
                {product.name}
              </h2>
              <p className="mt-0.5 font-serif text-[11px] text-cream/40 italic leading-relaxed">"{product.emotionalTagline}"</p>

              {/* Price row */}
              <div className="mt-3 flex items-center gap-4">
                <span className="text-3xl font-semibold text-cream">{formatPrice(product.price)}</span>
                {showDiscount && (
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground/50 line-through decoration-red-500/40">{formatPrice(product.oldPrice)}</span>
                    <span className="text-sm font-semibold text-gold tracking-tight bg-gold/10 px-2 py-0.5 rounded-sm border border-gold/20">
                      SAVE {formatPrice(product.oldPrice - product.price)}
                    </span>
                  </div>
                )}
              </div>

              {/* Countdown urgency bar */}
              <div className="mt-2.5 flex items-center gap-2 border border-gold/15 bg-gold/5 px-2.5 py-1.5">
                  <Clock className="size-3 shrink-0 text-gold" />
                  <span className="text-[10px] text-cream/60">Order within</span>
                  <LiveCountdown hours={urgency.dispatchCutoffHour} />
                  <span className="text-[10px] text-cream/60 hidden sm:inline">for next-day dispatch</span>
                </div>

              {/* Size selector — compact */}
              <div className="mt-3">
                <p className="mb-1.5 text-[9px] tracking-[0.2em] text-cream/40 uppercase font-bold">Select Size (EU)</p>
                <div className="flex flex-wrap gap-1">
                  {product.sizes.map((size) => {
                    const sizeInfo = product.sizeStock.find((ss) => ss.size === size)
                    const outOfStock = sizeInfo && sizeInfo.stock === 0
                    return (
                      <button
                        key={size}
                        onClick={() => !outOfStock && setSelectedSize(size)}
                        disabled={outOfStock}
                        className={`flex h-8 w-11 items-center justify-center border text-[11px] font-medium transition-all ${
                          outOfStock
                            ? "border-border/20 text-cream/10 cursor-not-allowed line-through bg-black/10"
                            : selectedSize === size
                            ? "border-gold bg-gold/10 text-gold font-bold shadow-[0_0_10px_rgba(200,169,126,0.2)]"
                            : "border-border text-cream/50 hover:border-gold/40 hover:bg-gold/5"
                        }`}
                      >
                        {size}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Desktop-only Specs */}
              <div className="mt-4 hidden md:block">
                <p className="mb-2 text-[9px] tracking-[0.2em] text-cream/40 uppercase font-bold">Specifications</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {product.specs.map((spec) => (
                    <span key={spec} className="flex items-center gap-2 text-[11px] text-cream/50">
                      <span className="size-1 shrink-0 rounded-full bg-gold/40" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stock Status */}
              {isLowStock && (
                <div className="mt-2">
                  <span className="text-[11px] font-semibold text-red-400 uppercase tracking-wider">
                    Only {product.stockCount} pairs remaining
                  </span>
                </div>
              )}

              {/* Spacer pushes CTA to bottom on desktop */}
              <div className="flex-1 min-h-[12px]" />

              {/* CTA */}
              <button 
                onClick={handleAddToCart}
                className="mt-3 flex h-10 w-full items-center justify-center bg-gold text-[10px] font-bold tracking-[0.2em] text-off-black uppercase transition-all hover:bg-cream hover:scale-[1.01] active:scale-[0.98]"
              >
                {selectedSize ? `Add Size ${selectedSize} to Cart` : "Select a Size"}
              </button>

              {/* Trust strip */}
               <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                 {[
                   { icon: Truck, label: "Free Delivery" },
                   { icon: ShieldCheck, label: "Secure Pay" },
                   { icon: RotateCcw, label: "14-Day Returns" },
                 ].map(({ icon: Icon, label }) => (
                   <div key={label} className="flex items-center justify-center gap-2 border border-border/30 py-2 px-1">
                     <Icon className="size-4 text-cream/30" />
                     <span className="text-[10px] text-cream/35 leading-tight font-medium uppercase tracking-tighter">{label}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
