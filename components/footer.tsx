"use client"

import { Instagram } from "lucide-react"
import { useStore } from "@/lib/store"

export function Footer() {
  const { footer } = useStore()

  return (
    <footer className="border-t border-border bg-off-black py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Logo + tagline */}
          <div>
            <h2 className="font-serif text-2xl tracking-wider text-cream">
              NOBLEFIT_CO
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/40">
              {footer.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-xs font-medium tracking-[0.3em] text-cream/60 uppercase">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              {footer.quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-cream/40 transition-colors hover:text-cream"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-medium tracking-[0.3em] text-cream/60 uppercase">
              Contact
            </h3>
            <div className="flex flex-col gap-3 text-sm text-cream/40">
              <span>{footer.email}</span>
              <span>{footer.phone}</span>
              <a
                href={footer.instagramUrl}
                className="inline-flex items-center gap-2 text-cream/40 transition-colors hover:text-cream"
                aria-label="Instagram"
              >
                <Instagram className="size-4" />
                {footer.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-xs text-cream/30">
            &copy; {new Date().getFullYear()} NOBLEFIT_CO. All rights reserved. Premium footwear crafted with pride.
          </p>
        </div>
      </div>
    </footer>
  )
}
