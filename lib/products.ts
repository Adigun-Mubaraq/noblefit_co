export type BadgeType = "Best Seller" | "Limited" | "Only 3 Left" | "New Drop"

export interface Product {
  id: string
  name: string
  emotionalTagline: string
  category: "Sneakers" | "Dress" | "Limited Drop"
  price: number
  oldPrice: number
  stockCount: number
  sizes: number[]
  badgeType: BadgeType
  description: string
  images: string[]
  specs: string[]
}

export const products: Product[] = [
  {
    id: "1",
    name: "The Sovereign",
    emotionalTagline: "Built for Command",
    category: "Sneakers",
    price: 89000,
    oldPrice: 125000,
    stockCount: 3,
    sizes: [40, 41, 42, 43, 44, 45],
    badgeType: "Best Seller",
    description:
      "Engineered for the man who enters a room and owns it. The Sovereign blends Italian leather with a hand-finished sole, delivering unmatched comfort and undeniable presence. Every step speaks authority.",
    images: ["/images/shoe-1.jpg"],
    specs: [
      "Premium Italian leather upper",
      "Hand-finished rubber sole",
      "Cushioned memory foam lining",
      "Reinforced heel counter",
    ],
  },
  {
    id: "2",
    name: "The Patriarch",
    emotionalTagline: "Walk With Purpose",
    category: "Dress",
    price: 78000,
    oldPrice: 110000,
    stockCount: 5,
    sizes: [40, 41, 42, 43, 44],
    badgeType: "New Drop",
    description:
      "For the modern gentleman who commands respect without saying a word. The Patriarch features rich suede that ages beautifully, becoming more distinguished with every wear — just like you.",
    images: ["/images/shoe-2.jpg"],
    specs: [
      "Premium suede upper",
      "Blake-stitched construction",
      "Leather-lined interior",
      "Anti-slip natural rubber sole",
    ],
  },
  {
    id: "3",
    name: "The Vanguard",
    emotionalTagline: "Define The Standard",
    category: "Sneakers",
    price: 95000,
    oldPrice: 140000,
    stockCount: 2,
    sizes: [41, 42, 43, 44, 45],
    badgeType: "Only 3 Left",
    description:
      "Clean lines. Quiet confidence. The Vanguard is the shoe that says everything without trying. Minimalist design meets maximum impact, crafted for men who set trends, not follow them.",
    images: ["/images/shoe-3.jpg"],
    specs: [
      "Full-grain white leather",
      "Vibram outsole",
      "Ortholite comfort insole",
      "Triple-stitched for durability",
    ],
  },
  {
    id: "4",
    name: "The Monarch",
    emotionalTagline: "Rise Above The Noise",
    category: "Limited Drop",
    price: 115000,
    oldPrice: 165000,
    stockCount: 4,
    sizes: [40, 41, 42, 43, 44, 45, 46],
    badgeType: "Limited",
    description:
      "Limited to 50 pairs worldwide. The Monarch is not just a shoe — it's a statement of arrival. Premium construction meets bold design for the man who refuses to blend in.",
    images: ["/images/shoe-4.jpg"],
    specs: [
      "Nappa leather upper",
      "Custom-molded EVA midsole",
      "Metallic hardware accents",
      "Hand-numbered limited edition",
    ],
  },
  {
    id: "5",
    name: "The Chancellor",
    emotionalTagline: "Step Into Authority",
    category: "Dress",
    price: 105000,
    oldPrice: 150000,
    stockCount: 6,
    sizes: [40, 41, 42, 43, 44, 45],
    badgeType: "Best Seller",
    description:
      "The Chancellor is where tradition meets modern power. Cognac leather, hand-burnished to perfection, designed for board rooms and corner offices. Your feet deserve the promotion.",
    images: ["/images/shoe-5.jpg"],
    specs: [
      "Hand-burnished calfskin leather",
      "Goodyear welted construction",
      "Full leather sole with rubber heel",
      "Cedar shoe tree included",
    ],
  },
  {
    id: "6",
    name: "The Sentinel",
    emotionalTagline: "Silence Is Power",
    category: "Limited Drop",
    price: 98000,
    oldPrice: 135000,
    stockCount: 3,
    sizes: [41, 42, 43, 44, 45],
    badgeType: "Limited",
    description:
      "The Sentinel moves in silence but makes an impact. Sleek Chelsea construction in matte black leather — effortlessly versatile, endlessly powerful. For the man who lets his presence do the talking.",
    images: ["/images/shoe-6.jpg"],
    specs: [
      "Matte black calfskin leather",
      "Elastic gore side panels",
      "Stacked leather heel",
      "Pull-tab for easy entry",
    ],
  },
  {
    id: "7",
    name: "The Nomad",
    emotionalTagline: "Journey In Style",
    category: "Sneakers",
    price: 72000,
    oldPrice: 95000,
    stockCount: 8,
    sizes: [40, 41, 42, 43, 44, 45],
    badgeType: "New Drop",
    description:
      "Born from wanderlust, built for the urban explorer. The Nomad's desert boot silhouette in premium tan suede pairs effortlessly with anything, taking you from casual Fridays to weekend adventures.",
    images: ["/images/shoe-7.jpg"],
    specs: [
      "Premium tan suede upper",
      "Natural crepe rubber sole",
      "Unlined for breathability",
      "Two-eyelet lace closure",
    ],
  },
  {
    id: "8",
    name: "The Apex",
    emotionalTagline: "Reach The Peak",
    category: "Sneakers",
    price: 82000,
    oldPrice: 115000,
    stockCount: 5,
    sizes: [40, 41, 42, 43, 44, 45, 46],
    badgeType: "New Drop",
    description:
      "Performance meets luxury. The Apex features a breathable knit upper with a precision-engineered sole, delivering all-day comfort wrapped in undeniable style. For men who move fast and look good doing it.",
    images: ["/images/shoe-8.jpg"],
    specs: [
      "Engineered knit upper",
      "Responsive cushion midsole",
      "Breathable mesh lining",
      "Lightweight EVA outsole",
    ],
  },
]

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}
