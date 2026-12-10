'use client';

import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Megaphone,
  Percent,
  Radio,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, getDiscountPercent, PRODUCTS } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const { locale } = useStore();

  const discountedProducts = PRODUCTS.filter(
    (p) => getDiscountPercent(p) !== null,
  ).slice(0, 4);

  const featuredProducts = PRODUCTS.filter(
    (p) => getDiscountPercent(p) === null,
  ).slice(0, 4);

  return (
    <main>
      {/* Clean Hero */}
      <section className="bg-[#F7F7F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              {locale === 'mn' ? (
                <>
                  Эрүүл амьдралын <span className="text-[#D91E2A]">шинжлэх ухаанч</span> сонголт.
                </>
              ) : (
                <>
                  Live Well with <span className="text-[#D91E2A]">Science-Backed</span> Nutrition.
                </>
              )}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
              {locale === 'mn'
                ? 'АНУ-ын GNC брэндийн баталгаат аминдэм, уураг, коллаген болон ургамлын хандыг QPay & eBarimt-тай шууд захиалаарай.'
                : 'Authentic US-imported GNC vitamins, protein, collagen, and herbal formulas with instant QPay checkout and eBarimt receipts.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D91E2A] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#B31520]"
              >
                {locale === 'mn' ? 'Бүх бүтээгдэхүүн үзэх' : 'Browse All Products'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?sale=true"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3.5 text-sm font-bold text-zinc-900 transition hover:border-zinc-900"
              >
                <Percent className="h-4 w-4 text-[#D91E2A]" />
                {locale === 'mn' ? 'Хямдралтай бараа' : 'Shop Discounted Items'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Broadcast & Promo Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-50 text-[#D91E2A]">
              <Radio className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
              {locale === 'mn' ? 'Мэдээлэл & Нэвтрүүлэг' : 'Broadcasts & Highlights'}
            </h2>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {BRAND.broadcasts.map((item, idx) => {
            const isPrimary = idx === 0;
            const cardClass = isPrimary
              ? 'flex flex-col justify-between rounded-3xl bg-[#111317] p-6 text-white'
              : 'flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-950';

            return (
              <div key={item.id} className={cardClass}>
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide uppercase ${
                      isPrimary
                        ? 'bg-[#D91E2A] text-white'
                        : 'bg-zinc-100 text-zinc-700'
                    }`}
                  >
                    <Megaphone className="h-3 w-3" />
                    {item.tag[locale]}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold leading-snug">
                    {item.title[locale]}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isPrimary ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {item.summary[locale]}
                  </p>
                </div>

                <div className="mt-6">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D91E2A] hover:underline"
                    >
                      {item.cta[locale]}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1.5 text-sm font-bold hover:underline ${
                        isPrimary ? 'text-white' : 'text-[#D91E2A]'
                      }`}
                    >
                      {item.cta[locale]}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Discounted Items Section */}
      <section className="border-y border-zinc-200 bg-[#F7F7F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold tracking-wider text-[#D91E2A] uppercase">
                <Percent className="h-3.5 w-3.5" />
                {locale === 'mn' ? 'Хязгаартай хямдрал' : 'Limited-Time Savings'}
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                {locale === 'mn' ? 'Хямдралтай бүтээгдэхүүн' : 'Discounted Items'}
              </h2>
            </div>
            <Link
              href="/products?sale=true"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D91E2A] hover:underline"
            >
              {locale === 'mn' ? 'Бүх хямдралыг үзэх' : 'View all sale items'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {discountedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Shortcuts */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950">
            {locale === 'mn' ? 'Ангиллаар сонгох' : 'Shop by Category'}
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-bold text-zinc-700 hover:text-[#D91E2A]"
          >
            {locale === 'mn' ? 'Бүгдийг үзэх' : 'All products'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.filter((c) => c.id !== 'all').map((category) => {
            const count = PRODUCTS.filter((p) => p.category === category.id).length;
            return (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
                className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-5 py-4 transition hover:border-[#D91E2A] hover:shadow-sm"
              >
                <div>
                  <div className="text-sm font-extrabold text-zinc-950 group-hover:text-[#D91E2A]">
                    {category.name[locale]}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500">
                    {count} {locale === 'mn' ? 'бүтээгдэхүүн' : 'items'}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-[#D91E2A]" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950">
            {locale === 'mn' ? 'Онцлох бүтээгдэхүүн' : 'Popular Picks'}
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white transition hover:bg-[#D91E2A]"
          >
            {locale === 'mn'
              ? `Бүх ${PRODUCTS.length} бүтээгдэхүүн үзэх`
              : `Explore All ${PRODUCTS.length} Products`}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
