"use client"

import { useStore, formatPrice } from "@/lib/store"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet"
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { CheckoutForm } from "./checkout-form"

export function CartSheet() {
  const { cart, removeFromCart, updateCartQuantity, clearCart } = useStore()
  const [showCheckout, setShowCheckout] = useState(false)
  
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <Sheet onOpenChange={(open) => !open && setShowCheckout(false)}>
      <SheetTrigger asChild>
        <button
          className="relative text-cream transition-colors hover:text-gold"
          aria-label="Shopping bag"
        >
          <ShoppingBag className="size-5" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center bg-gold text-[10px] font-bold text-off-black rounded-full">
              {totalItems}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col border-l border-border bg-off-black p-0 sm:max-w-md">
        {!showCheckout ? (
          <>
            <SheetHeader className="border-b border-border p-6">
              <SheetTitle className="font-serif text-2xl text-cream">Your Bag ({totalItems})</SheetTitle>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="size-12 text-muted-foreground/20" />
                  <p className="mt-4 text-sm text-muted-foreground uppercase tracking-widest">Your bag is empty</p>
                  <Button 
                    variant="outline" 
                    className="mt-6 rounded-none border-gold text-gold hover:bg-gold hover:text-off-black"
                    onClick={() => document.querySelector('a[href="#shop"]')?.dispatchEvent(new MouseEvent('click', {bubbles: true}))}
                  >
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="relative h-24 w-20 flex-shrink-0 bg-secondary overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between text-sm">
                            <h3 className="font-medium text-cream uppercase tracking-wider">{item.name}</h3>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-muted-foreground hover:text-red-500"
                            >
                              <X className="size-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">Size: {item.size}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-border">
                            <button 
                              onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-1 text-cream hover:bg-white/5"
                            >
                              <Minus className="size-3" />
                            </button>
                            <span className="px-2 text-xs text-cream">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1 text-cream hover:bg-white/5"
                            >
                              <Plus className="size-3" />
                            </button>
                          </div>
                          <p className="text-sm font-medium text-gold">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <SheetFooter className="mt-auto border-t border-border p-6 flex-col gap-4 sm:flex-col">
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm text-muted-foreground uppercase tracking-widest">Subtotal</span>
                  <span className="text-xl font-serif text-cream">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest text-center">
                  Shipping & taxes calculated at checkout
                </p>
                <Button 
                  onClick={() => setShowCheckout(true)}
                  className="w-full rounded-none bg-gold text-off-black py-6 text-sm font-bold uppercase tracking-[0.2em] hover:bg-cream transition-all group"
                >
                  Checkout Now
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </SheetFooter>
            )}
          </>
        ) : (
          <CheckoutForm onBack={() => setShowCheckout(false)} />
        )}
      </SheetContent>
    </Sheet>
  )
}
