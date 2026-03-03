import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const product = await request.json();

  // Map Frontend camelCase to Backend snake_case
  const dbProduct = {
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
  };

  const { data, error } = await supabase.from("products").insert([dbProduct]).select();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  // Map Backend snake_case back to Frontend camelCase
  const mappedData = data?.map((p: any) => ({
    id: p.id,
    name: p.name,
    emotionalTagline: p.emotional_tagline,
    category: p.category,
    description: p.description,
    price: p.price,
    oldPrice: p.old_price,
    stockCount: p.stock_count,
    badgeType: p.badge_type,
    images: p.images,
    specs: p.specs,
    sizes: p.sizes,
    sizeStock: p.size_stock,
    featured: p.featured,
    sortOrder: p.sort_order,
    createdAt: p.created_at,
  }));

  return NextResponse.json(mappedData);
}
