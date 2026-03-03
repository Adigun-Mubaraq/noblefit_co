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

const BADGE_OPTIONS: BadgeType[] = ["Best Seller", "Limited", "Only 3 Left", "New Drop"]
const CATEGORY_OPTIONS: Category[] = ["Sneakers", "Dress", "Limited Drop"]
const ALL_SIZES = [38, 39, 40, 41, 42, 43, 44, 45, 46, 47]

function emptyProduct(): Product {
  return {
    id: String(Date.now()),
    name: "",
    emotionalTagline: "",
    category: "Sneakers",
    description: "",
    price: 0,
    oldPrice: 0,
    stockCount: 0,
    sizes: [40, 41, 42, 43, 44, 45],
    sizeStock: [40, 41, 42, 43, 44, 45].map((s) => ({ size: s, stock: 0 })),
    badgeType: "New Drop",
    images: ["/images/shoe-1.jpg"],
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

  const filteredProducts = store.products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortField]
      const bv = b[sortField]
      if (typeof av === "string" && typeof bv === "string") return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av)
      return sortDir === "asc" ? (av as number) - (bv as number) : (bv as number) - (av as number)
    })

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

  function handleSave() {
    if (!editProduct) return
    const updated = { ...editProduct, specs: specsText.split("\n").filter(Boolean) }
    if (isNew) {
      store.addProduct(updated)
    } else {
      store.updateProduct(updated.id, updated)
    }
    setDialogOpen(false)
    setEditProduct(null)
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

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-xl text-cream">Product Management</h2>
          <p className="text-sm text-muted-foreground">{store.products.length} products total</p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => store.saveToCloud('products', store.products)} variant="outline" className="rounded-none border-border text-cream hover:bg-secondary">
            <Save className="mr-2 size-4" />
            Save All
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
                  <Badge variant="outline" className="rounded-none text-[10px] border-gold/30 text-gold">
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
                  <Select value={editProduct.category} onValueChange={(v) => setEditProduct({ ...editProduct, category: v as Category })}>
                    <SelectTrigger className="rounded-none border-border bg-off-black text-cream"><SelectValue /></SelectTrigger>
                    <SelectContent className="rounded-none border-border bg-charcoal text-cream">
                      {CATEGORY_OPTIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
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
                <Label className="text-xs text-cream/60 uppercase tracking-wider">Image URL</Label>
                <Input value={editProduct.images[0] || ""} onChange={(e) => setEditProduct({ ...editProduct, images: [e.target.value] })} className="rounded-none border-border bg-off-black text-cream" />
                {editProduct.images[0] && (
                  <div className="relative mt-2 h-24 w-24 overflow-hidden border border-border">
                    <Image src={editProduct.images[0]} alt="Preview" fill className="object-cover" />
                  </div>
                )}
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
                <Button onClick={handleSave} className="rounded-none bg-gold text-off-black hover:bg-cream">
                  {isNew ? "Create Product" : "Save Changes"}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
