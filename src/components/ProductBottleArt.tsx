'use client';

import { useState } from 'react';
import type { Product } from '@/data/catalog';

interface ProductBottleArtProps {
  product: Product;
  compact?: boolean;
}

export function ProductBottleArt({ product, compact = false }: ProductBottleArtProps) {
  const [failed, setFailed] = useState(false);
  const sizeClass = compact ? 'h-16 w-16' : 'h-48 w-full';

  if (failed || !product.imageUrl) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl bg-zinc-100 text-xs font-extrabold text-zinc-400 ${sizeClass}`}
      >
        GNC · {product.sku}
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center ${sizeClass}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.imageUrl}
        alt={product.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain drop-shadow-sm transition duration-300 group-hover:scale-105"
      />
    </div>
  );
}
