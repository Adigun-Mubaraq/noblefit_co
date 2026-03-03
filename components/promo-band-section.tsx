"use client"

import { useCountdown } from "@/hooks/use-countdown"
import { useStore } from "@/lib/store"

export function PromoBandSection() {
  const { promo } = useStore()
  const countdown = useCountdown(promo.countdownHours)

  if (!promo.enabled) return null

  return (
    <section className="bg-warm-brown py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs tracking-[0.3em] text-cream/50 uppercase">
          {promo.subtext}
        </p>
        <h2 className="mt-4 font-serif text-3xl text-cream md:text-4xl lg:text-5xl text-balance">
          {promo.headline}
        </h2>

        {/* Countdown */}
        <div className="mt-8 flex items-center justify-center gap-4">
          {[
            { value: countdown.hours, label: "Hours" },
            { value: countdown.minutes, label: "Minutes" },
            { value: countdown.seconds, label: "Seconds" },
          ].map((unit, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="flex h-16 w-16 items-center justify-center bg-off-black/30 font-mono text-2xl text-cream md:h-20 md:w-20 md:text-3xl">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="mt-2 text-[10px] tracking-wider text-cream/50 uppercase">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <a
          href={promo.ctaUrl}
          className="mt-10 inline-flex h-12 items-center bg-cream px-10 text-sm font-medium tracking-widest text-off-black uppercase transition-all hover:bg-gold"
        >
          {promo.ctaText}
        </a>
      </div>
    </section>
  )
}
