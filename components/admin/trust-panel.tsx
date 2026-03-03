"use client"

import { useStore, type TrustItem } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

export function TrustPanel() {
  const { trust, setTrust, saveToCloud } = useStore()

  function update(data: Partial<typeof trust>) {
    setTrust({ ...trust, ...data })
  }

  function updateItem(idx: number, data: Partial<TrustItem>) {
    const items = trust.items.map((item, i) => (i === idx ? { ...item, ...data } : item))
    update({ items })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Trust & Guarantee</h2>
          <p className="text-sm text-muted-foreground">Edit guarantee statements and toggle visibility.</p>
        </div>
        <Button onClick={() => saveToCloud('trust', trust)} className="rounded-none bg-gold text-off-black hover:bg-cream">
          <Save className="mr-2 size-4" />
          Save Changes
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <Switch checked={trust.visible} onCheckedChange={(v) => update({ visible: v })} />
          <Label className="text-sm text-cream/80">Show trust section on frontend</Label>
        </div>

        {trust.items.map((item, i) => (
          <div key={i} className="border border-border p-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-[10px] text-cream/40 uppercase">Icon (Lucide name)</Label>
                <Input value={item.icon} onChange={(e) => updateItem(i, { icon: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-[10px] text-cream/40 uppercase">Title</Label>
                <Input value={item.title} onChange={(e) => updateItem(i, { title: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-[10px] text-cream/40 uppercase">Description</Label>
                <Input value={item.description} onChange={(e) => updateItem(i, { description: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
