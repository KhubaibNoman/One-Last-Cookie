import { db, isDatabaseConfigured } from '@/lib/db';
import { products, categories } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { BakeryProduct, INITIAL_PRODUCTS, expandCookieBoxes } from '@/lib/initial-products';

function mapDatabaseProduct(product: {
  id: string;
  name: string;
  slug: string;
  price: string;
  basePrice?: string | null;
  salePrice?: string | null;
  description: string | null;
  imageUrl: string | null;
  inStock: boolean;
  featured: boolean;
  category: string | null;
  categorySlug: string | null;
}): BakeryProduct {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    basePrice: product.basePrice || undefined,
    salePrice: product.salePrice || undefined,
    description: product.description || '',
    imageUrl: product.imageUrl || '/bakery/bakery-1.jpg',
    inStock: product.inStock,
    featured: product.featured,
    category: product.category || 'Bakery',
    categorySlug: product.categorySlug || 'bakery',
    ingredients: ['Butter', 'Flour', 'Sugar'],
    tasteNotes: 'Artisanal bake.',
  };
}

export async function getBakeryCatalog(): Promise<BakeryProduct[]> {
  if (!isDatabaseConfigured) {
    return expandCookieBoxes(INITIAL_PRODUCTS);
  }

  try {
    const result = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        price: products.price,
        basePrice: products.basePrice,
        salePrice: products.salePrice,
        imageUrl: products.imageUrl,
        description: products.description,
        inStock: products.inStock,
        featured: products.featured,
        category: categories.name,
        categorySlug: categories.slug,
      })
      .from(products)
      .leftJoin(categories, eq(products.categoryId, categories.id));

    if (result && result.length > 0) {
      return expandCookieBoxes(result.map(mapDatabaseProduct));
    }
  } catch {
    // Fall back to the curated catalog when the database is unavailable.
  }

  return expandCookieBoxes(INITIAL_PRODUCTS);
}
