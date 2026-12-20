export interface BakeryProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  basePrice?: string;
  salePrice?: string;
  category: string;
  categorySlug: string;
  imageUrl: string;
  inStock: boolean;
  featured: boolean;
  ingredients?: string[];
  tasteNotes?: string;
  cookieFamilySlug?: string;
  boxSize?: number;
}

export interface CookieBoxTier {
  count: 6 | 10 | 12;
  label: string;
  category: string;
  categorySlug: string;
  price: string;
}

export const COOKIE_BOX_TIERS: CookieBoxTier[] = [
  {
    count: 6,
    label: 'Box of 6',
    category: 'Box of 6',
    categorySlug: 'box-of-6',
    price: '749',
  },
  {
    count: 10,
    label: 'Box of 10',
    category: 'Box of 10',
    categorySlug: 'box-of-10',
    price: '999',
  },
  {
    count: 12,
    label: 'Box of 12',
    category: 'Box of 12',
    categorySlug: 'box-of-12',
    price: '1099',
  },
];

export const BASE_PRODUCTS: BakeryProduct[] = [
  {
    id: 'prod-1',
    name: 'Classic Chocolate Chip Cookies',
    slug: 'chocolate-chip-cookies',
    description: 'Freshly baked, soft, chewy, and irresistible. Made with homemade goodness, pure creamery butter, and rich Belgian chocolate chunks.',
    price: '550',
    basePrice: '650',
    salePrice: '550',
    category: 'Cookies',
    categorySlug: 'cookies',
    imageUrl: '/bakery/classic-chocolate-chip.jpg',
    inStock: true,
    featured: true,
    ingredients: ['Premium Belgian Chocolate', 'Creamery Butter', 'Golden Brown Sugar', 'Farm Eggs', 'Maldon Salt'],
    tasteNotes: 'Soft, chewy, and loaded with molten chocolate. Small bites, big happiness.',
    cookieFamilySlug: 'chocolate-chip-cookies',
  },
  {
    id: 'prod-2',
    name: 'Lemon Zest Coconut Cake',
    slug: 'lemon-zest-coconut-cake',
    description: 'A slice of sunshine — ultra-moist sponge infused with fresh organic lemon zest and topped with fragrant toasted coconut flakes.',
    price: '950',
    basePrice: '950',
    category: 'Cakes',
    categorySlug: 'cakes',
    imageUrl: '/bakery/bakery-2.jpg',
    inStock: true,
    featured: true,
    ingredients: ['Fresh Lemon Zest', 'Pure Coconut Shavings', 'Almond Flour', 'Organic Cane Sugar', 'Sweet Cream Butter'],
    tasteNotes: 'Bright citrus aroma, delicate coconut texture, melt-in-mouth crumb.',
  },
  {
    id: 'prod-3',
    name: 'Red Velvet White Chocolate Cookies',
    slug: 'red-velvet-cookies',
    description: 'Vibrant crimson cookies rich in cocoa, dotted with creamy Swiss white chocolate chips and dusted with sweet powdered snow.',
    price: '650',
    basePrice: '750',
    salePrice: '650',
    category: 'Cookies',
    categorySlug: 'cookies',
    imageUrl: '/bakery/bakery-6.jpg',
    inStock: true,
    featured: true,
    ingredients: ['Valrhona Cocoa', 'Swiss White Chocolate', 'Buttermilk', 'Tahitian Vanilla', 'Confectioners Sugar'],
    tasteNotes: 'Deep cocoa warmth with velvety sweet white chocolate balance.',
    cookieFamilySlug: 'red-velvet-cookies',
  },
  {
    id: 'prod-4',
    name: 'Orange Zest Bites',
    slug: 'orange-zest-bites',
    description: 'A burst of Mediterranean sunshine in every bite. Soft, crumbly squares steeped in Valencia orange zest with subtle dark chocolate base.',
    price: '850',
    basePrice: '850',
    category: 'Pastries',
    categorySlug: 'pastries',
    imageUrl: '/bakery/bakery-5.jpg',
    inStock: true,
    featured: false,
    ingredients: ['Valencia Orange Zest', 'Organic Semolina', 'Dark Chocolate Base', 'Wildflower Honey', 'Pure Butter'],
    tasteNotes: 'Tangy citrus sweetness, toasted base notes, delicate crumb.',
  },
  {
    id: 'prod-8',
    name: 'Double Chocolate Cookies',
    slug: 'double-chocolate-cookies',
    description: 'Soft, fudgy, and irresistible. Deep dark cocoa indulgence loaded with molten Belgian chocolate pockets and dusted with confectioners sugar.',
    price: '650',
    basePrice: '750',
    salePrice: '650',
    category: 'Cookies',
    categorySlug: 'cookies',
    imageUrl: '/bakery/double-chocolate-cookies.jpg',
    inStock: true,
    featured: false,
    ingredients: ['Deep Dutch Cocoa', 'Belgian Dark Chocolate', 'European Butter', 'Brown Sugar', 'Vanilla Bean'],
    tasteNotes: 'Soft, fudgy interior with intense chocolate depth. A little bite of pure happiness.',
    cookieFamilySlug: 'double-chocolate-cookies',
  },
];

export function isBaseCookie(product: Pick<BakeryProduct, 'slug' | 'categorySlug' | 'boxSize'>): boolean {
  return product.categorySlug === 'cookies' && !product.boxSize && !/-box-of-\d+$/.test(product.slug);
}

export function buildCookieBoxProduct(cookie: BakeryProduct, tier: CookieBoxTier): BakeryProduct {
  return {
    id: `${cookie.id}-box-${tier.count}`,
    name: `${cookie.name} — ${tier.label}`,
    slug: `${cookie.slug}-box-of-${tier.count}`,
    description: `${tier.label} of our ${cookie.name}. ${cookie.description} Baked fresh to order and sealed in protective artisanal packaging.`,
    price: tier.price,
    basePrice: tier.price,
    category: tier.category,
    categorySlug: tier.categorySlug,
    imageUrl: cookie.imageUrl,
    inStock: cookie.inStock,
    featured: false,
    ingredients: cookie.ingredients,
    tasteNotes: cookie.tasteNotes,
    cookieFamilySlug: cookie.slug,
    boxSize: tier.count,
  };
}

const COOKIE_BOX_PRODUCTS: BakeryProduct[] = BASE_PRODUCTS.filter(isBaseCookie).flatMap((cookie) =>
  COOKIE_BOX_TIERS.map((tier) => buildCookieBoxProduct(cookie, tier))
);

/** Adds a Box of 6, Box of 10, and Box of 12 for every cookie that does not already have them. */
export function expandCookieBoxes(products: BakeryProduct[]): BakeryProduct[] {
  const slugs = new Set(products.map((product) => product.slug));
  const generated = products.filter(isBaseCookie).flatMap((cookie) =>
    COOKIE_BOX_TIERS.filter((tier) => !slugs.has(`${cookie.slug}-box-of-${tier.count}`)).map((tier) =>
      buildCookieBoxProduct(cookie, tier)
    )
  );

  return generated.length > 0 ? [...products, ...generated] : products;
}

export const INITIAL_PRODUCTS: BakeryProduct[] = [
  ...BASE_PRODUCTS,
  ...COOKIE_BOX_PRODUCTS,
];

export interface CookiePackOption {
  id: string;
  slug: string;
  name: string;
  label: string;
  sublabel: string;
  price: string;
  basePrice?: string;
  salePrice?: string;
  imageUrl: string;
}

export function getCookiePackOptions(
  product: BakeryProduct,
  catalog: BakeryProduct[] = INITIAL_PRODUCTS
): CookiePackOption[] {
  const familySlug =
    product.cookieFamilySlug ||
    (isBaseCookie(product) ? product.slug : undefined);

  if (!familySlug) return [];

  const baseCookie =
    catalog.find((p) => p.slug === familySlug && !p.boxSize) ||
    BASE_PRODUCTS.find((p) => p.slug === familySlug);
  if (!baseCookie) return [];

  const boxes = COOKIE_BOX_TIERS.map(
    (tier) =>
      catalog.find((p) => p.slug === `${familySlug}-box-of-${tier.count}`) ||
      buildCookieBoxProduct(baseCookie, tier)
  );

  return [
    {
      id: baseCookie.id,
      slug: baseCookie.slug,
      name: baseCookie.name,
      label: 'Standard Pack',
      sublabel: 'Signature tasting portion',
      price: baseCookie.salePrice || baseCookie.price,
      basePrice: baseCookie.basePrice,
      salePrice: baseCookie.salePrice,
      imageUrl: baseCookie.imageUrl,
    },
    ...boxes.map((b) => ({
      id: b.id,
      slug: b.slug,
      name: b.name,
      label: `Box of ${b.boxSize}`,
      sublabel: `${b.boxSize} freshly baked cookies`,
      price: b.price,
      basePrice: b.basePrice,
      imageUrl: b.imageUrl,
    })),
  ];
}
