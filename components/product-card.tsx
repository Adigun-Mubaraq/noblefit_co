"use client"

import Image from "next/image"
import { type Product, formatPrice, useStore } from "@/lib/store"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  product: Product
  onViewDetails: (product: Product) => void
}

function getBadgeClasses(badgeType: string) {
  switch (badgeType) {
    case "Best Seller":
      return "bg-gold text-off-black border-gold"
    case "Limited":
      return "bg-warm-brown text-cream border-warm-brown"
    case "Only 3 Left":
      return "bg-red-900 text-cream border-red-900"
    case "New Drop":
      return "bg-charcoal text-gold border-gold/30"
    default:
      return "bg-secondary text-secondary-foreground"
  }
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { urgency } = useStore()

  return (
    <div className="group cursor-pointer" onClick={() => onViewDetails(product)}>
      <div className="relative aspect-square overflow-hidden bg-charcoal">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-3 left-3">
          <Badge className={`rounded-none text-[10px] tracking-wider uppercase ${getBadgeClasses(product.badgeType)}`}>
            {product.badgeType}
          </Badge>
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-off-black/0 transition-all duration-300 group-hover:bg-off-black/40">
          <span className="translate-y-4 text-sm tracking-widest text-cream uppercase opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View Details
          </span>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[11px] tracking-wider text-gold/70 uppercase">
          {product.emotionalTagline}
        </p>
        <h3 className="mt-1 font-serif text-lg text-cream">{product.name}</h3>
        <div className="mt-2 flex items-center gap-3">
          <span className="text-sm font-medium text-cream">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice > product.price && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>
        {product.stockCount <= urgency.stockWarningThreshold && (
          <p className="mt-1 text-xs text-red-400">
            Only {product.stockCount} pairs left
          </p>
        )}
        {urgency.showStockProgressBar && product.stockCount <= urgency.stockWarningThreshold && (
          <div className="mt-2 h-1 w-full bg-secondary">
            <div
              className="h-full bg-red-500 transition-all"
              style={{ width: `${Math.max(5, (product.stockCount / urgency.stockWarningThreshold) * 100)}%` }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
