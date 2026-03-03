"use client"

import { useState, useMemo } from "react"
import { useStore, type Product } from "@/lib/store"
import { ProductCard } from "@/components/product-card"
import { ProductModal } from "@/components/product-modal"
import { Search } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type SortOption = "newest" | "price-low" | "price-high"

export function ShopGridSection() {
  const { products, shop } = useStore()
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [selectedBadge, setSelectedBadge] = useState<string>("All")
  const [sort, setSort] = useState<SortOption>("newest")
  const [page, setPage] = useState(1)

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.emotionalTagline.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    if (selectedBadge !== "All") {
      result = result.filter((p) => p.badgeType === selectedBadge)
    }

    switch (sort) {
      case "newest":
        // Sort by created_at descending (newest first)
        result.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
        break
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
    }

    return result
  }, [products, search, selectedBadge, sort])

  const itemsPerPage = shop.itemsPerPage || 12
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage)

  function handleViewDetails(product: Product) {
    setSelectedProduct(product)
    setModalOpen(true)
  }

  return (
    <section id="shop" className="bg-charcoal py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12">
          <p className="text-sm tracking-[0.3em] text-gold uppercase">The Collection</p>
          <h2 className="mt-2 font-serif text-3xl text-cream md:text-4xl">Shop All</h2>
        </div>

        {shop.filtersEnabled && (
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                  className="h-9 w-full rounded-none border border-border bg-off-black pl-10 pr-4 text-sm text-cream placeholder:text-muted-foreground focus:border-gold focus:outline-none sm:w-56"
                />
              </div>

              <Select value={selectedBadge} onValueChange={(v) => { setSelectedBadge(v); setPage(1) }}>
                <SelectTrigger className="h-9 w-full rounded-none border-border bg-off-black text-cream sm:w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-none border-border bg-charcoal text-cream">
                  <SelectItem value="All">All Categories</SelectItem>
                  <SelectItem value="Best Seller">Best Seller</SelectItem>
                  <SelectItem value="Limited">Limited</SelectItem>
                  <SelectItem value="New Drop">New Drop</SelectItem>
                </SelectContent>
              </Select>
            </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] text-cream/40 uppercase tracking-widest whitespace-nowrap hidden sm:inline">Sort By</span>
                <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
                  <SelectTrigger className="h-9 w-full rounded-none border-border bg-off-black text-cream sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-border bg-charcoal text-cream">
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
          </div>
        )}

        {paginatedProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} onViewDetails={handleViewDetails} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-48 items-center justify-center">
            <p className="text-muted-foreground">No products found.</p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="text-sm tracking-wider text-cream/60 uppercase transition-colors hover:text-cream disabled:text-cream/20">Previous</button>
            <span className="text-sm text-cream/40">{page} / {totalPages}</span>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="text-sm tracking-wider text-cream/60 uppercase transition-colors hover:text-cream disabled:text-cream/20">Next</button>
          </div>
        )}
      </div>

      <ProductModal product={selectedProduct} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  )
}
