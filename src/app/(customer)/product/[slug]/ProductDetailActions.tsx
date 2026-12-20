'use client';

import { useState } from 'react';
import { useCart } from '@/lib/store';
import { toast } from '@/components/ui/toast';
import { formatPrice } from '@/lib/utils';
import { ShoppingBag, Plus, Minus, Check, Package } from 'lucide-react';
import { BakeryProduct, CookiePackOption } from '@/lib/initial-products';

interface ProductDetailActionsProps {
  product: BakeryProduct;
  packOptions?: CookiePackOption[];
}

export default function ProductDetailActions({ product, packOptions = [] }: ProductDetailActionsProps) {
  const [selectedSlug, setSelectedSlug] = useState(product.slug);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCart((s) => s.addItem);

  const selectedOption = packOptions.find((opt) => opt.slug === selectedSlug);

  const rawPrice = selectedOption ? selectedOption.price : product.price;
  const rawBasePrice = selectedOption ? selectedOption.basePrice : product.basePrice;
  const rawSalePrice = selectedOption ? selectedOption.salePrice : product.salePrice;

  const hasSale = Boolean(
    rawSalePrice &&
      parseFloat(rawSalePrice) > 0 &&
      parseFloat(rawSalePrice) < parseFloat(rawBasePrice || rawPrice)
  );
  const activePrice = hasSale ? rawSalePrice! : rawPrice;
  const originalPrice = rawBasePrice || rawPrice;

  const itemId = selectedOption ? selectedOption.id : product.id;
  const itemName = selectedOption ? selectedOption.name : product.name;
  const itemImage = selectedOption ? selectedOption.imageUrl : product.imageUrl;

  const handleAdd = () => {
    addItem(
      {
        id: itemId,
        name: itemName,
        price: parseFloat(activePrice),
        imageUrl: itemImage,
      },
      qty
    );
    toast(`${qty} × ${itemName} added to basket`);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Dynamic Price Readout (Updates immediately with Box / Pack selection) */}
      <div>
        {hasSale ? (
          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="line-through text-2xl text-[#8B7355]/70 font-light font-display">
              {formatPrice(originalPrice)}
            </span>
            <span className="font-display text-4xl text-[#9E6B1F] font-bold">
              {formatPrice(activePrice)}
            </span>
            <span className="bg-[#C9A96E] text-[#1C1008] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Sale ({Math.round((1 - parseFloat(activePrice) / parseFloat(originalPrice)) * 100)}% OFF)
            </span>
          </div>
        ) : (
          <p className="font-display text-4xl text-[#9E6B1F] font-bold">
            {formatPrice(activePrice)}
          </p>
        )}
      </div>

      {/* Box Size Selector for Cookies */}
      {packOptions.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs tracking-widest uppercase font-semibold text-[#1C1008] flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5 text-[#C9A96E]" />
            Select Box / Pack Size
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {packOptions.map((opt) => {
              const isSelected = opt.slug === (selectedOption?.slug ?? product.slug);
              return (
                <button
                  key={opt.slug}
                  type="button"
                  onClick={() => setSelectedSlug(opt.slug)}
                  className={`p-3 text-left rounded-sm border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1C1008] text-[#FAF8F5] border-[#1C1008] shadow-md'
                      : 'bg-white text-[#1C1008] border-[#C9A96E]/35 hover:border-[#C9A96E]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {opt.label}
                    </span>
                    <span
                      className={`font-display text-base font-bold ${
                        isSelected ? 'text-[#C9A96E]' : 'text-[#9E6B1F]'
                      }`}
                    >
                      {formatPrice(opt.price)}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      isSelected ? 'text-[#E8D5B0]/75' : 'text-[#8B7355]'
                    }`}
                  >
                    {opt.sublabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        {/* Quantity selector */}
        <div className="flex items-center border border-[#C9A96E]/40 bg-white">
          <button
            type="button"
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="p-3 text-[#8B7355] hover:text-[#1C1008] transition-colors cursor-pointer"
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-12 text-center font-medium text-sm text-[#1C1008]">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty(qty + 1)}
            className="p-3 text-[#8B7355] hover:text-[#1C1008] transition-colors cursor-pointer"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Add to cart button */}
        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 bg-[#1C1008] text-[#F9F5EE] py-3.5 px-8 text-xs tracking-widest uppercase font-semibold hover:bg-[#C9A96E] hover:text-[#1C1008] transition-all flex items-center justify-center gap-3 shadow-md cursor-pointer"
        >
          {added ? (
            <>
              <Check className="w-4 h-4 text-green-400" />
              Added to Basket
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              Add to Basket — {formatPrice(parseFloat(activePrice) * qty)}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
