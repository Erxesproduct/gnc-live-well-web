'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Globe,
  Home,
  Menu,
  PackageSearch,
  Percent,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, totalItems, orders, openCart, openOrderTracker } =
    useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      href: '/',
      label: locale === 'mn' ? 'Нүүр' : 'Home',
      icon: Home,
      active: pathname === '/',
      accent: false,
    },
    {
      href: '/products',
      label: locale === 'mn' ? 'Бүтээгдэхүүн' : 'Products',
      active: pathname === '/products',
      accent: false,
    },
    {
      href: '/products?category=sports',
      label: locale === 'mn' ? 'Уураг & Спорт' : 'Protein',
      active: false,
      accent: false,
    },
    {
      href: '/products?category=multivitamins',
      label: locale === 'mn' ? 'Витамин' : 'Vitamins',
      active: false,
      accent: false,
    },
    {
      href: '/products?category=collagen',
      label: locale === 'mn' ? 'Коллаген' : 'Collagen',
      active: false,
      accent: false,
    },
    {
      href: '/products?sale=true',
      label: locale === 'mn' ? 'Хямдрал' : 'Sale',
      icon: Percent,
      active: false,
      accent: true,
    },
    {
      href: '/about',
      label: locale === 'mn' ? 'Бидний тухай' : 'About Us',
      active: pathname === '/about',
      accent: false,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 items-center rounded-xl bg-[#D91E2A] px-3 text-base font-black tracking-wider text-white">
            GNC
          </span>
          <span className="hidden text-sm font-extrabold tracking-tight text-zinc-950 sm:inline">
            LIVE WELL
          </span>
        </Link>

        {/* Primary Nav + Product Shortcuts */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  item.accent
                    ? 'bg-red-50 text-[#D91E2A] hover:bg-[#D91E2A] hover:text-white'
                    : item.active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openOrderTracker}
            aria-label="Order tracker"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
          >
            <PackageSearch className="h-4 w-4" />
            {orders.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D91E2A] px-1 text-[10px] font-bold text-white">
                {orders.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-zinc-200 px-2.5 text-xs font-bold text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
          >
            <Globe className="h-3.5 w-3.5" />
            {locale === 'mn' ? 'EN' : 'МН'}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex h-9 items-center gap-2 rounded-xl bg-[#111317] px-3.5 text-sm font-bold text-white transition hover:bg-[#D91E2A]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {locale === 'mn' ? 'Сагс' : 'Cart'}
            </span>
            {totalItems > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D91E2A] px-1.5 text-xs font-extrabold text-white">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 text-zinc-700 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  item.accent
                    ? 'bg-red-50 text-[#D91E2A]'
                    : item.active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-700 hover:bg-zinc-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
