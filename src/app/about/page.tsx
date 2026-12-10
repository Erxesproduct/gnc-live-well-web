'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD_MNT } from '@/data/delivery';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export default function AboutPage() {
  const { locale } = useStore();

  return (
    <main>
      {/* Hero */}
      <section className="hero-mesh py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold tracking-wider text-red-400 uppercase">
              {locale === 'mn' ? 'Бидний тухай · 1935 оноос хойш' : 'About Us · Est. 1935'}
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {locale === 'mn'
                ? 'GNC Live Well Mongolia — Эрүүл амьдралын найдвартай түнш'
                : 'GNC Live Well Mongolia — Trusted Science-Backed Nutrition'}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {locale === 'mn'
                ? '1935 онд АНУ-ын Питтсбург хотод байгуулагдсан GNC нь дэлхий даяар эрүүл мэндийн хүнсний нэмэлт, аминдэм, спорт уургийн салбарт тэргүүлэгч брэнд юм. Бид Монголын хэрэглэгчдэд АНУ-аас албан ёсны зөвшөөрөлтэй, чанарын хатуу хяналттай бүтээгдэхүүнийг шууд хүргэж байна.'
                : 'Founded in 1935 in Pittsburgh, USA, GNC is a global leader in vitamins, supplements, and sports nutrition. GNC Live Well Mongolia brings 100% authentic, GMP-certified US formulas directly to customers across Ulaanbaatar and Mongolia.'}
            </p>
          </div>
        </div>
      </section>

      {/* Core Standards */}
      <section className="mx-auto max-w-[1480px] px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6">
            <ShieldCheck className="h-7 w-7 text-[#D91E2A]" />
            <h2 className="mt-4 text-lg font-extrabold text-zinc-950">
              {locale === 'mn' ? '100% Албан ёсны импорт' : '100% Official US Imports'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {locale === 'mn'
                ? 'Бүх бүтээгдэхүүн GNC-ийн үйлдвэрээс шууд нийлүүлэгдэж, гаалийн болон лабораторийн баталгаажуулалттай худалдаалагддаг.'
                : 'Every bottle is sourced directly from authorized GNC supply lines with full quality verification.'}
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6">
            <Award className="h-7 w-7 text-[#D91E2A]" />
            <h2 className="mt-4 text-lg font-extrabold text-zinc-950">
              {locale === 'mn' ? '150+ шатны чанарын шалгалт' : '150+ Quality Checks'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {locale === 'mn'
                ? 'GMP стандарт, клиник судалгаатай найрлага, цэвэршилт болон тунгийн нарийвчлалыг бүрэн хангасан.'
                : 'Formulated under strict GMP standards with clinically studied dosages and purity testing.'}
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6">
            <Truck className="h-7 w-7 text-[#D91E2A]" />
            <h2 className="mt-4 text-lg font-extrabold text-zinc-950">
              {locale === 'mn' ? 'Хурдан хүргэлт & QPay / eBarimt' : 'Fast Delivery & QPay / eBarimt'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {locale === 'mn'
                ? `${formatMNT(FREE_DELIVERY_THRESHOLD_MNT)}-с дээш захиалга УБ хотод үнэгүй хүргэгдэх ба хувь хүн, байгууллагын eBarimt автоматаар олгоно.`
                : `Free standard delivery in Ulaanbaatar over ${formatMNT(FREE_DELIVERY_THRESHOLD_MNT)} with instant QPay and eBarimt receipts.`}
            </p>
          </div>
        </div>
      </section>

      {/* Delivery Zones */}
      <section className="border-y border-zinc-200 bg-white py-14">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950">
            {locale === 'mn' ? 'Хүргэлтийн бүс ба тариф' : 'Delivery Zones & Fees'}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_ZONES.map((zone) => (
              <div
                key={zone.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <div>
                  <h3 className="text-sm font-extrabold text-zinc-950">
                    {zone.name[locale]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                    {zone.districts[locale]}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <Clock className="h-3.5 w-3.5" />
                    {zone.eta[locale]}
                  </span>
                  <span className="text-sm font-extrabold tabular-nums text-zinc-950">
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

      {/* Flagship Stores & Contact */}
      <section className="mx-auto max-w-[1480px] px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950">
              {locale === 'mn' ? 'Салбар дэлгүүрүүдийн хаяг' : 'Flagship Store Locations'}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {BRAND.stores.map((store) => (
                <div
                  key={store.code}
                  className="rounded-2xl border border-zinc-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <MapPin className="h-5 w-5 text-[#D91E2A]" />
                    <span className="rounded bg-zinc-100 px-2 py-0.5 text-[11px] font-bold text-zinc-600">
                      {store.code}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-zinc-950">
                    {store.name[locale]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                    {store.address[locale]}
                  </p>
                  <p className="mt-3 text-xs font-bold text-zinc-700">{store.hours}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#111317] p-7 text-white">
              <h2 className="text-xl font-extrabold">
                {locale === 'mn' ? 'Холбоо барих' : 'Contact & Official Channels'}
              </h2>
              <div className="mt-5 space-y-3 text-sm">
                <a
                  href={`tel:${BRAND.phone}`}
                  className="flex items-center gap-2.5 text-zinc-200 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#D91E2A]" />
                  {BRAND.phone}
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-2.5 text-zinc-200 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#D91E2A]" />
                  {BRAND.email}
                </a>
              </div>

              <div className="mt-6 space-y-2">
                {BRAND.social.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#D91E2A]"
                  >
                    <span>
                      {channel.label}{' '}
                      <span className="text-xs text-zinc-400">{channel.handle}</span>
                    </span>
                    <ExternalLink className="h-4 w-4 text-zinc-400" />
                  </a>
                ))}
              </div>

              <Link
                href="/products"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D91E2A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#B31520]"
              >
                {locale === 'mn' ? 'Дэлгүүр рүү орох' : 'Shop Now'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
