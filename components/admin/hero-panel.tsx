"use client"

import { useState } from "react"
import Image from "next/image"
import { useStore } from "@/lib/store"
import { ImageUpload } from "./image-upload"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

export function HeroPanel() {
  const { hero, setHero, saveToCloud } = useStore()
  const [isSaving, setIsSaving] = useState(false)

  function update(data: Partial<typeof hero>) {
    setHero({ ...hero, ...data })
  }

  async function handleSave() {
    setIsSaving(true)
    try {
      await saveToCloud('hero', hero)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Hero Section</h2>
          <p className="text-sm text-muted-foreground">Manage the hero banner, headline, CTAs, and urgency text.</p>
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
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Background Image</Label>
          <ImageUpload value={hero.backgroundImage} onChange={(src) => update({ backgroundImage: src })} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Headline (use \n for line breaks)</Label>
          <Textarea value={hero.headline} onChange={(e) => update({ headline: e.target.value })} rows={2} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Subheadline</Label>
          <Textarea value={hero.subheadline} onChange={(e) => update({ subheadline: e.target.value })} rows={2} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Primary CTA Text</Label>
            <Input value={hero.primaryCta} onChange={(e) => update({ primaryCta: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Primary CTA URL</Label>
            <Input value={hero.primaryCtaUrl} onChange={(e) => update({ primaryCtaUrl: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Secondary CTA Text</Label>
            <Input value={hero.secondaryCta} onChange={(e) => update({ secondaryCta: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Secondary CTA URL</Label>
            <Input value={hero.secondaryCtaUrl} onChange={(e) => update({ secondaryCtaUrl: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Urgency Text</Label>
          <Input value={hero.urgencyText} onChange={(e) => update({ urgencyText: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex items-center gap-3">
          <Switch checked={hero.showUrgency} onCheckedChange={(v) => update({ showUrgency: v })} />
          <Label className="text-sm text-cream/80">Show urgency text on hero</Label>
        </div>
      </div>
    </div>
  )
}
