'use client';

import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  PackageSearch,
  Plus,
  QrCode,
  ReceiptText,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { BRAND, type Locale } from '@/data/brand';
import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from '@/data/catalog';
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD_MNT } from '@/data/delivery';
import { formatMNT } from '@/lib/erxes';
import {
  CartCheckoutDrawer,
  type CartItem,
  type CompletedOrder,
} from '@/components/CartCheckoutDrawer';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';
import { ProductBottleArt } from '@/components/ProductBottleArt';
import { ProductModal } from '@/components/ProductModal';

export function StorefrontApp() {
  const [locale, setLocale] = useState<Locale>('mn');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orders, setOrders] = useState<CompletedOrder[]>([]);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.nameMn.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.mn.toLowerCase().includes(q) ||
        p.description.en.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item,
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setToastMessage(
      locale === 'mn'
        ? `${product.nameMn} сагсанд нэмэгдлээ`
        : `${product.name} added to cart`,
    );
    setTimeout(() => setToastMessage(null), 2600);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  return (
    <div className="min-h-screen bg-white text-[#111317]">
      {/* Announcement Bar */}
      <div className="bg-[#111317] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-2 font-medium text-zinc-200">
            <Truck className="h-3.5 w-3.5 text-[#D91E2A]" />
            <span>
              {locale === 'mn'
                ? `${formatMNT(FREE_DELIVERY_THRESHOLD_MNT)}-с дээш захиалга УБ хотод ҮНЭГҮЙ хүргэнэ · QPay & eBarimt`
                : `Free Ulaanbaatar delivery over ${formatMNT(FREE_DELIVERY_THRESHOLD_MNT)} · QPay & eBarimt Ready`}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTrackerOpen(true)}
              className="inline-flex items-center gap-1 font-semibold text-zinc-200 transition hover:text-white"
            >
              <PackageSearch className="h-3.5 w-3.5" />
              {locale === 'mn' ? 'Захиалга шалгах' : 'Track Order'}
              {orders.length > 0 && (
                <span className="rounded-full bg-[#D91E2A] px-1.5 text-[10px] font-bold">
                  {orders.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setLocale((prev) => (prev === 'mn' ? 'en' : 'mn'))}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-bold text-white transition hover:bg-white/20"
            >
              <Globe className="h-3 w-3" />
              {locale === 'mn' ? 'EN' : 'МН'}
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5">
            <div className="flex h-10 items-center rounded-xl bg-[#D91E2A] px-3 text-lg font-black tracking-wider text-white">
              GNC
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-tight text-zinc-950">
                LIVE WELL
              </div>
              <div className="text-[11px] font-semibold text-zinc-500">
                Mongolia Official
              </div>
            </div>
          </a>

          {/* Desktop Search */}
          <div className="hidden max-w-md flex-1 items-center rounded-xl border border-zinc-200 bg-[#F7F7F5] px-3.5 py-2 focus-within:border-[#D91E2A] focus-within:bg-white md:flex">
            <Search className="h-4 w-4 text-zinc-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                locale === 'mn'
                  ? 'Аминдэм, уураг, коллаген, D3 хайх...'
                  : 'Search vitamins, whey, collagen, D3...'
              }
              className="ml-2.5 w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
            />
          </div>

          {/* Nav + Cart */}
          <div className="flex items-center gap-2 sm:gap-4">
            <nav className="hidden items-center gap-5 text-sm font-semibold text-zinc-700 lg:flex">
              <a href="#catalog" className="hover:text-[#D91E2A]">
                {locale === 'mn' ? 'Бүтээгдэхүүн' : 'Catalog'}
              </a>
              <a href="#delivery" className="hover:text-[#D91E2A]">
                {locale === 'mn' ? 'Хүргэлт' : 'Delivery'}
              </a>
              <a href="#stores" className="hover:text-[#D91E2A]">
                {locale === 'mn' ? 'Салбарууд' : 'Stores'}
              </a>
              <a href="#community" className="hover:text-[#D91E2A]">
                {locale === 'mn' ? 'Сошиал' : 'Community'}
              </a>
            </nav>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-xl bg-[#111317] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#D91E2A]"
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
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden bg-[#F7F7F5]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-bold text-[#D91E2A] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5" />
              {locale === 'mn'
                ? 'АНУ-ын №1 аминдэм, хүнсний нэмэлтийн брэнд Монголд'
                : 'America’s Trusted Nutrition Brand · Official Mongolia Store'}
            </div>

            <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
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

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              {locale === 'mn'
                ? 'Клиник судалгаагаар баталгаажсан өдөр тутмын олон аминдэм, спорт уураг, Омега-3 болон коллагенийг QPay төлбөр, автомат eBarimt баримттайгаар шууд захиалаарай.'
                : 'Shop clinically studied multivitamins, whey protein, Triple Strength Fish Oil, and collagen—complete with instant QPay checkout, eBarimt tax receipts, and same-day Ulaanbaatar delivery.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D91E2A] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#B31520]"
              >
                {locale === 'mn' ? 'Бүтээгдэхүүн үзэх' : 'Shop All Products'}
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  handleAddToCart(PRODUCTS[8], 1);
                  setCartOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3.5 text-sm font-bold text-zinc-900 transition hover:border-zinc-900"
              >
                <QrCode className="h-4 w-4 text-[#D91E2A]" />
                {locale === 'mn' ? 'Туршилтын захиалга хийх' : 'Try Demo Checkout'}
              </button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-200 pt-6 sm:max-w-lg">
              <div>
                <div className="text-xl font-extrabold text-zinc-950">90+</div>
                <div className="text-xs text-zinc-500">
                  {locale === 'mn' ? 'Жилийн туршлага' : 'Years of Science'}
                </div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-zinc-950">QPay</div>
                <div className="text-xs text-zinc-500">
                  {locale === 'mn' ? 'Шуурхай төлбөр' : 'Instant Bank QR'}
                </div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-zinc-950">eBarimt</div>
                <div className="text-xs text-zinc-500">
                  {locale === 'mn' ? 'Автомат НӨАТ баримт' : 'Auto Tax Receipt'}
                </div>
              </div>
            </div>
          </div>

          {/* Featured Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-[#D91E2A]">
                  {locale === 'mn' ? 'Онцлох багц · Бестселлер' : 'Featured Best Sellers'}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  GMP Certified
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                {[PRODUCTS[0], PRODUCTS[2]].map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col items-center rounded-2xl bg-[#F7F7F5] p-4 text-center"
                  >
                    <ProductBottleArt product={item} compact />
                    <div className="mt-3 line-clamp-2 text-xs font-bold text-zinc-900">
                      {locale === 'mn' ? item.nameMn : item.name}
                    </div>
                    <div className="mt-1 text-sm font-extrabold tabular-nums text-[#D91E2A]">
                      {formatMNT(item.priceMnt)}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item, 1)}
                      className="mt-3 inline-flex items-center gap-1 rounded-lg bg-zinc-950 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#D91E2A]"
                    >
                      <Plus className="h-3 w-3" />
                      {locale === 'mn' ? 'Нэмэх' : 'Add'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-zinc-950 px-4 py-3 text-xs text-white">
                <div className="flex items-center gap-2">
                  <ReceiptText className="h-4 w-4 text-[#D91E2A]" />
                  <span>
                    {locale === 'mn'
                      ? 'Хувь хүн ба Байгууллагын eBarimt баримттай'
                      : 'Individual & Corporate eBarimt Supported'}
                  </span>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              {locale === 'mn' ? 'Бүтээгдэхүүний каталог' : 'Shop by Category'}
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              {locale === 'mn'
                ? 'АНУ-ын GNC үйлдвэрээс шууд нийлүүлсэн баталгаат бүтээгдэхүүнүүд'
                : 'Authentic GNC Live Well formulas stocked in Ulaanbaatar'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Mobile search */}
            <div className="flex flex-1 items-center rounded-xl border border-zinc-200 bg-[#F7F7F5] px-3 py-2 md:hidden">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={locale === 'mn' ? 'Хайх...' : 'Search...'}
                className="ml-2 w-full bg-transparent text-sm outline-none"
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

        {/* Category Pills */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-[#D91E2A] text-white shadow-xs'
                    : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                }`}
              >
                {category.name[locale]}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(product)}
                className="relative flex flex-col items-center justify-center bg-[#F7F7F5] p-6 text-left"
              >
                {product.badge && (
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-zinc-950 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
                    {product.badge[locale]}
                  </span>
                )}
                <ProductBottleArt product={product} />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-400">
                    <span>{product.sku}</span>
                    <span className="inline-flex items-center gap-1 text-amber-600">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {product.rating}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="mt-1.5 text-left text-base font-extrabold leading-snug text-zinc-950 transition group-hover:text-[#D91E2A]"
                  >
                    {locale === 'mn' ? product.nameMn : product.name}
                  </button>
                  <p className="mt-1 text-xs text-zinc-500">
                    {product.subtitle[locale]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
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
                    onClick={() => handleAddToCart(product, 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#D91E2A]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {locale === 'mn' ? 'Сагслах' : 'Add'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Delivery Zones & Payment Info */}
      <section id="delivery" className="border-y border-zinc-200 bg-[#F7F7F5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              {locale === 'mn'
                ? 'Улаанбаатар хотын хүргэлтийн бүс ба тариф'
                : 'Ulaanbaatar Delivery Zones & Rates'}
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              {locale === 'mn'
                ? `${formatMNT(FREE_DELIVERY_THRESHOLD_MNT)}-с дээш захиалгад А болон Б бүсийн хүргэлт үнэгүй.`
                : `Free standard delivery across Zone A & Zone B on orders over ${formatMNT(FREE_DELIVERY_THRESHOLD_MNT)}.`}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_ZONES.map((zone) => (
              <div
                key={zone.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-zinc-950">
                      {zone.name[locale]}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                    {zone.districts[locale]}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <Clock className="h-3.5 w-3.5" />
                    {zone.eta[locale]}
                  </span>
                  <span className="text-base font-extrabold tabular-nums text-zinc-950">
                    {zone.feeMnt === 0
                      ? locale === 'mn'
                        ? 'Үнэгүй'
                        : 'Free'
                      : formatMNT(zone.feeMnt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Stores & Official Socials */}
      <section id="stores" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950">
              {locale === 'mn' ? 'GNC Live Well салбарууд' : 'GNC Live Well Flagship Stores'}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {BRAND.stores.map((store) => (
                <div
                  key={store.name.en}
                  className="rounded-2xl border border-zinc-200 bg-white p-4"
                >
                  <MapPin className="h-5 w-5 text-[#D91E2A]" />
                  <h3 className="mt-3 text-sm font-extrabold text-zinc-950">
                    {store.name[locale]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                    {store.address[locale]}
                  </p>
                  <p className="mt-3 text-xs font-bold text-zinc-700">
                    {store.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div id="community" className="lg:col-span-5">
            <div className="rounded-3xl bg-[#111317] p-7 text-white">
              <span className="text-xs font-bold tracking-wider text-[#D91E2A] uppercase">
                {locale === 'mn' ? 'Албан ёсны сувгууд' : 'Official Channels'}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
                {locale === 'mn'
                  ? 'GNC Mongolia-тай хамт эрүүл амьдарцгаая'
                  : 'Connect with GNC Live Well'}
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                {locale === 'mn'
                  ? 'Урамшуулал, шинэ бүтээгдэхүүн болон хоол тэжээлийн зөвлөгөөг албан ёсны хуудсуудаас авна уу.'
                  : 'Follow our official channels for wellness tips, new arrivals, and exclusive Mongolia promotions.'}
              </p>

              <div className="mt-6 space-y-2.5">
                {BRAND.social.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-[#D91E2A] hover:bg-white/10"
                  >
                    <div>
                      <span className="font-bold">{channel.label}</span>
                      <span className="ml-2 text-xs text-zinc-400">
                        {channel.handle}
                      </span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-zinc-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2 font-semibold text-zinc-800">
            <span className="rounded bg-[#D91E2A] px-2 py-0.5 text-[11px] font-black text-white">
              GNC
            </span>
            <span>© {new Date().getFullYear()} GNC Live Well Mongolia</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {BRAND.social.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-zinc-600 hover:text-[#D91E2A]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-bold text-white shadow-xl">
          {toastMessage}
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        locale={locale}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart & Checkout Drawer */}
      <CartCheckoutDrawer
        open={cartOpen}
        locale={locale}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOrderCompleted={(order) => setOrders((prev) => [order, ...prev])}
      />

      {/* Order Tracker Modal */}
      {trackerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setTrackerOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <h3 className="text-base font-extrabold text-zinc-950">
                {locale === 'mn' ? 'Миний захиалгууд' : 'Recent Orders'}
              </h3>
              <button
                type="button"
                onClick={() => setTrackerOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="py-10 text-center text-sm text-zinc-500">
                {locale === 'mn'
                  ? 'Одоогоор баталгаажсан захиалга алга байна. Сагсанд бүтээгдэхүүн нэмж туршилтын захиалга хийгээрэй.'
                  : 'No orders placed yet. Add any product to your cart to test the QPay & eBarimt checkout flow.'}
              </div>
            ) : (
              <div className="mt-4 space-y-5">
                {orders.map((order) => (
                  <div key={order.orderNumber} className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-zinc-600">
                      <span>{order.orderNumber}</span>
                      <span>{order.customerName}</span>
                    </div>
                    <OrderStatusTracker currentStatus={order.status} locale={locale} />
                    <EBarimtReceiptCard receipt={order.receipt} locale={locale} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
