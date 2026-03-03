"use client"

import { useState } from "react"
import { useStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

export function PromoPanel() {
  const { promo, setPromo, saveToCloud } = useStore()
  const [isSaving, setIsSaving] = useState(false)

  function update(data: Partial<typeof promo>) {
    setPromo({ ...promo, ...data })
  }

  async function handleSave() {
    setIsSaving(true)
    try {
      await saveToCloud('promo', promo)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Pricing & Promotions</h2>
          <p className="text-sm text-muted-foreground">Manage promo banners, countdowns, and CTA buttons.</p>
        </div>
        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          className="rounded-none bg-gold text-off-black hover:bg-cream min-w-[140px]"
        >
          {isSaving ? (
            <span className="flex items-center gap-2">
              <div className="size-3 animate-spin rounded-full border-2 border-off-black border-t-transparent" />
              Saving...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Save className="size-4" />
              Save Changes
            </span>
          )}
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <Switch checked={promo.enabled} onCheckedChange={(v) => update({ enabled: v })} />
          <Label className="text-sm text-cream/80">Enable promo section on frontend</Label>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Headline</Label>
          <Input value={promo.headline} onChange={(e) => update({ headline: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Subtext</Label>
          <Input value={promo.subtext} onChange={(e) => update({ subtext: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">CTA Text</Label>
            <Input value={promo.ctaText} onChange={(e) => update({ ctaText: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">CTA URL</Label>
            <Input value={promo.ctaUrl} onChange={(e) => update({ ctaUrl: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Countdown Duration (hours)</Label>
          <Input type="number" value={promo.countdownHours} onChange={(e) => update({ countdownHours: Number(e.target.value) })} className="rounded-none border-border bg-off-black text-cream w-32" />
        </div>
      </div>
    </div>
  )
}
