'use client';

import { Plus, Star } from 'lucide-react';
import { getDiscountPercent, type Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';
import { ProductBottleArt } from '@/components/ProductBottleArt';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { locale, addToCart, openProduct } = useStore();
  const discount = getDiscountPercent(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xs transition duration-300 hover:-translate-y-1.5 hover:border-zinc-900/30 hover:shadow-xl">
      <button
        type="button"
        onClick={() => openProduct(product)}
        className="relative flex items-center justify-center bg-white p-6 pb-4 text-left"
      >
        {discount ? (
          <span className="absolute top-3.5 left-3.5 z-10 rounded-full bg-[#D91E2A] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-xs">
            -{discount}%
          </span>
        ) : product.badge ? (
          <span className="absolute top-3.5 left-3.5 z-10 rounded-full bg-[#111317] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
            {product.badge[locale]}
          </span>
        ) : null}
        <ProductBottleArt product={product} />
      </button>

      <div className="flex flex-1 flex-col justify-between border-t border-zinc-100 bg-zinc-50/50 p-5">
        <div>
          <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-400">
            <span>{product.servings}</span>
            <span className="inline-flex items-center gap-1 text-zinc-700">
              <Star className="h-3 w-3 fill-[#D91E2A] text-[#D91E2A]" />
              {product.rating}
            </span>
          </div>
          <button
            type="button"
            onClick={() => openProduct(product)}
            className="mt-1.5 text-left text-base font-extrabold leading-snug text-zinc-950 transition group-hover:text-[#D91E2A]"
          >
            {locale === 'mn' ? product.nameMn : product.name}
          </button>
          <p className="mt-1 text-xs text-zinc-500">{product.subtitle[locale]}</p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-zinc-200/70 pt-4">
          <div>
            <div className="text-lg font-extrabold tabular-nums text-zinc-950">
              {formatMNT(product.priceMnt)}
            </div>
            {product.compareAtMnt && (
              <div className="text-xs tabular-nums text-zinc-400 line-through">
                {formatMNT(product.compareAtMnt)}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#D91E2A]"
          >
            <Plus className="h-3.5 w-3.5" />
            {locale === 'mn' ? 'Сагслах' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
