'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, QrCode, ShieldCheck, Smartphone } from 'lucide-react';
import type { Locale } from '@/data/brand';
import { formatMNT, getErxesConfig } from '@/lib/erxes';

export const QPAY_BANKS = [
  { id: 'khan', name: 'Khan Bank', color: '#007A3D' },
  { id: 'golomt', name: 'Golomt Bank', color: '#1E3A8A' },
  { id: 'tdb', name: 'TDB Online', color: '#0369A1' },
  { id: 'state', name: 'State Bank', color: '#B45309' },
  { id: 'xac', name: 'XacBank', color: '#D97706' },
  { id: 'mbank', name: 'M Bank', color: '#111317' },
  { id: 'socialpay', name: 'SocialPay', color: '#2563EB' },
  { id: 'most', name: 'Most Money', color: '#DC2626' },
] as const;

interface QPayPanelProps {
  invoiceId: string;
  amountMnt: number;
  locale: Locale;
  onPaymentConfirmed: (bankName: string) => void;
}

/** Deterministic visual QR pattern for invoice preview */
function InvoiceQrSvg({ seed }: { seed: string }) {
  const cells: { x: number; y: number }[] = [];
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
  }

  for (let r = 0; r < 15; r += 1) {
    for (let c = 0; c < 15; c += 1) {
      const inTopLeft = r < 5 && c < 5;
      const inTopRight = r < 5 && c > 9;
      const inBottomLeft = r > 9 && c < 5;
      if (inTopLeft || inTopRight || inBottomLeft) continue;
      if (((r * 17 + c * 13 + hash) % 5) < 2) {
        cells.push({ x: c * 10 + 10, y: r * 10 + 10 });
      }
    }
  }

  return (
    <svg viewBox="0 0 170 170" className="h-44 w-44 rounded-xl bg-white p-2 shadow-inner">
      {/* Finder patterns */}
      {[
        { x: 10, y: 10 },
        { x: 110, y: 10 },
        { x: 10, y: 110 },
      ].map((pos) => (
        <g key={`${pos.x}-${pos.y}`}>
          <rect x={pos.x} y={pos.y} width="50" height="50" rx="6" fill="#111317" />
          <rect x={pos.x + 8} y={pos.y + 8} width="34" height="34" rx="3" fill="#FFFFFF" />
          <rect x={pos.x + 15} y={pos.y + 15} width="20" height="20" rx="2" fill="#111317" />
        </g>
      ))}
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width="8.5"
          height="8.5"
          rx="1.5"
          fill="#111317"
        />
      ))}
    </svg>
  );
}

export function QPayPanel({
  invoiceId,
  amountMnt,
  locale,
  onPaymentConfirmed,
}: QPayPanelProps) {
  const [selectedBank, setSelectedBank] = useState<string>('Khan Bank');
  const [verifying, setVerifying] = useState(false);
  const erxesConfig = getErxesConfig();

  const handleConfirm = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      onPaymentConfirmed(selectedBank);
    }, 650);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-[#F7F7F5] p-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-zinc-700 shadow-xs">
          <QrCode className="h-3.5 w-3.5 text-[#D91E2A]" />
          QPay · {invoiceId}
        </div>

        <div className="mt-4">
          <InvoiceQrSvg seed={`${invoiceId}-${amountMnt}`} />
        </div>

        <p className="mt-4 text-2xl font-extrabold tabular-nums text-zinc-950">
          {formatMNT(amountMnt)}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          {locale === 'mn'
            ? 'Банкны аппликейшнээрээ QR кодыг уншуулж төлбөрөө баталгаажуулна уу.'
            : 'Scan the QR code with any Mongolian banking app to complete payment.'}
        </p>

        {!erxesConfig.isLiveConnected && (
          <div className="mt-3 rounded-lg bg-amber-50 px-3 py-1.5 text-[11px] font-medium text-amber-800">
            {locale === 'mn'
              ? 'Туршилтын горим: erxes 3.0 QPay холболт хийгдсэний дараа бодит нэхэмжлэл үүснэ.'
              : 'Preview mode: connects to live erxes 3.0 QPay once env vars & admin credentials are set.'}
          </div>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
          <Smartphone className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Эсвэл банкны апп сонгох:' : 'Or open directly in your bank app:'}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {QPAY_BANKS.map((bank) => {
            const active = selectedBank === bank.name;
            return (
              <button
                key={bank.id}
                type="button"
                onClick={() => setSelectedBank(bank.name)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? 'border-[#D91E2A] bg-red-50/60 text-zinc-950'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: bank.color }}
                />
                <span className="truncate">{bank.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        disabled={verifying}
        onClick={handleConfirm}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D91E2A] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#B31520] disabled:opacity-60"
      >
        {verifying ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {locale === 'mn' ? 'Төлбөр шалгаж байна...' : 'Verifying QPay payment...'}
          </>
        ) : (
          <>
            <CheckCircle2 className="h-4 w-4" />
            {locale === 'mn'
              ? `QPay төлбөр баталгаажуулах (${selectedBank})`
              : `Confirm QPay Payment (${selectedBank})`}
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-500">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        {locale === 'mn'
          ? 'Төлбөр баталгаажмагц eBarimt баримт автоматаар үүснэ'
          : 'eBarimt tax receipt is generated automatically upon confirmation'}
      </div>
    </div>
  );
}
