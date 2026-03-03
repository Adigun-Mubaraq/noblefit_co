"use client"

import { useStore } from "@/lib/store"
import { useCountdown } from "@/hooks/use-countdown"

function MarqueeTimer({ hours }: { hours: number }) {
  const time = useCountdown(hours)
  return (
    <span className="font-mono text-gold tabular-nums">
      {String(time.hours).padStart(2, "0")}:{String(time.minutes).padStart(2, "0")}:{String(time.seconds).padStart(2, "0")}
    </span>
  )
}

export function MarqueeBand() {
  const { urgency } = useStore()
  
  const content = (
    <span className="text-sm tracking-[0.3em] text-gold/40 uppercase">
      {urgency.globalUrgencyMessage} <MarqueeTimer hours={urgency.dispatchCutoffHour} />
      <span className="mx-8 font-light text-gold/20">//</span>
      PREMIUM FOOTWEAR
      <span className="mx-8 font-light text-gold/20">//</span>
      CRAFTED IN LAGOS
      <span className="mx-8 font-light text-gold/20">//</span>
      &nbsp;
    </span>
  )

  return (
    <div className="overflow-hidden border-y border-gold/20 bg-off-black py-4">
      <div className="animate-marquee flex whitespace-nowrap">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center">
            {content}
          </div>
        ))}
      </div>
    </div>
  )
}
