"use client"

import { useState } from "react"
import Image from "next/image"
import { type Product, formatPrice, useStore } from "@/lib/store"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp, Clock, Truck } from "lucide-react"

interface ProductModalProps {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProductModal({ product, open, onOpenChange }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const [showSpecs, setShowSpecs] = useState(false)
  const { addToCart } = useStore()

  if (!product) return null

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first.")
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
    onOpenChange(false)
  }

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl rounded-none border-border bg-charcoal p-0 overflow-y-auto max-h-[90vh]">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square bg-off-black">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
            <div className="absolute top-4 left-4">
              <Badge className="rounded-none bg-gold text-off-black border-gold text-[10px] tracking-wider uppercase">
                {discount}% OFF
              </Badge>
            </div>
          </div>

          <div className="flex flex-col p-6 md:p-8">
            <DialogHeader className="text-left">
              <p className="text-[11px] tracking-[0.3em] text-gold uppercase">{product.category}</p>
              <DialogTitle className="font-serif text-2xl text-cream md:text-3xl">{product.name}</DialogTitle>
              <DialogDescription className="font-serif text-lg text-cream/60 italic">{product.emotionalTagline}</DialogDescription>
            </DialogHeader>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-2xl font-medium text-cream">{formatPrice(product.price)}</span>
              <span className="text-base text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
            </div>

            {product.stockCount <= 5 && (
              <p className="mt-2 text-sm text-red-400">Only {product.stockCount} pairs left in your size.</p>
            )}

            <div className="mt-6">
              <p className="mb-3 text-xs tracking-wider text-cream/60 uppercase">Select Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const sizeInfo = product.sizeStock.find((ss) => ss.size === size)
                  const outOfStock = sizeInfo && sizeInfo.stock === 0
                  return (
                    <button
                      key={size}
                      onClick={() => !outOfStock && setSelectedSize(size)}
                      disabled={outOfStock}
                      className={`flex h-10 w-14 items-center justify-center border text-sm transition-all ${
                        outOfStock
                          ? "border-border/50 text-cream/20 cursor-not-allowed line-through"
                          : selectedSize === size
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-border text-cream/70 hover:border-cream/50"
                      }`}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
            </div>

            <button 
              onClick={handleAddToCart}
              className="mt-6 flex h-12 w-full items-center justify-center bg-gold text-sm font-medium tracking-widest text-off-black uppercase transition-all hover:bg-cream"
            >
              Add to Cart
            </button>

            <div className="mt-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-cream/50">
                <Clock className="size-3.5" />
                <span>Order within 2h 14m for next-day dispatch.</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-cream/50">
                <Truck className="size-3.5" />
                <span>Free delivery on orders above NGN 100,000</span>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-cream/60">{product.description}</p>

            <div className="mt-4 border-t border-border pt-4">
              <button onClick={() => setShowSpecs(!showSpecs)} className="flex w-full items-center justify-between text-sm tracking-wider text-cream/70 uppercase">
                Specifications
                {showSpecs ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
              </button>
              {showSpecs && (
                <ul className="mt-3 flex flex-col gap-2">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-sm text-cream/50">
                      <span className="size-1 rounded-full bg-gold" />
                      {spec}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
