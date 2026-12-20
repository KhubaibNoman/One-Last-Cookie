import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { products } from '@/lib/schema';
import { getBakeryCatalog } from '@/lib/catalog';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const categorySlug = searchParams.get('category');
  const featured = searchParams.get('featured');

  let catalog = await getBakeryCatalog();
  if (categorySlug) {
    catalog = catalog.filter((product) => product.categorySlug === categorySlug);
  }
  if (featured === 'true') {
    catalog = catalog.filter((product) => product.featured);
  }

  return NextResponse.json(catalog);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, slug, description, price, basePrice, salePrice, categoryId, imageUrl, imagePublicId, inStock, featured } = body;

    const [product] = await db
      .insert(products)
      .values({ name, slug, description, price, basePrice, salePrice, categoryId, imageUrl, imagePublicId, inStock, featured })
      .returning();

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Products POST error:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
