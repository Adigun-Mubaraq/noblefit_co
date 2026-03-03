"use client"

import { useState } from "react"
import Image from "next/image"
import { useStore, type BrandHighlight } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"
import { ImageUpload } from "./image-upload"

export function BrandStoryPanel() {
  const { brandStory, setBrandStory, saveToCloud } = useStore()
  const [isSaving, setIsSaving] = useState(false)

  function update(data: Partial<typeof brandStory>) {
    setBrandStory({ ...brandStory, ...data })
  }

  async function handleSave() {
    setIsSaving(true)
    try {
      await saveToCloud('brandStory', brandStory)
    } finally {
      setIsSaving(false)
    }
  }

  function updateHighlight(idx: number, data: Partial<BrandHighlight>) {
    const highlights = brandStory.highlights.map((h, i) => (i === idx ? { ...h, ...data } : h))
    update({ highlights })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Brand Story</h2>
          <p className="text-sm text-muted-foreground">Edit the brand narrative and lifestyle imagery.</p>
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
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Headline</Label>
          <Input value={brandStory.headline} onChange={(e) => update({ headline: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Paragraph</Label>
          <Textarea value={brandStory.paragraph} onChange={(e) => update({ paragraph: e.target.value })} rows={4} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Lifestyle Image</Label>
          <ImageUpload value={brandStory.lifestyleImage} onChange={(src) => update({ lifestyleImage: src })} />
        </div>

        <div>
          <Label className="text-xs text-cream/60 uppercase tracking-wider mb-3 block">Icon Highlights (3)</Label>
          <div className="flex flex-col gap-4">
            {brandStory.highlights.map((h, i) => (
              <div key={i} className="grid gap-3 border border-border p-4 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <Label className="text-[10px] text-cream/40 uppercase">Icon (Lucide name)</Label>
                  <Input value={h.icon} onChange={(e) => updateHighlight(i, { icon: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-[10px] text-cream/40 uppercase">Label</Label>
                  <Input value={h.label} onChange={(e) => updateHighlight(i, { label: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-[10px] text-cream/40 uppercase">Description</Label>
                  <Input value={h.description} onChange={(e) => updateHighlight(i, { description: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
