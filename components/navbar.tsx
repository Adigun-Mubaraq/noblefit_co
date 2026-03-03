"use client"

import { useState } from "react"
import { Menu, X, ShoppingBag } from "lucide-react"

const navLinks = [
  { label: "Collection", href: "#collection" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-off-black/80 backdrop-blur-md border-b border-border/50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="font-serif text-2xl tracking-wider text-cream">
          LAGOS
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm tracking-widest text-muted-foreground uppercase transition-colors hover:text-cream"
            >
              {link.label}
            </a>
          ))}
          <button
            className="relative text-cream transition-colors hover:text-gold"
            aria-label="Shopping bag"
          >
            <ShoppingBag className="size-5" />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="text-cream md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-border/50 bg-off-black px-6 pb-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm tracking-widest text-muted-foreground uppercase transition-colors hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
