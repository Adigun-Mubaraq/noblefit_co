"use client"

import Image from "next/image"
import { Star } from "lucide-react"
import { useStore } from "@/lib/store"

export function SocialProofSection() {
  const { socialProof } = useStore()

  if (!socialProof.visible) return null

  return (
    <section id="testimonials" className="bg-off-black py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm tracking-[0.3em] text-gold uppercase">
            Social Proof
          </p>
          <h2 className="mt-2 font-serif text-3xl text-cream md:text-4xl lg:text-5xl text-balance">
            {socialProof.headline}
          </h2>
          <p className="mx-auto mt-4 text-base text-cream/50">
            {socialProof.subtitle}
          </p>
        </div>

        {socialProof.counters.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
            {socialProof.counters.map((counter, i) => (
              <div key={i} className="text-center">
                <p className="font-serif text-3xl text-gold">{counter.value}</p>
                <p className="mt-1 text-xs tracking-wider text-cream/40 uppercase">{counter.label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {socialProof.testimonials.map((item) => (
            <div key={item.id} className="border border-border bg-charcoal p-8">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-sm leading-relaxed text-cream/70">
                &ldquo;{item.text}&rdquo;
              </p>

              <div className="mt-6 flex items-center gap-3">
                <Image src={item.avatar} alt={item.name} width={40} height={40} className="rounded-full object-cover" />
                <span className="text-sm font-medium text-cream/80">{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
