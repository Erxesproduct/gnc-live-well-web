'use client';

import Link from 'next/link';
import { Clock, ExternalLink, Mail, MapPin, Phone, QrCode, ReceiptText } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';

export function SiteFooter() {
  const { locale, openOrderTracker } = useStore();

  return (
    <footer className="bg-[#111317] text-zinc-300">
      <div className="mx-auto max-w-[1480px] px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 items-center rounded-xl bg-[#D91E2A] px-3 text-base font-black tracking-wider text-white">
                GNC
              </span>
              <span className="text-sm font-extrabold tracking-tight text-white">
                LIVE WELL MONGOLIA
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              {locale === 'mn'
                ? 'АНУ-ын GNC брэндийн албан ёсны дистрибьютор. Баталгаат аминдэм, уураг, коллаген болон өдөр тутмын эрүүл мэндийн нэмэлт тэжээл.'
                : 'Official GNC Live Well distributor in Mongolia. Authentic US-imported vitamins, protein, collagen, and daily nutrition.'}
            </p>

            <div className="mt-5 space-y-2 text-sm">
              <a
                href={`tel:${BRAND.phone}`}
                className="flex items-center gap-2 text-zinc-300 hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#D91E2A]" />
                {BRAND.phone}
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2 text-zinc-300 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#D91E2A]" />
                {BRAND.email}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {BRAND.social.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#D91E2A] hover:bg-[#D91E2A]"
                >
                  {s.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              {locale === 'mn' ? 'Цэс' : 'Navigation'}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  {locale === 'mn' ? 'Нүүр хуудас' : 'Home'}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white">
                  {locale === 'mn' ? 'Бүх бүтээгдэхүүн' : 'All Products'}
                </Link>
              </li>
              <li>
                <Link href="/products?sale=true" className="text-red-400 hover:text-red-300">
                  {locale === 'mn' ? 'Хямдралтай бараа' : 'Discounted Items'}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  {locale === 'mn' ? 'Бидний тухай' : 'About Us'}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openOrderTracker}
                  className="hover:text-white"
                >
                  {locale === 'mn' ? 'Захиалга шалгах' : 'Track Order'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Product Shortcuts */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              {locale === 'mn' ? 'Ангилал' : 'Categories'}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="hover:text-white"
                  >
                    {cat.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Flagship Branches */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              {locale === 'mn' ? 'Салбар дэлгүүрүүд' : 'Flagship Stores'}
            </h4>
            <ul className="mt-4 space-y-3.5 text-xs">
              {BRAND.stores.map((store) => (
                <li key={store.code} className="space-y-0.5">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D91E2A]" />
                    {store.name[locale]} ({store.code})
                  </div>
                  <p className="pl-5 text-zinc-400">{store.address[locale]}</p>
                  <div className="flex items-center gap-1 pl-5 text-zinc-500">
                    <Clock className="h-3 w-3" />
                    {store.hours}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <div>
            © {new Date().getFullYear()} GNC Live Well Mongolia.{' '}
            {locale === 'mn' ? 'Бүх эрх хуулиар хамгаалагдсан.' : 'All rights reserved.'}
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-semibold text-zinc-300">
              <QrCode className="h-3.5 w-3.5 text-[#D91E2A]" />
              QPay
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-semibold text-zinc-300">
              <ReceiptText className="h-3.5 w-3.5 text-emerald-400" />
              eBarimt
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
