"use client"

import { useStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Plus, X, Save } from "lucide-react"
import { toast } from "sonner"
import { useState } from "react"

export function ShopSettingsPanel() {
  const { shop, setShop, saveToCloud } = useStore()
  const [newCategory, setNewCategory] = useState("")
  const [newSize, setNewSize] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  function update(data: Partial<typeof shop>) {
    setShop({ ...shop, ...data })
  }

  async function handleSave() {
    setIsSaving(true)
    try {
      await saveToCloud('shopSettings', shop)
    } finally {
      setIsSaving(false)
    }
  }

  function addCategory() {
    if (!newCategory.trim()) return
    // Force category to be Footwear if user tries to add anything else
    if (newCategory.trim() !== "Footwear") {
      toast.error("Categories are currently limited to 'Footwear' only.")
      setNewCategory("")
      return
    }
    if (shop.categories.includes("Footwear")) {
      setNewCategory("")
      return
    }
    update({ categories: [...shop.categories, "Footwear"] })
    setNewCategory("")
  }

  function removeCategory(cat: string) {
    if (cat === "Footwear") {
      toast.error("'Footwear' is the required primary category and cannot be removed.")
      return
    }
    update({ categories: shop.categories.filter((c) => c !== cat) })
  }

  function addSize() {
    const size = Number(newSize)
    if (size > 0 && !shop.sizeOptions.includes(size)) {
      update({ sizeOptions: [...shop.sizeOptions, size].sort((a, b) => a - b) })
      setNewSize("")
    }
  }

  function removeSize(size: number) {
    update({ sizeOptions: shop.sizeOptions.filter((s) => s !== size) })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Shop Settings</h2>
          <p className="text-sm text-muted-foreground">Configure categories, sizes, sorting, and pagination.</p>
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
          <Switch checked={shop.filtersEnabled} onCheckedChange={(v) => update({ filtersEnabled: v })} />
          <Label className="text-sm text-cream/80">Enable filters on shop grid</Label>
        </div>

        {/* Categories */}
        <div>
          <Label className="text-xs text-cream/60 uppercase tracking-wider mb-2 block">Categories</Label>
          <div className="flex flex-wrap gap-2 mb-2">
            {shop.categories.map((cat) => (
              <span key={cat} className="inline-flex items-center gap-1 border border-border px-3 py-1 text-xs text-cream">
                {cat}
                <button type="button" onClick={() => removeCategory(cat)} className="text-cream/40 hover:text-red-400">
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <Input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="New category..." className="rounded-none border-border bg-off-black text-cream text-sm h-8 w-48" onKeyDown={(e) => e.key === "Enter" && addCategory()} />
            <Button onClick={addCategory} variant="outline" size="sm" className="rounded-none border-border text-cream hover:bg-secondary h-8">
              <Plus className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Sizes */}
        <div>
          <Label className="text-xs text-cream/60 uppercase tracking-wider mb-2 block">Size Options</Label>
          <div className="flex flex-wrap gap-2 mb-2">
            {shop.sizeOptions.map((size) => (
              <span key={size} className="inline-flex items-center gap-1 border border-border px-2 py-1 text-xs text-cream">
                {size}
                <button type="button" onClick={() => removeSize(size)} className="text-cream/40 hover:text-red-400">
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <Input type="number" value={newSize} onChange={(e) => setNewSize(e.target.value)} placeholder="New size..." className="rounded-none border-border bg-off-black text-cream text-sm h-8 w-32" onKeyDown={(e) => e.key === "Enter" && addSize()} />
            <Button onClick={addSize} variant="outline" size="sm" className="rounded-none border-border text-cream hover:bg-secondary h-8">
              <Plus className="size-3.5" />
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Default Sort</Label>
            <Select value={shop.defaultSort} onValueChange={(v) => update({ defaultSort: v })}>
              <SelectTrigger className="rounded-none border-border bg-off-black text-cream"><SelectValue /></SelectTrigger>
              <SelectContent className="rounded-none border-border bg-charcoal text-cream">
                <SelectItem value="best-selling">Best Selling</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Items Per Page</Label>
            <Input type="number" value={shop.itemsPerPage} onChange={(e) => update({ itemsPerPage: Number(e.target.value) })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
        </div>
      </div>
    </div>
  )
}
