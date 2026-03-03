'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Upload, X } from 'lucide-react'
import Image from 'next/image'
import { toast } from 'sonner'

interface ImageUploadProps {
  value: string
  onChange: (src: string) => void
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const supabase = createClient()

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files || e.target.files.length === 0) return

    const file = e.target.files[0]
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = fileName

    setUploading(true)
    const { error } = await supabase.storage.from('site-assets').upload(filePath, file)
    setUploading(false)

    if (error) {
      toast.error('Error uploading file.')
      console.error(error)
      return
    }

    const { data } = supabase.storage.from('site-assets').getPublicUrl(filePath)
    onChange(data.publicUrl)
  }

  return (
    <div className="flex flex-col gap-2 w-full">
      {value ? (
        <div className="relative h-64 w-full overflow-hidden border border-border">
          <Image src={value} alt="Uploaded image" fill className="object-cover" />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-7 w-7"
            onClick={() => onChange('')}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="relative flex h-64 w-full items-center justify-center rounded-md border-2 border-dashed border-border bg-off-black">
          <Label htmlFor="image-upload" className="flex cursor-pointer flex-col items-center gap-2 text-muted-foreground">
            <Upload className="h-6 w-6" />
            <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
          </Label>
          <Input id="image-upload" type="file" className="sr-only" onChange={handleUpload} disabled={uploading} />
        </div>
      )}
    </div>
  )
}
