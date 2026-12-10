'use client';

import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Megaphone,
  Percent,
  Plus,
  QrCode,
  Radio,
  ReceiptText,
  Truck,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { getDiscountPercent, PRODUCTS } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

const MARQUEE_ITEMS = [
  'GNC LIVE WELL MONGOLIA',
  'EST. 1935 · PITTSBURGH USA',
  '100% AUTHENTIC US IMPORTS',
  'QPAY INSTANT CHECKOUT',
  'EBARIMT TAX RECEIPT',
  'FREE DELIVERY OVER 150,000₮',
];

export default function HomePage() {
  const { locale, addToCart, openProduct } = useStore();

  const heroProducts = [PRODUCTS[0], PRODUCTS[3], PRODUCTS[14]];

  const discountedProducts = PRODUCTS.filter(
    (p) => getDiscountPercent(p) !== null,
  ).slice(0, 4);

  const featuredProducts = PRODUCTS.filter(
    (p) => getDiscountPercent(p) === null,
  ).slice(0, 4);

  return (
    <main>
      {/* Full-bleed Rich 2-Column Hero with Subtle Pattern & Floating Glow */}
      <section className="hero-mesh relative overflow-hidden text-white">
        {/* Subtle animated crimson ambient glow */}
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-[#D91E2A]/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[4%] h-[320px] w-[320px] rounded-full bg-[#D91E2A]/12 blur-[100px]"
        />

        <div className="relative mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-10 lg:py-20">
          {/* Left Copy */}
          <div className="animate-fade-up lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-bold tracking-wider text-zinc-200 uppercase">
              <span className="h-2 w-2 rounded-full bg-[#D91E2A]" />
              GNC LIVE WELL MONGOLIA · EST. 1935
            </span>

            <h1 className="mt-5 text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl">
              {locale === 'mn' ? (
                <>
                  Эрүүл амьдралын{' '}
                  <span className="text-[#D91E2A]">шинжлэх ухаанч</span> сонголт.
                </>
              ) : (
                <>
                  Live Well with{' '}
                  <span className="text-[#D91E2A]">Science-Backed</span> Nutrition.
                </>
              )}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {locale === 'mn'
                ? 'АНУ-ын GNC брэндийн баталгаат аминдэм, уураг, коллаген болон ургамлын хандыг QPay & eBarimt-тай шууд захиалаарай.'
                : 'Authentic US-imported GNC vitamins, protein, collagen, and herbal formulas with instant QPay checkout and eBarimt receipts.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D91E2A] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/40 transition duration-200 hover:-translate-y-0.5 hover:bg-[#B31520]"
              >
                {locale === 'mn' ? 'Бүх бүтээгдэхүүн үзэх' : 'Browse All Products'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?sale=true"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-zinc-950"
              >
                <Percent className="h-4 w-4 text-[#D91E2A]" />
                {locale === 'mn' ? 'Хямдралтай бараа' : 'Shop Discounted Items'}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-xs font-semibold text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <QrCode className="h-4 w-4 text-[#D91E2A]" />
                QPay
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ReceiptText className="h-4 w-4 text-[#D91E2A]" />
                eBarimt
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#D91E2A]" />
                {locale === 'mn' ? 'УБ хотод шуурхай хүргэлт' : 'Same-day UB delivery'}
              </span>
            </div>
          </div>

          {/* Right Visual Product Showcase */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {heroProducts.map((product, index) => {
                const discount = getDiscountPercent(product);
                return (
                  <div
                    key={product.id}
                    style={{ animationDelay: `${index * 90}ms` }}
                    className="animate-fade-up group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-[#D91E2A]/60 hover:bg-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => openProduct(product)}
                      className="relative flex h-44 w-full items-center justify-center rounded-2xl bg-white p-3"
                    >
                      {discount && (
                        <span className="absolute top-2.5 left-2.5 rounded-full bg-[#D91E2A] px-2 py-0.5 text-[10px] font-extrabold text-white">
                          -{discount}%
                        </span>
                      )}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </button>

                    <div className="mt-3.5">
                      <button
                        type="button"
                        onClick={() => openProduct(product)}
                        className="line-clamp-2 text-left text-xs font-bold leading-snug text-white transition hover:text-zinc-300"
                      >
                        {locale === 'mn' ? product.nameMn : product.name}
                      </button>
                      <div className="mt-3 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-extrabold tabular-nums text-white">
                            {formatMNT(product.priceMnt)}
                          </div>
                          {product.compareAtMnt && (
                            <div className="text-[11px] tabular-nums text-zinc-400 line-through">
                              {formatMNT(product.compareAtMnt)}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(product, 1)}
                          aria-label={`Add ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D91E2A] text-white transition hover:bg-white hover:text-zinc-950"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Brand Marquee Ribbon */}
      <div className="overflow-hidden border-y border-zinc-800 bg-[#181B20] py-3 text-xs font-bold tracking-widest text-zinc-300 uppercase">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span key={`${text}-${idx}`} className="inline-flex shrink-0 items-center gap-10">
              <span>{text}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D91E2A]" />
            </span>
          ))}
        </div>
      </div>

      {/* Discounted Items Section */}
      <section className="section-pattern py-14">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-bold text-zinc-900 transition hover:border-[#D91E2A] hover:bg-[#D91E2A] hover:text-white"
            >
              {locale === 'mn' ? 'Бүх хямдралыг үзэх' : 'View all sale items'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {discountedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Picks */}
      <section className="border-y border-zinc-200/80 bg-white py-14">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold tracking-wider text-zinc-400 uppercase">
                {locale === 'mn' ? 'Шилдэг борлуулалт' : 'Top Rated'}
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                {locale === 'mn' ? 'Онцлох бүтээгдэхүүн' : 'Popular Picks'}
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#111317] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#D91E2A]"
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
        </div>
      </section>

      {/* Broadcast & Highlights — Placed at the Bottom */}
      <section className="section-pattern py-14">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#111317] text-[#D91E2A]">
              <Radio className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
              {locale === 'mn' ? 'Мэдээлэл & Нэвтрүүлэг' : 'Broadcasts & Highlights'}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {BRAND.broadcasts.map((item, idx) => {
              const isPrimary = idx === 0;
              const cardClass = isPrimary
                ? 'flex flex-col justify-between rounded-3xl bg-[#111317] p-7 text-white shadow-lg transition duration-300 hover:-translate-y-1'
                : 'flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-7 text-zinc-950 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-zinc-400';

              return (
                <div key={item.id} className={cardClass}>
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide uppercase ${
                        isPrimary
                          ? 'bg-[#D91E2A] text-white'
                          : 'bg-zinc-100 text-zinc-800'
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
        </div>
      </section>
    </main>
  );
}
