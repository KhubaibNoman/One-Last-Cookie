import { getBakeryCatalog } from '@/lib/catalog';
import MenuCatalog from '@/components/MenuCatalog';

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolvedParams = await searchParams;
  const currentCategory = resolvedParams?.category;
  const allProducts = await getBakeryCatalog();

  return (
    <div className="min-h-screen bg-[#F9F5EE]">
      {/* Editorial Header */}
      <div className="bg-[#1C1008] py-24 sm:py-28 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C9A96E_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-[#C9A96E] text-xs tracking-[0.45em] uppercase mb-4">
            Curated Bakery Catalog
          </p>
          <h1 className="font-display text-5xl sm:text-7xl text-[#F9F5EE] font-light mb-4">
            Our Complete <em className="text-[#C9A96E] italic font-serif">Menu</em>
          </h1>
          <p className="text-[#8B7355] text-sm sm:text-base max-w-lg mx-auto">
            Every cookie is sold on its own, or packed fresh as a Box of 6 and a Box of 12. Cakes and pastries are baked the same morning.
          </p>
        </div>
      </div>

      {/* Interactive Catalog with live search & dietary filters */}
      <MenuCatalog
        initialProducts={allProducts}
        defaultCategory={currentCategory}
      />
    </div>
  );
}
