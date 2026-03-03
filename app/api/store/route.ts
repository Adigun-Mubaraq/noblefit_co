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
    // Bulk upsert products
    const { error } = await supabase.from('products').upsert(data)
    if (error) return Response.json({ error: error.message }, { status: 500 })
  }
  else if (type === 'product_update') {
    // Update a single product
    const { id, ...updates } = data
    const { error } = await supabase.from('products').update(updates).eq('id', id)
    if (error) return Response.json({ error: error.message }, { status: 500 })
  } 
  else if (type === 'product_add') {
    // Add new product
    const { error } = await supabase.from('products').insert(data)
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
