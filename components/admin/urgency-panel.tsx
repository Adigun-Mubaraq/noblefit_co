"use client"

import { useState } from "react"
import { useStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

export function UrgencyPanel() {
  const { urgency, setUrgency, saveToCloud } = useStore()
  const [isSaving, setIsSaving] = useState(false)

  function update(data: Partial<typeof urgency>) {
    setUrgency({ ...urgency, ...data })
  }

  async function handleSave() {
    setIsSaving(true)
    try {
      await saveToCloud('urgency', urgency)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Urgency & Scarcity</h2>
          <p className="text-sm text-muted-foreground">Control stock warnings, badges, and urgency messaging across the site.</p>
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
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">{"Stock Warning Threshold (\"Only X Left\" badge)"}</Label>
          <Input type="number" value={urgency.stockWarningThreshold} onChange={(e) => update({ stockWarningThreshold: Number(e.target.value) })} className="rounded-none border-border bg-off-black text-cream w-32" />
          <p className="text-xs text-muted-foreground">Products with stock at or below this number will show a warning.</p>
        </div>

        <div className="flex items-center gap-3">
          <Switch checked={urgency.showStockProgressBar} onCheckedChange={(v) => update({ showStockProgressBar: v })} />
          <Label className="text-sm text-cream/80">Show stock progress bars on product cards</Label>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Global Urgency Message</Label>
          <Input value={urgency.globalUrgencyMessage} onChange={(e) => update({ globalUrgencyMessage: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Dispatch Cutoff Hour (24h format, e.g. 16 for 4 PM)</Label>
          <Input type="number" min={0} max={23} value={urgency.dispatchCutoffHour} onChange={(e) => update({ dispatchCutoffHour: Number(e.target.value) })} className="rounded-none border-border bg-off-black text-cream w-32" />
          <p className="text-xs text-muted-foreground">The "Order within" timer will count down to this hour every day.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Promo Badge Text</Label>
            <Input value={urgency.promoBadgeText} onChange={(e) => update({ promoBadgeText: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Promo Badge Color</Label>
            <div className="flex items-center gap-2">
              <input type="color" value={urgency.promoBadgeColor} onChange={(e) => update({ promoBadgeColor: e.target.value })} className="h-9 w-9 cursor-pointer border border-border bg-off-black" />
              <Input value={urgency.promoBadgeColor} onChange={(e) => update({ promoBadgeColor: e.target.value })} className="rounded-none border-border bg-off-black text-cream flex-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
