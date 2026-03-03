import { ShieldCheck, RotateCcw, Truck } from "lucide-react"

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    description: "Your payment information is encrypted and secure.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "14-day hassle-free return policy on all orders.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Fast, reliable delivery to every state in Nigeria.",
  },
]

export function TrustSection() {
  return (
    <section className="bg-charcoal py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center"
            >
              <div className="flex size-14 items-center justify-center border border-gold/20 bg-gold/5">
                <item.icon className="size-6 text-gold" />
              </div>
              <h3 className="mt-4 text-sm font-medium tracking-wider text-cream uppercase">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/50">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
