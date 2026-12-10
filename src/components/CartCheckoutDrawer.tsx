'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type { Locale } from '@/data/brand';
import type { Product } from '@/data/catalog';
import {
  calculateDeliveryFee,
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  type OrderStatusKey,
} from '@/data/delivery';
import {
  buildEBarimtReceipt,
  isValidMongolianTin,
  type EBarimtReceipt,
  type EBarimtSelection,
} from '@/lib/ebarimt';
import { formatMNT } from '@/lib/erxes';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { EBarimtSelector } from '@/components/EBarimtSelector';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';
import { ProductBottleArt } from '@/components/ProductBottleArt';
import { QPayPanel } from '@/components/QPayPanel';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CompletedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  zoneId: string;
  bankName: string;
  status: OrderStatusKey;
  receipt: EBarimtReceipt;
}

interface CartCheckoutDrawerProps {
  open: boolean;
  locale: Locale;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOrderCompleted: (order: CompletedOrder) => void;
}

type CheckoutStep = 'cart' | 'details' | 'qpay' | 'receipt';

const STEPS: { key: CheckoutStep; mn: string; en: string }[] = [
  { key: 'cart', mn: 'Сагс', en: 'Basket' },
  { key: 'details', mn: 'Хүргэлт', en: 'Delivery' },
  { key: 'qpay', mn: 'QPay', en: 'QPay' },
  { key: 'receipt', mn: 'Баримт', en: 'Receipt' },
];

export function CartCheckoutDrawer({
  open,
  locale,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderCompleted,
}: CartCheckoutDrawerProps) {
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [zoneId, setZoneId] = useState<string>(DELIVERY_ZONES[0].id);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [ebarimt, setEbarimt] = useState<EBarimtSelection>({
    type: 'individual',
    orgTin: '',
    orgName: '',
  });
  const [invoiceId, setInvoiceId] = useState('GNC-20261210-1001');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  if (!open) return null;

  const subtotalMnt = items.reduce(
    (sum, item) => sum + item.product.priceMnt * item.quantity,
    0,
  );
  const deliveryFeeMnt =
    items.length > 0 ? calculateDeliveryFee(zoneId, subtotalMnt) : 0;
  const totalMnt = subtotalMnt + deliveryFeeMnt;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_MNT - subtotalMnt);
  const totalCount = items.reduce((s, i) => s + i.quantity, 0);
  const currentStepIdx = STEPS.findIndex((s) => s.key === step);

  const isDetailsValid =
    customerName.trim().length >= 2 &&
    phone.trim().length >= 8 &&
    (zoneId === 'store-pickup' || address.trim().length >= 5) &&
    (ebarimt.type === 'individual' || isValidMongolianTin(ebarimt.orgTin));

  const proceedToQPay = () => {
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    setInvoiceId(`GNC-20261210-${suffix}`);
    setStep('qpay');
  };

  const handlePaymentConfirmed = (bankName: string) => {
    const receipt = buildEBarimtReceipt({
      orderNumber: invoiceId,
      selection: ebarimt,
      subtotalMnt,
      deliveryFeeMnt,
    });

    const order: CompletedOrder = {
      orderNumber: invoiceId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address:
        zoneId === 'store-pickup'
          ? locale === 'mn'
            ? 'Салбараас өөрөө авах'
            : 'Flagship Store Pickup'
          : address.trim(),
      zoneId,
      bankName,
      status: 'paid',
      receipt,
    };

    setCompletedOrder(order);
    onOrderCompleted(order);
    onClearCart();
    setStep('receipt');
  };

  const resetAndClose = () => {
    if (step === 'receipt') {
      setStep('cart');
      setCompletedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111317]/60 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <aside
        className="animate-slide-in-right flex h-full w-full max-w-lg flex-col bg-[#F2F3F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Matching GNC Dark Header */}
        <div className="bg-[#111317] px-6 pt-5 pb-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {step !== 'cart' && step !== 'receipt' ? (
                <button
                  type="button"
                  onClick={() => setStep(step === 'qpay' ? 'details' : 'cart')}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
                  aria-label="Go back"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              ) : (
                <span className="flex h-7 items-center rounded-lg bg-[#D91E2A] px-2 text-xs font-black tracking-wider text-white">
                  GNC
                </span>
              )}
              <h3 className="text-base font-extrabold tracking-tight text-white">
                {step === 'cart' &&
                  (locale === 'mn'
                    ? `Миний сагс (${totalCount})`
                    : `Your Basket (${totalCount})`)}
                {step === 'details' &&
                  (locale === 'mn' ? 'Хүргэлт & eBarimt' : 'Delivery & eBarimt')}
                {step === 'qpay' &&
                  (locale === 'mn' ? 'QPay төлбөр' : 'QPay Payment')}
                {step === 'receipt' &&
                  (locale === 'mn' ? 'Захиалга баталгаажлаа' : 'Order Confirmed')}
              </h3>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close basket"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-zinc-300 transition hover:bg-[#D91E2A] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Step Indicator */}
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {STEPS.map((item, idx) => {
              const active = idx <= currentStepIdx;
              return (
                <div key={item.key} className="space-y-1">
                  <div
                    className={`h-1 rounded-full transition-all ${
                      active ? 'bg-[#D91E2A]' : 'bg-white/15'
                    }`}
                  />
                  <div
                    className={`text-[10px] font-bold ${
                      active ? 'text-white' : 'text-zinc-500'
                    }`}
                  >
                    {idx + 1}. {locale === 'mn' ? item.mn : item.en}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F2F3F5] text-zinc-400">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <p className="mt-4 text-base font-extrabold text-zinc-950">
                    {locale === 'mn' ? 'Таны сагс хоосон байна' : 'Your basket is empty'}
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-zinc-500">
                    {locale === 'mn'
                      ? 'Бүтээгдэхүүнээс сонгон сагсанд нэмнэ үү.'
                      : 'Add authentic GNC products to get started.'}
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-5 rounded-xl bg-[#111317] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#D91E2A]"
                  >
                    {locale === 'mn' ? 'Дэлгүүр үзэх' : 'Continue Shopping'}
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {/* Free delivery bar */}
                  <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-zinc-800">
                      <span className="inline-flex items-center gap-2">
                        <Truck className="h-4 w-4 text-[#D91E2A]" />
                        {remainingForFree === 0
                          ? locale === 'mn'
                            ? 'Энгийн хүргэлт ҮНЭГҮЙ боллоо'
                            : 'Free standard delivery unlocked'
                          : locale === 'mn'
                            ? `Үнэгүй хүргэлтэд ${formatMNT(remainingForFree)} дутуу`
                            : `${formatMNT(remainingForFree)} away from free delivery`}
                      </span>
                      <span className="tabular-nums text-[#D91E2A]">
                        {Math.min(
                          100,
                          Math.round((subtotalMnt / FREE_DELIVERY_THRESHOLD_MNT) * 100),
                        )}
                        %
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
                      <div
                        className="h-full rounded-full bg-[#D91E2A] transition-all duration-300"
                        style={{
                          width: `${Math.min(
                            100,
                            (subtotalMnt / FREE_DELIVERY_THRESHOLD_MNT) * 100,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Line items */}
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-2xs"
                    >
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-zinc-100 bg-white p-1.5">
                        <ProductBottleArt product={product} compact />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="line-clamp-2 text-sm font-extrabold leading-snug text-zinc-950">
                            {locale === 'mn' ? product.nameMn : product.name}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-red-50 hover:text-[#D91E2A]"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-0.5 text-xs text-zinc-500">
                          {formatMNT(product.priceMnt)} × {quantity}
                        </div>
                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="text-sm font-extrabold tabular-nums text-zinc-950">
                            {formatMNT(product.priceMnt * quantity)}
                          </span>
                          <div className="flex items-center rounded-xl border border-zinc-200 bg-[#F2F3F5] p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-700 transition hover:bg-white hover:text-zinc-950"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-extrabold tabular-nums text-zinc-950">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-700 transition hover:bg-white hover:text-zinc-950"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'details' && (
            <div className="space-y-5">
              {/* Contact */}
              <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4">
                <h4 className="text-sm font-extrabold text-zinc-950">
                  {locale === 'mn' ? 'Хүлээн авагчийн мэдээлэл' : 'Contact Details'}
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-600">
                      {locale === 'mn' ? 'Нэр *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={locale === 'mn' ? 'Бат-Эрдэнэ' : 'Gan-Ochir'}
                      className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D91E2A]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-600">
                      {locale === 'mn' ? 'Утасны дугаар *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9911-XXXX"
                      className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D91E2A]"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Zones */}
              <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4">
                <h4 className="text-sm font-extrabold text-zinc-950">
                  {locale === 'mn' ? 'Хүргэлтийн бүс ба төлбөр' : 'Delivery Zone & Fee'}
                </h4>
                <div className="space-y-2">
                  {DELIVERY_ZONES.map((zone) => {
                    const effectiveFee = calculateDeliveryFee(zone.id, subtotalMnt);
                    const active = zoneId === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setZoneId(zone.id)}
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3 text-left transition ${
                          active
                            ? 'border-[#D91E2A] bg-red-50/40'
                            : 'border-zinc-200 bg-white hover:border-zinc-400'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold text-zinc-950">
                            {zone.name[locale]}
                          </div>
                          <div className="mt-0.5 text-xs text-zinc-500">
                            {zone.districts[locale]}
                          </div>
                          <div className="mt-1 text-[11px] font-semibold text-zinc-700">
                            {zone.eta[locale]}
                          </div>
                        </div>
                        <div className="shrink-0 text-right text-sm font-extrabold tabular-nums text-zinc-950">
                          {effectiveFee === 0
                            ? locale === 'mn'
                              ? 'Үнэгүй'
                              : 'Free'
                            : formatMNT(effectiveFee)}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {zoneId !== 'store-pickup' && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-600">
                      {locale === 'mn' ? 'Хүргэлтийн дэлгэрэнгүй хаяг *' : 'Delivery Address *'}
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={
                        locale === 'mn'
                          ? 'Дүүрэг, хороо, байр, орцны код, давхар...'
                          : 'District, khoroo, building, entrance code...'
                      }
                      className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#D91E2A]"
                    />
                  </div>
                )}
              </div>

              {/* eBarimt */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                <EBarimtSelector value={ebarimt} locale={locale} onChange={setEbarimt} />
              </div>
            </div>
          )}

          {step === 'qpay' && (
            <div className="rounded-2xl border border-zinc-200 bg-white p-4">
              <QPayPanel
                invoiceId={invoiceId}
                amountMnt={totalMnt}
                locale={locale}
                onPaymentConfirmed={handlePaymentConfirmed}
              />
            </div>
          )}

          {step === 'receipt' && completedOrder && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#111317] p-5 text-center text-white">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#D91E2A]" />
                <h4 className="mt-2 text-lg font-extrabold">
                  {locale === 'mn'
                    ? 'Захиалга амжилттай баталгаажлаа!'
                    : 'Order Confirmed!'}
                </h4>
                <p className="mt-1 text-xs text-zinc-400">
                  {completedOrder.orderNumber} · {completedOrder.bankName}
                </p>
              </div>

              <OrderStatusTracker currentStatus={completedOrder.status} locale={locale} />
              <EBarimtReceiptCard receipt={completedOrder.receipt} locale={locale} />
            </div>
          )}
        </div>

        {/* Footer */}
        {step === 'cart' && items.length > 0 && (
          <div className="border-t border-zinc-200 bg-white px-6 py-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="font-semibold text-zinc-500">
                {locale === 'mn' ? 'Нийт дүн' : 'Subtotal'}
              </span>
              <span className="text-xl font-extrabold tabular-nums text-zinc-950">
                {formatMNT(subtotalMnt)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep('details')}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D91E2A] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#B31520]"
            >
              {locale === 'mn' ? 'Захиалга үргэлжлүүлэх' : 'Proceed to Checkout'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 'details' && (
          <div className="border-t border-zinc-200 bg-white px-6 py-4">
            <div className="mb-3 space-y-1 text-xs">
              <div className="flex justify-between text-zinc-500">
                <span>{locale === 'mn' ? 'Барааны дүн' : 'Subtotal'}</span>
                <span className="tabular-nums">{formatMNT(subtotalMnt)}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>{locale === 'mn' ? 'Хүргэлт' : 'Delivery'}</span>
                <span className="tabular-nums">
                  {deliveryFeeMnt === 0
                    ? locale === 'mn'
                      ? 'Үнэгүй'
                      : 'Free'
                    : formatMNT(deliveryFeeMnt)}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-100 pt-2 text-base font-extrabold text-zinc-950">
                <span>{locale === 'mn' ? 'Нийт төлөх' : 'Total'}</span>
                <span className="tabular-nums">{formatMNT(totalMnt)}</span>
              </div>
            </div>
            <button
              type="button"
              disabled={!isDetailsValid}
              onClick={proceedToQPay}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D91E2A] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#B31520] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {locale === 'mn' ? 'QPay төлбөр рүү шилжих' : 'Continue to QPay'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 'receipt' && (
          <div className="border-t border-zinc-200 bg-white px-6 py-4">
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full rounded-xl bg-[#111317] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D91E2A]"
            >
              {locale === 'mn' ? 'Дэлгүүр рүү буцах' : 'Continue Shopping'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
