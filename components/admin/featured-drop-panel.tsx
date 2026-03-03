"use client"

import { useStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

export function FeaturedDropPanel() {
  const { featuredDrop, setFeaturedDrop, products, saveToCloud } = useStore()

  function update(data: Partial<typeof featuredDrop>) {
    setFeaturedDrop({ ...featuredDrop, ...data })
  }

  function toggleProduct(id: string) {
    const ids = featuredDrop.featuredProductIds.includes(id)
      ? featuredDrop.featuredProductIds.filter((pid) => pid !== id)
      : [...featuredDrop.featuredProductIds, id]
    update({ featuredProductIds: ids })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Featured Drop</h2>
          <p className="text-sm text-muted-foreground">Select featured products and configure the countdown timer.</p>
        </div>
        <Button onClick={() => saveToCloud('featuredDrop', featuredDrop)} className="rounded-none bg-gold text-off-black hover:bg-cream">
          <Save className="mr-2 size-4" />
          Save Changes
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Section Headline</Label>
          <Input value={featuredDrop.headline} onChange={(e) => update({ headline: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Subtext</Label>
          <Input value={featuredDrop.subtext} onChange={(e) => update({ subtext: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Countdown End Date</Label>
          <Input
            type="datetime-local"
            value={featuredDrop.countdownEndDate.slice(0, 16)}
            onChange={(e) => update({ countdownEndDate: new Date(e.target.value).toISOString() })}
            className="rounded-none border-border bg-off-black text-cream"
          />
        </div>

        <div className="flex items-center gap-3">
          <Switch checked={featuredDrop.countdownEnabled} onCheckedChange={(v) => update({ countdownEnabled: v })} />
          <Label className="text-sm text-cream/80">Enable countdown timer</Label>
        </div>

        <div>
          <Label className="text-xs text-cream/60 uppercase tracking-wider mb-3 block">Select Featured Products</Label>
          <div className="flex flex-col gap-2">
            {products.map((p) => (
              <label key={p.id} className="flex items-center gap-3 border border-border p-3 cursor-pointer hover:bg-secondary/30 transition-colors">
                <Checkbox
                  checked={featuredDrop.featuredProductIds.includes(p.id)}
                  onCheckedChange={() => toggleProduct(p.id)}
                />
                <span className="flex-1 text-sm text-cream">{p.name}</span>
                <Badge variant="outline" className="rounded-none text-[10px] border-gold/30 text-gold">
                  {p.badgeType}
                </Badge>
                <span className="text-xs text-muted-foreground">{p.category}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{featuredDrop.featuredProductIds.length} products selected</p>
        </div>
      </div>
    </div>
  )
}
