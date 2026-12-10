'use client';

import type { Product } from '@/data/catalog';

interface ProductBottleArtProps {
  product: Product;
  compact?: boolean;
}

export function ProductBottleArt({ product, compact = false }: ProductBottleArtProps) {
  const isTub = product.form === 'tub';
  const heightClass = compact ? 'h-20 w-20' : 'h-44 w-44';

  return (
    <div
      className={`relative flex items-center justify-center select-none ${heightClass}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-4 rounded-full opacity-15 blur-2xl"
        style={{ backgroundColor: product.accent }}
      />
      {isTub ? (
        <svg viewBox="0 0 180 180" className="relative h-full w-full drop-shadow-sm">
          {/* Lid */}
          <rect x="34" y="20" width="112" height="22" rx="7" fill="#18181B" />
          <rect x="42" y="25" width="96" height="4" rx="2" fill="#3F3F46" />
          {/* Neck */}
          <rect x="40" y="42" width="100" height="8" fill="#27272A" />
          {/* Body */}
          <rect x="28" y="48" width="124" height="114" rx="14" fill="#14161A" />
          {/* Accent Band */}
          <rect x="28" y="68" width="124" height="58" fill="#FFFFFF" />
          <rect x="28" y="68" width="124" height="12" fill={product.accent} />
          {/* GNC Mark */}
          <text
            x="40"
            y="98"
            fill="#D91E2A"
            fontSize="17"
            fontWeight="900"
            letterSpacing="0.06em"
          >
            GNC
          </text>
          <text x="86" y="96" fill="#71717A" fontSize="7" fontWeight="700">
            LIVE WELL
          </text>
          <text x="40" y="114" fill="#111317" fontSize="8.5" fontWeight="700">
            {product.sku}
          </text>
          {/* Bottom highlight */}
          <rect x="40" y="142" width="44" height="6" rx="3" fill={product.accent} opacity="0.85" />
          <rect x="92" y="142" width="48" height="6" rx="3" fill="#27272A" />
        </svg>
      ) : (
        <svg viewBox="0 0 180 180" className="relative h-full w-full drop-shadow-sm">
          {/* Cap */}
          <rect x="56" y="16" width="68" height="22" rx="6" fill="#18181B" />
          <rect x="64" y="21" width="52" height="4" rx="2" fill="#3F3F46" />
          {/* Shoulder */}
          <path d="M58 38 H122 L134 56 H46 Z" fill="#F4F4F5" stroke="#E4E4E7" strokeWidth="1.5" />
          {/* Bottle Body */}
          <rect
            x="44"
            y="54"
            width="92"
            height="108"
            rx="14"
            fill="#FFFFFF"
            stroke="#E4E4E7"
            strokeWidth="1.5"
          />
          {/* Label */}
          <rect x="45" y="68" width="90" height="74" fill="#FAFAFA" />
          <rect x="45" y="68" width="90" height="14" fill={product.accent} />
          {/* GNC Mark */}
          <text
            x="55"
            y="102"
            fill="#D91E2A"
            fontSize="16"
            fontWeight="900"
            letterSpacing="0.06em"
          >
            GNC
          </text>
          <text x="98" y="100" fill="#71717A" fontSize="6.5" fontWeight="700">
            LIVE WELL
          </text>
          <rect x="55" y="112" width="68" height="5" rx="2.5" fill="#18181B" opacity="0.85" />
          <rect x="55" y="122" width="46" height="4" rx="2" fill="#A1A1AA" />
          <text x="55" y="136" fill={product.accent} fontSize="7.5" fontWeight="700">
            {product.sku}
          </text>
        </svg>
      )}
    </div>
  );
}
