import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  
  // 1. Fetch products and all settings in parallel (Performance optimization)
  const [productsRes, settingsRes] = await Promise.all([
    supabase.from('products').select('*').order('sort_order', { ascending: true }),
    supabase.from('site_settings').select('*')
  ])

  // 2. Map settings rows into a single object for the store
  const settings = settingsRes.data?.reduce((acc, row) => {
    acc[row.key] = row.value
    return acc
  }, {} as any)

  return Response.json({
    products: productsRes.data || [],
    ...settings
  })
}

export async function POST(req: Request) {
  const supabase = await createClient()
  const { type, data } = await req.json()

  if (type === 'products') {
    // Map Frontend camelCase to Backend snake_case for bulk update
    const dbProducts = data.map((product: any) => ({
      id: product.id,
      name: product.name,
      emotional_tagline: product.emotionalTagline,
      category: product.category,
      description: product.description,
      price: product.price,
      old_price: product.oldPrice,
      stock_count: product.stockCount,
      badge_type: product.badgeType,
      images: product.images,
      specs: product.specs,
      sizes: product.sizes,
      size_stock: product.sizeStock,
      featured: product.featured,
      sort_order: product.sortOrder,
    }));

    // Bulk upsert products
    const { error } = await supabase.from('products').upsert(dbProducts)
    if (error) return Response.json({ error: error.message }, { status: 500 })
  }
  else if (type === 'product_update') {
    // Map Frontend camelCase to Backend snake_case for single update
    const { id, ...updates } = data
    const dbUpdates: any = {}
    if ('name' in updates) dbUpdates.name = updates.name
    if ('emotionalTagline' in updates) dbUpdates.emotional_tagline = updates.emotionalTagline
    if ('category' in updates) dbUpdates.category = updates.category
    if ('description' in updates) dbUpdates.description = updates.description
    if ('price' in updates) dbUpdates.price = updates.price
    if ('oldPrice' in updates) dbUpdates.old_price = updates.oldPrice
    if ('stockCount' in updates) dbUpdates.stock_count = updates.stockCount
    if ('badgeType' in updates) dbUpdates.badge_type = updates.badgeType
    if ('images' in updates) dbUpdates.images = updates.images
    if ('specs' in updates) dbUpdates.specs = updates.specs
    if ('sizes' in updates) dbUpdates.sizes = updates.sizes
    if ('sizeStock' in updates) dbUpdates.size_stock = updates.sizeStock
    if ('featured' in updates) dbUpdates.featured = updates.featured
    if ('sortOrder' in updates) dbUpdates.sort_order = updates.sortOrder

    const { error } = await supabase.from('products').update(dbUpdates).eq('id', id)
    if (error) return Response.json({ error: error.message }, { status: 500 })
  } 
  else if (type === 'product_add') {
    // Map Frontend camelCase to Backend snake_case for insert
    const dbProduct = {
      name: data.name,
      emotional_tagline: data.emotionalTagline,
      category: data.category,
      description: data.description,
      price: data.price,
      old_price: data.oldPrice,
      stock_count: data.stockCount,
      badge_type: data.badgeType,
      images: data.images,
      specs: data.specs,
      sizes: data.sizes,
      size_stock: data.sizeStock,
      featured: data.featured,
      sort_order: data.sortOrder,
    };
    const { error } = await supabase.from('products').insert(dbProduct)
    if (error) return Response.json({ error: error.message }, { status: 500 })
  }
  else {
    // Update a CMS section (Hero, Brand Story, Footer, etc.)
    // type = 'hero' | 'brandStory' | 'footer' | 'shopSettings' | etc.
    const { error } = await supabase.from('site_settings').upsert({ 
      key: type, 
      value: data, 
      updated_at: new Date() 
    })
    if (error) return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json({ success: true })
}
