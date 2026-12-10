'use client';

import { Suspense, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Percent, Search } from 'lucide-react';
import {
  CATEGORIES,
  getDiscountPercent,
  PRODUCTS,
  type CategoryId,
} from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

function ProductsContent() {
  const { locale } = useStore();
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = (searchParams.get('category') as CategoryId) || 'all';
  const validCategory = CATEGORIES.some((c) => c.id === initialCategory)
    ? initialCategory
    : 'all';
  const saleOnly = searchParams.get('sale') === 'true';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured',
  );

  const updateQuery = (nextCategory: CategoryId, nextSale: boolean) => {
    const params = new URLSearchParams();
    if (nextCategory !== 'all') params.set('category', nextCategory);
    if (nextSale) params.set('sale', 'true');
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : '/products', { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = validCategory === 'all' || p.category === validCategory;
      const matchesSale = !saleOnly || getDiscountPercent(p) !== null;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.nameMn.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.mn.toLowerCase().includes(q) ||
        p.description.en.toLowerCase().includes(q);
      return matchesCat && matchesSale && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [validCategory, saleOnly, searchQuery, sortBy]);

  return (
    <main className="mx-auto max-w-[1480px] px-5 py-10 sm:px-8 lg:px-10">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">
            {saleOnly
              ? locale === 'mn'
                ? 'Хямдралтай бүтээгдэхүүн'
                : 'Discounted Products'
              : locale === 'mn'
                ? 'Бүтээгдэхүүний каталог'
                : 'Products Catalog'}
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {filteredProducts.length}{' '}
            {locale === 'mn' ? 'бүтээгдэхүүн олдлоо' : 'products available'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex min-w-56 flex-1 items-center rounded-xl border border-zinc-200 bg-[#F7F7F5] px-3.5 py-2 focus-within:border-[#D91E2A] focus-within:bg-white">
            <Search className="h-4 w-4 text-zinc-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                locale === 'mn'
                  ? 'Нэр, ангилал, орцоор хайх...'
                  : 'Search products...'
              }
              className="ml-2 w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            aria-label="Sort products"
            className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-sm font-semibold text-zinc-700 outline-none focus:border-[#D91E2A]"
          >
            <option value="featured">
              {locale === 'mn' ? 'Эрэмбэ: Онцлох' : 'Sort: Featured'}
            </option>
            <option value="price-asc">
              {locale === 'mn' ? 'Үнэ: Багаас их рүү' : 'Price: Low to High'}
            </option>
            <option value="price-desc">
              {locale === 'mn' ? 'Үнэ: Ихээс бага руу' : 'Price: High to Low'}
            </option>
          </select>
        </div>
      </div>

      {/* Category & Sale Filter Pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => updateQuery(validCategory, !saleOnly)}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
            saleOnly
              ? 'bg-[#D91E2A] text-white'
              : 'border border-red-200 bg-red-50 text-[#D91E2A] hover:bg-red-100'
          }`}
        >
          <Percent className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Зөвхөн хямдралтай' : 'Sale Only'}
        </button>

        {CATEGORIES.map((category) => {
          const active = validCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => updateQuery(category.id, saleOnly)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-zinc-950 text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
              }`}
            >
              {category.name[locale]}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-zinc-200 bg-[#F7F7F5] py-16 text-center">
          <p className="text-base font-bold text-zinc-900">
            {locale === 'mn'
              ? 'Тохирох бүтээгдэхүүн олдсонгүй.'
              : 'No matching products found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              updateQuery('all', false);
            }}
            className="mt-4 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-bold text-white hover:bg-[#D91E2A]"
          >
            {locale === 'mn' ? 'Шүүлтүүр цэвэрлэх' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-zinc-500">
          Loading products...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
