import { Instagram } from "lucide-react"

const quickLinks = [
  { label: "Shop", href: "#shop" },
  { label: "Collection", href: "#collection" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-off-black py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Logo + tagline */}
          <div>
            <h2 className="font-serif text-2xl tracking-wider text-cream">
              LAGOS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/40">
              Premium men&apos;s footwear crafted for presence. Based in Lagos,
              delivered nationwide.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-xs font-medium tracking-[0.3em] text-cream/60 uppercase">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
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
              <span>hello@lagosshoes.com</span>
              <span>+234 800 123 4567</span>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-cream/40 transition-colors hover:text-cream"
                aria-label="Instagram"
              >
                <Instagram className="size-4" />
                @lagosshoes
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-xs text-cream/30">
            &copy; {new Date().getFullYear()} LAGOS. All rights reserved. Premium footwear crafted with pride.
          </p>
        </div>
      </div>
    </footer>
  )
}
