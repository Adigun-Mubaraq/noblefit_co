"use client"

import { useStore, formatPrice } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft, ArrowRight, ShieldCheck, Zap } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

interface CheckoutFormProps {
  onBack: () => void
}

export function CheckoutForm({ onBack }: CheckoutFormProps) {
  const { cart, clearCart } = useStore()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
    address: ""
  })
  const [loading, setLoading] = useState(false)

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const shipping = 5000 // Sample flat shipping fee
  const total = subtotal + shipping

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // In a real app, this would trigger the Paystack popup.
    // For this exercise, we'll simulate a successful payment.
    
    console.log("Processing payment for:", formData)
    
    setTimeout(() => {
      setLoading(false)
      toast.success("Payment Successful! Thank you for your order. We will contact you via WhatsApp shortly.")
      clearCart()
      window.location.reload()
    }, 2000)
  }

  return (
    <div className="flex h-full flex-col bg-off-black">
      <div className="border-b border-border p-6 flex items-center gap-4">
        <button onClick={onBack} className="text-muted-foreground hover:text-cream">
          <ChevronLeft className="size-5" />
        </button>
        <h2 className="font-serif text-2xl text-cream">Checkout</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          {/* Urgency/Social Proof */}
          <div className="bg-gold/5 border border-gold/20 p-4 flex items-center gap-3">
            <Zap className="size-5 text-gold animate-pulse" />
            <p className="text-[11px] text-gold uppercase tracking-[0.1em] font-medium leading-relaxed">
              Complete your order now to secure your pair. Limited stock available.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-cream/40 uppercase tracking-[0.2em]">Contact Information</h3>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-[10px] text-cream/60 uppercase tracking-wider">Full Name</Label>
                <Input 
                  id="name" required placeholder="John Doe" 
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="rounded-none border-border bg-transparent text-cream focus:border-gold h-11" 
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[10px] text-cream/60 uppercase tracking-wider">Email Address</Label>
                <Input 
                  id="email" type="email" required placeholder="john@example.com" 
                  value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="rounded-none border-border bg-transparent text-cream focus:border-gold h-11" 
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-cream/40 uppercase tracking-[0.2em]">Delivery Details</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-[10px] text-cream/60 uppercase tracking-wider">Phone Number</Label>
                  <Input 
                    id="phone" type="tel" required placeholder="+234..." 
                    value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="rounded-none border-border bg-transparent text-cream focus:border-gold h-11" 
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="whatsapp" className="text-[10px] text-cream/60 uppercase tracking-wider">WhatsApp Number</Label>
                  <Input 
                    id="whatsapp" type="tel" placeholder="For updates..." 
                    value={formData.whatsapp} onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                    className="rounded-none border-border bg-transparent text-cream focus:border-gold h-11" 
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="address" className="text-[10px] text-cream/60 uppercase tracking-wider">Delivery Address</Label>
                <Input 
                  id="address" required placeholder="Street, City, State" 
                  value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="rounded-none border-border bg-transparent text-cream focus:border-gold h-11" 
                />
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="border-t border-border pt-6 space-y-3">
            <div className="flex justify-between text-xs text-muted-foreground uppercase tracking-widest">
              <span>Items Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground uppercase tracking-widest">
              <span>Nationwide Delivery</span>
              <span>{formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-lg font-serif text-cream pt-2 border-t border-border/50">
              <span>Total Amount</span>
              <span className="text-gold">{formatPrice(total)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 pb-12">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full rounded-none bg-gold text-off-black py-7 text-sm font-bold uppercase tracking-[0.2em] hover:bg-cream transition-all group"
            >
              {loading ? "Processing..." : "Secure Payment via Paystack"}
              {!loading && <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />}
            </Button>
            <div className="flex items-center justify-center gap-2 text-muted-foreground/60">
              <ShieldCheck className="size-4" />
              <span className="text-[10px] uppercase tracking-widest font-medium">Encrypted & Secure Payment</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
