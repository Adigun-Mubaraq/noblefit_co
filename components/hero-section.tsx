"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"
import { useStore } from "@/lib/store"

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { hero } = useStore()

  useEffect(() => {
    const el = ref.current
    if (el) el.classList.add("animate-fade-in-up")
  }, [])

  const headlineLines = hero.headline.split("\n")

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <Image
        src={hero.backgroundImage}
        alt="Luxury men's footwear editorial"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-b from-off-black/70 via-off-black/50 to-off-black/90" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p className="mb-6 text-sm tracking-[0.3em] text-gold uppercase">
          Premium Footwear
        </p>
        <h1 className="font-serif text-5xl leading-tight text-cream md:text-7xl lg:text-8xl text-balance">
          {headlineLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < headlineLines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/70 md:text-lg">
          {hero.subheadline}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={hero.primaryCtaUrl}
            className="inline-flex h-12 items-center rounded-none bg-gold px-8 text-sm font-medium tracking-widest text-off-black uppercase transition-all hover:bg-cream"
          >
            {hero.primaryCta}
          </a>
          <a
            href={hero.secondaryCtaUrl}
            className="inline-flex h-12 items-center rounded-none border border-cream/30 px-8 text-sm font-medium tracking-widest text-cream uppercase transition-all hover:border-cream hover:bg-cream/10"
          >
            {hero.secondaryCta}
          </a>
        </div>

        {hero.showUrgency && (
          <p className="mt-6 text-xs tracking-wider text-gold/70">
            {hero.urgencyText}
          </p>
        )}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-cream/40 transition-colors hover:text-cream"
          aria-label="Scroll down"
        >
          <ArrowDown className="size-5 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
