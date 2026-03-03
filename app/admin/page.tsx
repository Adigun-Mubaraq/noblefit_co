"use client"

import { useState } from "react"
import Link from "next/link"
import { ProductPanel } from "@/components/admin/product-panel"
import { HeroPanel } from "@/components/admin/hero-panel"
import { BrandStoryPanel } from "@/components/admin/brand-story-panel"
import { FeaturedDropPanel } from "@/components/admin/featured-drop-panel"
import { ShopSettingsPanel } from "@/components/admin/shop-settings-panel"
import { UrgencyPanel } from "@/components/admin/urgency-panel"
import { SocialProofPanel } from "@/components/admin/social-proof-panel"
import { PromoPanel } from "@/components/admin/promo-panel"
import { TrustPanel } from "@/components/admin/trust-panel"
import { FooterPanel } from "@/components/admin/footer-panel"
import {
  Package,
  Image as ImageIcon,
  BookOpen,
  Flame,
  LayoutGrid,
  AlertTriangle,
  MessageSquare,
  Tag,
  ShieldCheck,
  FileText,
  ExternalLink,
  Menu,
  X,
} from "lucide-react"

const sections = [
  { id: "products", label: "Products", icon: Package },
  { id: "hero", label: "Hero Section", icon: ImageIcon },
  { id: "brand-story", label: "Brand Story", icon: BookOpen },
  { id: "featured-drop", label: "Featured Drop", icon: Flame },
  { id: "shop-settings", label: "Shop Settings", icon: LayoutGrid },
  { id: "urgency", label: "Urgency & Scarcity", icon: AlertTriangle },
  { id: "social-proof", label: "Social Proof", icon: MessageSquare },
  { id: "promo", label: "Promotions", icon: Tag },
  { id: "trust", label: "Trust & Guarantee", icon: ShieldCheck },
  { id: "footer", label: "Footer & Content", icon: FileText },
]

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("products")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  function renderPanel() {
    switch (activeSection) {
      case "products":
        return <ProductPanel />
      case "hero":
        return <HeroPanel />
      case "brand-story":
        return <BrandStoryPanel />
      case "featured-drop":
        return <FeaturedDropPanel />
      case "shop-settings":
        return <ShopSettingsPanel />
      case "urgency":
        return <UrgencyPanel />
      case "social-proof":
        return <SocialProofPanel />
      case "promo":
        return <PromoPanel />
      case "trust":
        return <TrustPanel />
      case "footer":
        return <FooterPanel />
      default:
        return <ProductPanel />
    }
  }

  return (
    <div className="flex min-h-screen bg-off-black">
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 flex size-10 items-center justify-center border border-border bg-charcoal text-cream lg:hidden"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-charcoal transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <h1 className="font-serif text-xl tracking-wider text-cream">LAGOS</h1>
            <p className="text-[10px] tracking-[0.2em] text-gold uppercase">Admin Panel</p>
          </div>
          <Link
            href="/"
            className="flex size-8 items-center justify-center text-cream/40 transition-colors hover:text-cream"
            title="View Store"
          >
            <ExternalLink className="size-4" />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          {sections.map((section) => {
            const isActive = activeSection === section.id
            return (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id)
                  setSidebarOpen(false)
                }}
                className={`flex w-full items-center gap-3 px-6 py-3 text-left text-sm transition-all ${
                  isActive
                    ? "border-r-2 border-gold bg-gold/5 text-gold"
                    : "text-cream/50 hover:bg-secondary/50 hover:text-cream/80"
                }`}
              >
                <section.icon className="size-4 shrink-0" />
                {section.label}
              </button>
            )
          })}
        </nav>

        <div className="border-t border-border px-6 py-4">
          <p className="text-[10px] text-cream/30 uppercase tracking-wider">
            Changes reflect on storefront in real time
          </p>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-off-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-6 py-8 lg:px-12 lg:py-12">
          {renderPanel()}
        </div>
      </main>
    </div>
  )
}
