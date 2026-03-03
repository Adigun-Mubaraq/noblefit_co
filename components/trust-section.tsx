"use client"

import { useStore } from "@/lib/store"
import { ShieldCheck, RotateCcw, Truck, type LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = { ShieldCheck, RotateCcw, Truck }

export function TrustSection() {
  const { trust } = useStore()

  if (!trust.visible) return null

  return (
    <section className="bg-charcoal py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {trust.items.map((item) => {
            const Icon = iconMap[item.icon] || ShieldCheck
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center"
              >
                <div className="flex size-14 items-center justify-center border border-gold/20 bg-gold/5">
                  <Icon className="size-6 text-gold" />
                </div>
                <h3 className="mt-4 text-sm font-medium tracking-wider text-cream uppercase">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/50">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
