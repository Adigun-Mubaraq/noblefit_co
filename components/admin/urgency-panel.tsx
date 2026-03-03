"use client"

import { useStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

export function UrgencyPanel() {
  const { urgency, setUrgency, saveToCloud } = useStore()

  function update(data: Partial<typeof urgency>) {
    setUrgency({ ...urgency, ...data })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Urgency & Scarcity</h2>
          <p className="text-sm text-muted-foreground">Control stock warnings, badges, and urgency messaging across the site.</p>
        </div>
        <Button onClick={() => saveToCloud('urgency', urgency)} className="rounded-none bg-gold text-off-black hover:bg-cream">
          <Save className="mr-2 size-4" />
          Save Changes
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
