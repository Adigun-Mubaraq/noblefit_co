"use client"

import { useState } from "react"
import { useStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

export function FooterPanel() {
  const { footer, setFooter, saveToCloud } = useStore()
  const [isSaving, setIsSaving] = useState(false)

  function update(data: Partial<typeof footer>) {
    setFooter({ ...footer, ...data })
  }

  async function handleSave() {
    setIsSaving(true)
    try {
      await saveToCloud('footer', footer)
    } finally {
      setIsSaving(false)
    }
  }

  function updateLink(idx: number, data: Partial<{ label: string; href: string }>) {
    const quickLinks = footer.quickLinks.map((l, i) => (i === idx ? { ...l, ...data } : l))
    update({ quickLinks })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Footer & Content</h2>
          <p className="text-sm text-muted-foreground">Edit footer text, links, and contact details.</p>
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
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Tagline</Label>
          <Textarea value={footer.tagline} onChange={(e) => update({ tagline: e.target.value })} rows={2} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Email</Label>
            <Input value={footer.email} onChange={(e) => update({ email: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Phone</Label>
            <Input value={footer.phone} onChange={(e) => update({ phone: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Instagram Handle</Label>
            <Input value={footer.instagramHandle} onChange={(e) => update({ instagramHandle: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Instagram URL</Label>
            <Input value={footer.instagramUrl} onChange={(e) => update({ instagramUrl: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Privacy Policy URL</Label>
            <Input value={footer.privacyUrl} onChange={(e) => update({ privacyUrl: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Terms URL</Label>
            <Input value={footer.termsUrl} onChange={(e) => update({ termsUrl: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
          </div>
        </div>

        <div>
          <Label className="text-xs text-cream/60 uppercase tracking-wider mb-3 block">Quick Links</Label>
          <div className="flex flex-col gap-2">
            {footer.quickLinks.map((link, i) => (
              <div key={i} className="grid gap-3 border border-border p-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <Label className="text-[10px] text-cream/40 uppercase">Label</Label>
                  <Input value={link.label} onChange={(e) => updateLink(i, { label: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-[10px] text-cream/40 uppercase">URL</Label>
                  <Input value={link.href} onChange={(e) => updateLink(i, { href: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
