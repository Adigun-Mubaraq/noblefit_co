"use client"

import { useState } from "react"
import Image from "next/image"
import { useStore, formatPrice, type Product, type BadgeType, type Category } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Pencil, Trash2, Search, ArrowUpDown, Save } from "lucide-react"
import { ImageUpload } from "./image-upload"
import { toast } from "sonner"

const BADGE_OPTIONS: BadgeType[] = ["Best Seller", "Limited", "Only 3 Left", "New Drop"]
const CATEGORY_OPTIONS: Category[] = ["Footwear"]
const ALL_SIZES = [38, 39, 40, 41, 42, 43, 44, 45, 46, 47]

function emptyProduct(): Product {
  return {
    id: String(Date.now()),
    name: "",
    emotionalTagline: "",
    category: "Footwear",
    description: "",
    price: 0,
    oldPrice: 0,
    stockCount: 0,
    sizes: [40, 41, 42, 43, 44, 45],
    sizeStock: [40, 41, 42, 43, 44, 45].map((s) => ({ size: s, stock: 0 })),
    badgeType: "New Drop",
    images: [],
    specs: [],
    featured: false,
    sortOrder: 99,
  }
}

export function ProductPanel() {
  const store = useStore()
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [sortField, setSortField] = useState<"name" | "price" | "stockCount" | "sortOrder">("sortOrder")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")
  const [specsText, setSpecsText] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [isSavingAll, setIsSavingAll] = useState(false)
  const [page, setPage] = useState(1)
  const itemsPerPage = 10

  const allFilteredProducts = store.products
    .filter((p) => {
      if (!p || !p.name || !p.category) return false
      return p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())
    })
    .sort((a, b) => {
      const av = a[sortField]
      const bv = b[sortField]
      if (typeof av === "string" && typeof bv === "string") return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av)
      return sortDir === "asc" ? (av as number) - (bv as number) : (bv as number) - (av as number)
    })

  const totalPages = Math.ceil(allFilteredProducts.length / itemsPerPage)
  const filteredProducts = allFilteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage)

  function openCreate() {
    const np = emptyProduct()
    setEditProduct(np)
    setSpecsText("")
    setIsNew(true)
    setDialogOpen(true)
  }

  function openEdit(p: Product) {
    setEditProduct({ ...p })
    setSpecsText(p.specs.join("\n"))
    setIsNew(false)
    setDialogOpen(true)
  }

  async function handleSave() {
    if (!editProduct) return

    // Critical Info Validation
    const errors: string[] = []
    if (!editProduct.name) errors.push("Product Name")
    if (!editProduct.price || editProduct.price <= 0) errors.push("Price (must be greater than 0)")
    if (!editProduct.images || editProduct.images.length === 0 || !editProduct.images[0]) errors.push("Product Image")
    if (!editProduct.sizes || editProduct.sizes.length === 0) errors.push("At least one size")
    if (!editProduct.description) errors.push("Description")
    if (editProduct.oldPrice > 0 && editProduct.oldPrice <= editProduct.price) {
      errors.push("Old Price (must be greater than Current Price to show a discount)")
    }

    if (errors.length > 0) {
      toast.error(`Please fix: ${errors.join(", ")}`)
      return
    }

    setIsSaving(true)
    const updated = { ...editProduct, specs: specsText.split("\n").filter(Boolean) }

    if (isNew) {
      try {
        const response = await fetch("/api/products", {
          method: "POST",
          body: JSON.stringify(updated),
        });
        const newProduct = await response.json();
        store.addProduct(newProduct[0]);
        toast.success("Product created successfully!")
      } catch (error) {
        console.error("Failed to create product:", error);
        toast.error("Failed to create product. Please try again.");
      }
    } else {
      store.updateProduct(updated.id, updated)
      toast.success("Product updated successfully!")
    }

    setDialogOpen(false)
    setEditProduct(null)
    setIsSaving(false)
  }

  function handleDelete(id: string) {
    store.deleteProduct(id)
  }

  function toggleSort(field: typeof sortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortField(field)
      setSortDir("asc")
    }
  }

  function toggleSize(size: number) {
    if (!editProduct) return
    const has = editProduct.sizes.includes(size)
    const sizes = has ? editProduct.sizes.filter((s) => s !== size) : [...editProduct.sizes, size].sort()
    const sizeStock = sizes.map((s) => editProduct.sizeStock.find((ss) => ss.size === s) || { size: s, stock: 0 })
    setEditProduct({ ...editProduct, sizes, sizeStock })
  }

  function updateSizeStock(size: number, stock: number) {
    if (!editProduct) return
    const sizeStock = editProduct.sizeStock.map((ss) => (ss.size === size ? { ...ss, stock } : ss))
    const totalStock = sizeStock.reduce((sum, ss) => sum + ss.stock, 0)
    setEditProduct({ ...editProduct, sizeStock, stockCount: totalStock })
  }

  async function handleSaveAll() {
    setIsSavingAll(true)
    try {
      await store.saveToCloud('products', store.products)
    } finally {
      setIsSavingAll(false)
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-xl text-cream">Product Management</h2>
          <p className="text-sm text-muted-foreground">{store.products.length} products total</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            onClick={handleSaveAll} 
            disabled={isSavingAll}
            variant="outline" 
            className="rounded-none border-border text-cream hover:bg-secondary min-w-[120px]"
          >
            {isSavingAll ? (
              <span className="flex items-center gap-2">
                <div className="size-3 animate-spin rounded-full border-2 border-gold border-t-transparent" />
                Saving...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Save className="size-4" />
                Save All
              </span>
            )}
          </Button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-56 rounded-none border-border bg-off-black pl-10 text-cream"
            />
          </div>
          <Button onClick={openCreate} className="rounded-none bg-gold text-off-black hover:bg-cream">
            <Plus className="mr-2 size-4" />
            Add Product
          </Button>
        </div>
      </div>

      <div className="mt-6 border border-border">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-secondary/50">
              <TableHead className="text-cream/70 w-12">#</TableHead>
              <TableHead className="text-cream/70">Image</TableHead>
              <TableHead className="text-cream/70 cursor-pointer" onClick={() => toggleSort("name")}>
                <span className="inline-flex items-center gap-1">Name <ArrowUpDown className="size-3" /></span>
              </TableHead>
              <TableHead className="text-cream/70">Category</TableHead>
              <TableHead className="text-cream/70">Badge</TableHead>
              <TableHead className="text-cream/70 cursor-pointer" onClick={() => toggleSort("price")}>
                <span className="inline-flex items-center gap-1">Price <ArrowUpDown className="size-3" /></span>
              </TableHead>
              <TableHead className="text-cream/70 cursor-pointer" onClick={() => toggleSort("stockCount")}>
                <span className="inline-flex items-center gap-1">Stock <ArrowUpDown className="size-3" /></span>
              </TableHead>
              <TableHead className="text-cream/70">Featured</TableHead>
              <TableHead className="text-cream/70 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id} className="border-border hover:bg-secondary/50">
                <TableCell className="text-cream/50 text-xs">{product.sortOrder}</TableCell>
                <TableCell>
                  <div className="relative size-10 overflow-hidden bg-charcoal">
                    <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm text-cream">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.emotionalTagline}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-xs text-cream/60">{product.category}</span>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="rounded-none text-[10px] border-gold/30 text-gold w-fit">
                    {product.badgeType}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-cream">{formatPrice(product.price)}</TableCell>
                <TableCell>
                  <span className={`text-sm ${product.stockCount <= 5 ? "text-red-400" : "text-cream"}`}>
                    {product.stockCount}
                  </span>
                </TableCell>
                <TableCell>
                  <Switch
                    checked={product.featured}
                    onCheckedChange={(v) => store.updateProduct(product.id, { featured: v })}
                  />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(product)} className="size-8 text-cream/60 hover:text-cream hover:bg-secondary">
                      <Pencil className="size-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)} className="size-8 text-red-400/60 hover:text-red-400 hover:bg-red-400/10">
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between border border-border p-3 bg-off-black">
          <p className="text-xs text-muted-foreground">
            Showing <span className="text-cream">{filteredProducts.length}</span> of <span className="text-cream">{allFilteredProducts.length}</span> products
          </p>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="rounded-none border-border text-xs text-cream hover:bg-secondary h-8"
            >
              Previous
            </Button>
            <span className="text-xs text-cream/40 tracking-widest">
              PAGE <span className="text-gold font-bold">{page}</span> / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="rounded-none border-border text-xs text-cream hover:bg-secondary h-8"
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Edit / Create Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-none border-border bg-charcoal text-cream">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl text-cream">
              {isNew ? "Add New Product" : `Edit: ${editProduct?.name}`}
            </DialogTitle>
          </DialogHeader>

          {editProduct && (
            <div className="mt-4 flex flex-col gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-cream/60 uppercase tracking-wider">Name</Label>
                  <Input value={editProduct.name} onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-cream/60 uppercase tracking-wider">Emotional Tagline</Label>
                  <Input value={editProduct.emotionalTagline} onChange={(e) => setEditProduct({ ...editProduct, emotionalTagline: e.target.value })} className="rounded-none border-border bg-off-black text-cream" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-cream/60 uppercase tracking-wider">Category</Label>
                  <Input value="Footwear" disabled className="rounded-none border-border bg-off-black/50 text-cream/50 cursor-not-allowed" />
                  <p className="text-[10px] text-muted-foreground">Default category for all products.</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-cream/60 uppercase tracking-wider">Badge</Label>
                  <Select value={editProduct.badgeType} onValueChange={(v) => setEditProduct({ ...editProduct, badgeType: v as BadgeType })}>
                    <SelectTrigger className="rounded-none border-border bg-off-black text-cream"><SelectValue /></SelectTrigger>
                    <SelectContent className="rounded-none border-border bg-charcoal text-cream">
                      {BADGE_OPTIONS.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-cream/60 uppercase tracking-wider">Sort Order</Label>
                  <Input type="number" value={editProduct.sortOrder} onChange={(e) => setEditProduct({ ...editProduct, sortOrder: Number(e.target.value) })} className="rounded-none border-border bg-off-black text-cream" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-cream/60 uppercase tracking-wider">Price (NGN)</Label>
                  <Input type="number" value={editProduct.price} onChange={(e) => setEditProduct({ ...editProduct, price: Number(e.target.value) })} className="rounded-none border-border bg-off-black text-cream" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-cream/60 uppercase tracking-wider">Old Price (NGN)</Label>
                  <Input type="number" value={editProduct.oldPrice} onChange={(e) => setEditProduct({ ...editProduct, oldPrice: Number(e.target.value) })} className="rounded-none border-border bg-off-black text-cream" />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Description</Label>
                <Textarea value={editProduct.description} onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })} rows={3} className="rounded-none border-border bg-off-black text-cream" />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Product Image</Label>
                <ImageUpload
                  value={editProduct.images[0] || ""}
                  onChange={(url) => setEditProduct({ ...editProduct, images: [url] })}
                />
              </div>

              {/* Sizes + per-size stock */}
              <div className="flex flex-col gap-2">
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Sizes & Stock</Label>
                <div className="flex flex-wrap gap-2">
                  {ALL_SIZES.map((size) => {
                    const active = editProduct.sizes.includes(size)
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => toggleSize(size)}
                        className={`flex h-8 w-11 items-center justify-center border text-xs transition-all ${active ? "border-gold bg-gold/10 text-gold" : "border-border text-cream/40 hover:border-cream/30"}`}
                      >
                        {size}
                      </button>
                    )
                  })}
                </div>
                {editProduct.sizes.length > 0 && (
                  <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {editProduct.sizeStock.map((ss) => (
                      <div key={ss.size} className="flex flex-col gap-1">
                        <span className="text-[10px] text-cream/40 text-center">Size {ss.size}</span>
                        <Input
                          type="number"
                          min={0}
                          value={ss.stock}
                          onChange={(e) => updateSizeStock(ss.size, Number(e.target.value))}
                          className="h-7 rounded-none border-border bg-off-black text-center text-xs text-cream"
                        />
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-xs text-muted-foreground">Total stock: {editProduct.stockCount}</p>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Specifications (one per line)</Label>
                <Textarea value={specsText} onChange={(e) => setSpecsText(e.target.value)} rows={4} className="rounded-none border-border bg-off-black text-cream" placeholder="Premium Italian leather upper&#10;Hand-finished rubber sole" />
              </div>

              <div className="flex items-center gap-3">
                <Switch checked={editProduct.featured} onCheckedChange={(v) => setEditProduct({ ...editProduct, featured: v })} />
                <Label className="text-sm text-cream/80">Featured Product</Label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)} className="rounded-none border-border text-cream hover:bg-secondary">Cancel</Button>
                <Button onClick={handleSave} className="rounded-none bg-gold text-off-black hover:bg-cream" disabled={isSaving}>
                  {isSaving ? "Saving..." : (isNew ? "Create Product" : "Save Changes")}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
