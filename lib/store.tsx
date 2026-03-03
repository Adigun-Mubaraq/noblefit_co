"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { toast } from "sonner"

// ─── Types ───────────────────────────────────────────────────────────────────
export type BadgeType = "Best Seller" | "Limited" | "Only 3 Left" | "New Drop"
export type Category = "Footwear"

export interface SizeStock {
  size: number
  stock: number
}

export interface Product {
  id: string
  name: string
  emotionalTagline: string
  category: Category
  description: string
  price: number
  oldPrice: number
  stockCount: number
  sizes: number[]
  sizeStock: SizeStock[]
  badgeType: BadgeType
  images: string[]
  specs: string[]
  featured: boolean
  sortOrder: number
  createdAt?: string
}

export interface HeroSettings {
  backgroundImage: string
  headline: string
  subheadline: string
  primaryCta: string
  primaryCtaUrl: string
  secondaryCta: string
  secondaryCtaUrl: string
  urgencyText: string
  showUrgency: boolean
}

export interface BrandHighlight {
  icon: string
  label: string
  description: string
}

export interface BrandStorySettings {
  headline: string
  paragraph: string
  lifestyleImage: string
  highlights: BrandHighlight[]
}

export interface FeaturedDropSettings {
  headline: string
  subtext: string
  featuredProductIds: string[]
  countdownEndDate: string
  countdownEnabled: boolean
}

export interface ShopSettings {
  categories: string[]
  sizeOptions: number[]
  defaultSort: string
  itemsPerPage: number
  filtersEnabled: boolean
}

export interface UrgencySettings {
  stockWarningThreshold: number
  showStockProgressBar: boolean
  globalUrgencyMessage: string
  promoBadgeText: string
  promoBadgeColor: string
  dispatchCutoffHour: number
}

export interface Testimonial {
  id: string
  name: string
  avatar: string
  rating: number
  text: string
}

export interface SocialProofSettings {
  visible: boolean
  headline: string
  subtitle: string
  counters: { label: string; value: string }[]
  testimonials: Testimonial[]
}

export interface PromoSettings {
  headline: string
  subtext: string
  ctaText: string
  ctaUrl: string
  countdownHours: number
  enabled: boolean
}

export interface TrustItem {
  icon: string
  title: string
  description: string
}

export interface TrustSettings {
  visible: boolean
  items: TrustItem[]
}

export interface FooterSettings {
  tagline: string
  email: string
  phone: string
  instagramHandle: string
  instagramUrl: string
  quickLinks: { label: string; href: string }[]
  privacyUrl: string
  termsUrl: string
}

export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  image: string
  size: number
  quantity: number
}

export interface SiteStore {
  products: Product[]
  hero: HeroSettings
  brandStory: BrandStorySettings
  featuredDrop: FeaturedDropSettings
  shop: ShopSettings
  urgency: UrgencySettings
  socialProof: SocialProofSettings
  promo: PromoSettings
  trust: TrustSettings
  footer: FooterSettings
  cart: CartItem[]
  isLoading: boolean

  // Mutators
  setProducts: (products: Product[]) => void
  updateProduct: (id: string, data: Partial<Product>) => void
  addProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  setHero: (hero: HeroSettings) => void
  setBrandStory: (story: BrandStorySettings) => void
  setFeaturedDrop: (settings: FeaturedDropSettings) => void
  setShop: (settings: ShopSettings) => void
  setUrgency: (settings: UrgencySettings) => void
  setSocialProof: (settings: SocialProofSettings) => void
  setPromo: (settings: PromoSettings) => void
  setTrust: (settings: TrustSettings) => void
  setFooter: (settings: FooterSettings) => void
  saveToCloud: (type: string, data: any) => Promise<void>

  // Cart Mutators
  addToCart: (item: Omit<CartItem, "id">) => void
  removeFromCart: (id: string) => void
  updateCartQuantity: (id: string, quantity: number) => void
  clearCart: () => void
}

// ─── Default Data ────────────────────────────────────────────────────────────

const defaultProducts: Product[] = [
  {
    id: "1",
    name: "The Sovereign",
    emotionalTagline: "Built for Command",
    category: "Footwear",
    price: 89000,
    oldPrice: 125000,
    stockCount: 3,
    sizes: [40, 41, 42, 43, 44, 45],
    sizeStock: [
      { size: 40, stock: 1 },
      { size: 41, stock: 0 },
      { size: 42, stock: 1 },
      { size: 43, stock: 1 },
      { size: 44, stock: 0 },
      { size: 45, stock: 0 },
    ],
    badgeType: "Best Seller",
    description: "Engineered for the man who enters a room and owns it. The Sovereign blends Italian leather with a hand-finished sole, delivering unmatched comfort and undeniable presence.",
    images: ["/images/shoe-1.jpg"],
    specs: ["Premium Italian leather upper", "Hand-finished rubber sole", "Cushioned memory foam lining", "Reinforced heel counter"],
    featured: true,
    sortOrder: 1,
  },
  {
    id: "2",
    name: "The Patriarch",
    emotionalTagline: "Walk With Purpose",
    category: "Footwear",
    price: 78000,
    oldPrice: 110000,
    stockCount: 5,
    sizes: [40, 41, 42, 43, 44],
    sizeStock: [
      { size: 40, stock: 1 },
      { size: 41, stock: 1 },
      { size: 42, stock: 1 },
      { size: 43, stock: 1 },
      { size: 44, stock: 1 },
    ],
    badgeType: "New Drop",
    description: "For the modern gentleman who commands respect without saying a word. Rich suede that ages beautifully, becoming more distinguished with every wear.",
    images: ["/images/shoe-2.jpg"],
    specs: ["Premium suede upper", "Blake-stitched construction", "Leather-lined interior", "Anti-slip natural rubber sole"],
    featured: true,
    sortOrder: 2,
  },
  {
    id: "3",
    name: "The Vanguard",
    emotionalTagline: "Define The Standard",
    category: "Footwear",
    price: 95000,
    oldPrice: 140000,
    stockCount: 2,
    sizes: [41, 42, 43, 44, 45],
    sizeStock: [
      { size: 41, stock: 1 },
      { size: 42, stock: 0 },
      { size: 43, stock: 1 },
      { size: 44, stock: 0 },
      { size: 45, stock: 0 },
    ],
    badgeType: "Only 3 Left",
    description: "Clean lines. Quiet confidence. Minimalist design meets maximum impact, crafted for men who set trends, not follow them.",
    images: ["/images/shoe-3.jpg"],
    specs: ["Full-grain white leather", "Vibram outsole", "Ortholite comfort insole", "Triple-stitched for durability"],
    featured: true,
    sortOrder: 3,
  },
  {
    id: "4",
    name: "The Monarch",
    emotionalTagline: "Rise Above The Noise",
    category: "Footwear",
    price: 115000,
    oldPrice: 165000,
    stockCount: 4,
    sizes: [40, 41, 42, 43, 44, 45, 46],
    sizeStock: [
      { size: 40, stock: 1 },
      { size: 41, stock: 1 },
      { size: 42, stock: 0 },
      { size: 43, stock: 1 },
      { size: 44, stock: 0 },
      { size: 45, stock: 1 },
      { size: 46, stock: 0 },
    ],
    badgeType: "Limited",
    description: "Limited to 50 pairs worldwide. The Monarch is not just a shoe — it's a statement of arrival.",
    images: ["/images/shoe-4.jpg"],
    specs: ["Nappa leather upper", "Custom-molded EVA midsole", "Metallic hardware accents", "Hand-numbered limited edition"],
    featured: true,
    sortOrder: 4,
  },
  {
    id: "5",
    name: "The Chancellor",
    emotionalTagline: "Step Into Authority",
    category: "Footwear",
    price: 105000,
    oldPrice: 150000,
    stockCount: 6,
    sizes: [40, 41, 42, 43, 44, 45],
    sizeStock: [
      { size: 40, stock: 1 },
      { size: 41, stock: 1 },
      { size: 42, stock: 1 },
      { size: 43, stock: 1 },
      { size: 44, stock: 1 },
      { size: 45, stock: 1 },
    ],
    badgeType: "Best Seller",
    description: "Where tradition meets modern power. Cognac leather, hand-burnished to perfection, designed for board rooms and corner offices.",
    images: ["/images/shoe-5.jpg"],
    specs: ["Hand-burnished calfskin leather", "Goodyear welted construction", "Full leather sole with rubber heel", "Cedar shoe tree included"],
    featured: false,
    sortOrder: 5,
  },
  {
    id: "6",
    name: "The Sentinel",
    emotionalTagline: "Silence Is Power",
    category: "Footwear",
    price: 98000,
    oldPrice: 135000,
    stockCount: 3,
    sizes: [41, 42, 43, 44, 45],
    sizeStock: [
      { size: 41, stock: 1 },
      { size: 42, stock: 1 },
      { size: 43, stock: 0 },
      { size: 44, stock: 1 },
      { size: 45, stock: 0 },
    ],
    badgeType: "Limited",
    description: "The Sentinel moves in silence but makes an impact. Sleek Chelsea construction in matte black leather.",
    images: ["/images/shoe-6.jpg"],
    specs: ["Matte black calfskin leather", "Elastic gore side panels", "Stacked leather heel", "Pull-tab for easy entry"],
    featured: false,
    sortOrder: 6,
  },
  {
    id: "7",
    name: "The Nomad",
    emotionalTagline: "Journey In Style",
    category: "Footwear",
    price: 72000,
    oldPrice: 95000,
    stockCount: 8,
    sizes: [40, 41, 42, 43, 44, 45],
    sizeStock: [
      { size: 40, stock: 2 },
      { size: 41, stock: 1 },
      { size: 42, stock: 2 },
      { size: 43, stock: 1 },
      { size: 44, stock: 1 },
      { size: 45, stock: 1 },
    ],
    badgeType: "New Drop",
    description: "Born from wanderlust, built for the urban explorer. Premium tan suede pairs effortlessly with anything.",
    images: ["/images/shoe-7.jpg"],
    specs: ["Premium tan suede upper", "Natural crepe rubber sole", "Unlined for breathability", "Two-eyelet lace closure"],
    featured: false,
    sortOrder: 7,
  },
  {
    id: "8",
    name: "The Apex",
    emotionalTagline: "Reach The Peak",
    category: "Footwear",
    price: 82000,
    oldPrice: 115000,
    stockCount: 5,
    sizes: [40, 41, 42, 43, 44, 45, 46],
    sizeStock: [
      { size: 40, stock: 1 },
      { size: 41, stock: 1 },
      { size: 42, stock: 1 },
      { size: 43, stock: 1 },
      { size: 44, stock: 0 },
      { size: 45, stock: 1 },
      { size: 46, stock: 0 },
    ],
    badgeType: "New Drop",
    description: "Performance meets luxury. Breathable knit upper with a precision-engineered sole, delivering all-day comfort wrapped in undeniable style.",
    images: ["/images/shoe-8.jpg"],
    specs: ["Engineered knit upper", "Responsive cushion midsole", "Breathable mesh lining", "Lightweight EVA outsole"],
    featured: false,
    sortOrder: 8,
  },
]

const defaultHero: HeroSettings = {
  backgroundImage: "/images/hero.jpg",
  headline: "Own The Room\nBefore You Speak.",
  subheadline: "Premium men's footwear crafted for presence. Limited drops. Nationwide delivery.",
  primaryCta: "Shop The Drop",
  primaryCtaUrl: "#collection",
  secondaryCta: "Explore Collection",
  secondaryCtaUrl: "#shop",
  urgencyText: "Limited pairs available — selling fast.",
  showUrgency: true,
}

const defaultBrandStory: BrandStorySettings = {
  headline: "From Lagos Streets To Luxury Presence.",
  paragraph: "Born in the heart of Lagos, our brand is a tribute to the relentless spirit of Nigerian men who lead with confidence. Every pair is a fusion of world-class craftsmanship and African boldness — designed not just to be worn, but to be felt. We source the finest materials, partner with master artisans, and produce in limited quantities because true luxury is never mass-produced.",
  lifestyleImage: "/images/lifestyle.jpg",
  highlights: [
    { icon: "Gem", label: "Premium Materials", description: "Sourced from the finest tanneries" },
    { icon: "Flame", label: "Limited Edition Drops", description: "Exclusive small-batch releases" },
    { icon: "Truck", label: "Nationwide Delivery", description: "Fast delivery to all 36 states" },
  ],
}

const defaultFeaturedDrop: FeaturedDropSettings = {
  headline: "This Week's Drop — Almost Gone",
  subtext: "Featured",
  featuredProductIds: ["1", "2", "3", "4"],
  countdownEndDate: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
  countdownEnabled: true,
}

const defaultShop: ShopSettings = {
  categories: ["Footwear"],
  sizeOptions: [40, 41, 42, 43, 44, 45, 46],
  defaultSort: "best-selling",
  itemsPerPage: 12,
  filtersEnabled: true,
}

const defaultUrgency: UrgencySettings = {
  stockWarningThreshold: 5,
  showStockProgressBar: true,
  globalUrgencyMessage: "Weekend Private Sale Ends In:",
  promoBadgeText: "SALE",
  promoBadgeColor: "#c8a97e",
  dispatchCutoffHour: 16,
}

const defaultSocialProof: SocialProofSettings = {
  visible: true,
  headline: "Worn By Men Who Move Differently.",
  subtitle: "Over 2,000+ Pairs Delivered Across Nigeria",
  counters: [
    { label: "Pairs Delivered", value: "2,000+" },
    { label: "Happy Customers", value: "1,800+" },
    { label: "5-Star Reviews", value: "500+" },
  ],
  testimonials: [
    {
      id: "t1",
      name: "Adebayo O.",
      avatar: "/images/avatar-1.jpg",
      rating: 5,
      text: "The Sovereign is the best shoe I've ever owned. I walked into a meeting and three people asked about them before I even sat down. Worth every naira.",
    },
    {
      id: "t2",
      name: "Chinedu E.",
      avatar: "/images/avatar-2.jpg",
      rating: 5,
      text: "Quality you can feel the moment you put them on. I've tried other luxury brands — nothing compares to the craftsmanship and attention to detail here.",
    },
    {
      id: "t3",
      name: "Tunde A.",
      avatar: "/images/avatar-3.jpg",
      rating: 5,
      text: "Ordered on Thursday, received on Friday. The packaging alone made me feel like I was unboxing something truly special. The shoes exceeded even that expectation.",
    },
  ],
}

const defaultPromo: PromoSettings = {
  headline: "Weekend Private Sale Ends In",
  subtext: "Exclusive Offer",
  ctaText: "Claim Your Pair Now",
  ctaUrl: "#shop",
  countdownHours: 47,
  enabled: true,
}

const defaultTrust: TrustSettings = {
  visible: true,
  items: [
    { icon: "ShieldCheck", title: "Secure Checkout", description: "Your payment information is encrypted and secure." },
    { icon: "RotateCcw", title: "Easy Returns", description: "14-day hassle-free return policy on all orders." },
    { icon: "Truck", title: "Nationwide Delivery", description: "Fast, reliable delivery to every state in Nigeria." },
  ],
}

const defaultFooter: FooterSettings = {
  tagline: "Premium men's footwear crafted for presence. Based in Lagos, delivered nationwide.",
  email: "hello@lagosshoes.com",
  phone: "+234 800 123 4567",
  instagramHandle: "@lagosshoes",
  instagramUrl: "#",
  quickLinks: [
    { label: "Shop", href: "#shop" },
    { label: "Collection", href: "#collection" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  privacyUrl: "#",
  termsUrl: "#",
}

// ─── Context ─────────────────────────────────────────────────────────────────
const StoreContext = createContext<SiteStore | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(defaultProducts)
  const [hero, setHero] = useState<HeroSettings>(defaultHero)
  const [brandStory, setBrandStory] = useState<BrandStorySettings>(defaultBrandStory)
  const [featuredDrop, setFeaturedDrop] = useState<FeaturedDropSettings>(defaultFeaturedDrop)
  const [shop, setShop] = useState<ShopSettings>(defaultShop)
  const [urgency, setUrgency] = useState<UrgencySettings>(defaultUrgency)
  const [socialProof, setSocialProof] = useState<SocialProofSettings>(defaultSocialProof)
  const [promo, setPromo] = useState<PromoSettings>(defaultPromo)
  const [trust, setTrust] = useState<TrustSettings>(defaultTrust)
  const [footer, setFooter] = useState<FooterSettings>(defaultFooter)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // 1. GLOBAL HYDRATION: Fetch from Cloud on load
  useEffect(() => {
    async function hydrate() {
      try {
        const res = await fetch('/api/store')
        const data = await res.json()

        const mappedProducts = data.products.map((p: any) => ({
          id: p.id,
          name: p.name,
          emotionalTagline: p.emotional_tagline,
          category: p.category,
          description: p.description,
          price: p.price,
          oldPrice: p.old_price,
          stockCount: p.stock_count,
          badgeType: p.badge_type,
          images: p.images,
          specs: p.specs,
          sizes: p.sizes,
          sizeStock: p.size_stock,
          featured: p.featured,
          sortOrder: p.sort_order,
          createdAt: p.created_at,
        }));

        if (mappedProducts) setProducts(mappedProducts)
        if (data.hero) setHero(data.hero)
        if (data.brandStory) setBrandStory(data.brandStory)
        if (data.featuredDrop) setFeaturedDrop(data.featuredDrop)
        if (data.shop) setShop(data.shop)
        if (data.urgency) setUrgency(data.urgency)
        if (data.socialProof) setSocialProof(data.socialProof)
        if (data.promo) setPromo(data.promo)
        if (data.trust) setTrust(data.trust)
        if (data.footer) setFooter(data.footer)
      } catch (e) {
        console.error("Failed to load global data from Cloud", e)
      } finally {
        setIsLoading(false)
      }
    }
    hydrate()

    // Load cart from local storage
    const savedCart = localStorage.getItem("lagos_cart")
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart))
      } catch (e) {
        console.error("Failed to load cart from local storage", e)
      }
    }
  }, [])

  // Persist cart to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem("lagos_cart", JSON.stringify(cart))
  }, [cart])

  // 2. GLOBAL SAVE: Send to API
  async function saveToCloud(type: string, data: any) {
    try {
      const res = await fetch('/api/store', {
        method: 'POST',
        body: JSON.stringify({ type, data }),
      })
      if (res.ok) {
        const readableType = type.charAt(0).toUpperCase() + type.slice(1).replace(/([A-Z])/g, ' $1')
        toast.success(`${readableType} updated successfully.`)
      } else {
        const err = await res.json()
        toast.error(`Update failed: ${err.error || 'Please try again later.'}`)
      }
    } catch (e) {
      console.error("Failed to save to Cloud", e)
      toast.error("Network error: Could not reach the server.")
    }
  }

  function updateProduct(id: string, data: Partial<Product>) {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)))
  }

  function addProduct(product: Product) {
    setProducts((prev) => [...prev, product])
  }

  function deleteProduct(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  function addToCart(item: Omit<CartItem, "id">) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === item.productId && i.size === item.size)
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId && i.size === item.size
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        )
      }
      return [...prev, { ...item, id: Math.random().toString(36).substr(2, 9) }]
    })
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }

  function updateCartQuantity(id: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)))
  }

  function clearCart() {
    setCart([])
  }

  return (
    <StoreContext.Provider
      value={{
        products, hero, brandStory, featuredDrop, shop, urgency, socialProof, promo, trust, footer, cart,
        isLoading,
        setProducts, updateProduct, addProduct, deleteProduct,
        setHero, setBrandStory, setFeaturedDrop, setShop, setUrgency, setSocialProof, setPromo, setTrust, setFooter,
        saveToCloud,
        addToCart, removeFromCart, updateCartQuantity, clearCart
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore(): SiteStore {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error("useStore must be used within StoreProvider")
  return ctx
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}
