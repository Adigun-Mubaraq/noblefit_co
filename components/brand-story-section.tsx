"use client"

import Image from "next/image"
import { Gem, Flame, Truck, type LucideIcon } from "lucide-react"
import { useStore } from "@/lib/store"

const iconMap: Record<string, LucideIcon> = { Gem, Flame, Truck }

export function BrandStorySection() {
  const { brandStory } = useStore()

  return (
    <section id="about" className="bg-charcoal py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[3/4] overflow-hidden lg:aspect-auto">
          <Image
            src={brandStory.lifestyleImage}
            alt="Lagos brand lifestyle editorial"
            fill
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-4 text-sm tracking-[0.3em] text-gold uppercase">
            Our Story
          </p>
          <h2 className="font-serif text-3xl leading-tight text-cream md:text-4xl lg:text-5xl text-balance">
            {brandStory.headline}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cream/60">
            {brandStory.paragraph}
          </p>

          <div className="mt-10 flex flex-wrap gap-8">
            {brandStory.highlights.map((item) => {
              const Icon = iconMap[item.icon] || Gem
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-none border border-gold/30 bg-gold/5">
                    <Icon className="size-5 text-gold" />
                  </div>
                  <span className="text-sm tracking-wider text-cream/80">
                    {item.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
