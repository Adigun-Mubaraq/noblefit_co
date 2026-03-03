"use client"

import { useStore } from "@/lib/store"

export function MarqueeBand() {
  const { urgency } = useStore()
  const text = `${urgency.globalUrgencyMessage} \u00A0\u00A0//\u00A0\u00A0 PREMIUM FOOTWEAR \u00A0\u00A0//\u00A0\u00A0 CRAFTED IN LAGOS \u00A0\u00A0//\u00A0\u00A0 `

  return (
    <div className="overflow-hidden border-y border-gold/20 bg-off-black py-4">
      <div className="animate-marquee flex whitespace-nowrap">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="text-sm tracking-[0.3em] text-gold/40 uppercase"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
