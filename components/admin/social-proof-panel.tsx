"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useStore, type Testimonial } from "@/lib/store"
import { Star, Plus, Pencil, Trash2, Save } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function SocialProofPanel() {
  const { socialProof, setSocialProof, saveToCloud } = useStore()
  const [editTest, setEditTest] = useState<Testimonial | null>(null)
  const [isNewTest, setIsNewTest] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  function update(data: Partial<typeof socialProof>) {
    setSocialProof({ ...socialProof, ...data })
  }

  async function handleSave() {
    setIsSaving(true)
    try {
      await saveToCloud('socialProof', socialProof)
    } finally {
      setIsSaving(false)
    }
  }

  function updateCounter(idx: number, data: Partial<{ label: string; value: string }>) {
    const counters = socialProof.counters.map((c, i) => (i === idx ? { ...c, ...data } : c))
    update({ counters })
  }

  function openNewTestimonial() {
    setEditTest({ id: String(Date.now()), name: "", avatar: "/images/avatar-1.jpg", rating: 5, text: "" })
    setIsNewTest(true)
    setDialogOpen(true)
  }

  function openEditTestimonial(t: Testimonial) {
    setEditTest({ ...t })
    setIsNewTest(false)
    setDialogOpen(true)
  }

  function saveTestimonial() {
    if (!editTest) return
    if (isNewTest) {
      update({ testimonials: [...socialProof.testimonials, editTest] })
    } else {
      update({ testimonials: socialProof.testimonials.map((t) => (t.id === editTest.id ? editTest : t)) })
    }
    setDialogOpen(false)
  }

  function deleteTestimonial(id: string) {
    update({ testimonials: socialProof.testimonials.filter((t) => t.id !== id) })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl text-cream">Social Proof & Testimonials</h2>
          <p className="text-sm text-muted-foreground">Manage testimonials, counters, and section visibility.</p>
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
          <Switch checked={socialProof.visible} onCheckedChange={(v) => update({ visible: v })} />
          <Label className="text-sm text-cream/80">Show social proof section on frontend</Label>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Headline</Label>
          <Input value={socialProof.headline} onChange={(e) => update({ headline: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-xs text-cream/60 uppercase tracking-wider">Subtitle</Label>
          <Input value={socialProof.subtitle} onChange={(e) => update({ subtitle: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
        </div>

        {/* Counters */}
        <div>
          <Label className="text-xs text-cream/60 uppercase tracking-wider mb-3 block">Counters</Label>
          <div className="flex flex-col gap-3">
            {socialProof.counters.map((c, i) => (
              <div key={i} className="grid gap-3 border border-border p-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <Label className="text-[10px] text-cream/40 uppercase">Label</Label>
                  <Input value={c.label} onChange={(e) => updateCounter(i, { label: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-[10px] text-cream/40 uppercase">Value</Label>
                  <Input value={c.value} onChange={(e) => updateCounter(i, { value: e.target.value })} className="rounded-none border-border bg-off-black text-cream text-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <Label className="text-xs text-cream/60 uppercase tracking-wider">Testimonials</Label>
            <Button onClick={openNewTestimonial} variant="outline" size="sm" className="rounded-none border-border text-cream hover:bg-secondary">
              <Plus className="mr-1 size-3.5" />
              Add
            </Button>
          </div>
          <div className="flex flex-col gap-2">
            {socialProof.testimonials.map((t) => (
              <div key={t.id} className="flex items-start gap-3 border border-border p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-cream">{t.name}</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="size-3 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-cream/60 line-clamp-2">{t.text}</p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => openEditTestimonial(t)} className="size-7 text-cream/60 hover:text-cream hover:bg-secondary">
                    <Pencil className="size-3" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteTestimonial(t.id)} className="size-7 text-red-400/60 hover:text-red-400 hover:bg-red-400/10">
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg rounded-none border-border bg-charcoal text-cream">
          <DialogHeader>
            <DialogTitle className="font-serif text-lg text-cream">
              {isNewTest ? "Add Testimonial" : "Edit Testimonial"}
            </DialogTitle>
          </DialogHeader>
          {editTest && (
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Customer Name</Label>
                <Input value={editTest.name} onChange={(e) => setEditTest({ ...editTest, name: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Avatar URL</Label>
                <Input value={editTest.avatar} onChange={(e) => setEditTest({ ...editTest, avatar: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Rating (1-5)</Label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((r) => (
                    <button key={r} type="button" onClick={() => setEditTest({ ...editTest, rating: r })} className="p-0.5">
                      <Star className={`size-5 ${r <= editTest.rating ? "fill-gold text-gold" : "text-cream/20"}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Quote</Label>
                <Textarea value={editTest.text} onChange={(e) => setEditTest({ ...editTest, text: e.target.value })} rows={3} className="rounded-none border-border bg-off-black text-cream" />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setDialogOpen(false)} className="rounded-none border-border text-cream hover:bg-secondary">Cancel</Button>
                <Button onClick={saveTestimonial} className="rounded-none bg-gold text-off-black hover:bg-cream">Save</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
