'use client';

import { useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, Star, X } from 'lucide-react';
import type { Locale } from '@/data/brand';
import type { Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';
import { ProductBottleArt } from '@/components/ProductBottleArt';

interface ProductModalProps {
  product: Product | null;
  locale: Locale;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export function ProductModal({
  product,
  locale,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-3xl bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-zinc-600 shadow-sm transition hover:bg-zinc-100 hover:text-zinc-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center justify-center bg-[#F7F7F5] p-8">
          <ProductBottleArt product={product} />
          <div className="mt-4 flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-xs">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            {locale === 'mn' ? 'АНУ-аас албан ёсоор импортолсон' : '100% Authentic US Import'}
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#D91E2A] uppercase">
              <span>{product.sku}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-amber-600">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating} ({product.reviews})
              </span>
            </div>

            <h3 className="mt-2 text-xl font-extrabold tracking-tight text-zinc-900">
              {locale === 'mn' ? product.nameMn : product.name}
            </h3>
            <p className="mt-1 text-sm text-zinc-500">{product.subtitle[locale]}</p>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold tabular-nums text-zinc-950">
                {formatMNT(product.priceMnt)}
              </span>
              {product.compareAtMnt && (
                <span className="text-sm tabular-nums text-zinc-400 line-through">
                  {formatMNT(product.compareAtMnt)}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              {product.description[locale]}
            </p>

            <ul className="mt-5 space-y-2">
              {product.benefits[locale].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm text-zinc-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-zinc-100 pt-5">
            <div className="flex items-center rounded-xl border border-zinc-200 bg-zinc-50">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                className="flex h-11 w-10 items-center justify-center text-zinc-600 hover:text-zinc-950"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((prev) => prev + 1)}
                className="flex h-11 w-10 items-center justify-center text-zinc-600 hover:text-zinc-950"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, qty);
                onClose();
              }}
              className="flex-1 rounded-xl bg-[#D91E2A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#B31520]"
            >
              {locale === 'mn'
                ? `Сагсанд нэмэх · ${formatMNT(product.priceMnt * qty)}`
                : `Add to Cart · ${formatMNT(product.priceMnt * qty)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
