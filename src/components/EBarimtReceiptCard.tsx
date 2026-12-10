'use client';

import { Printer, ReceiptText } from 'lucide-react';
import type { Locale } from '@/data/brand';
import type { EBarimtReceipt } from '@/lib/ebarimt';
import { formatMNT } from '@/lib/erxes';

interface EBarimtReceiptCardProps {
  receipt: EBarimtReceipt;
  locale: Locale;
}

export function EBarimtReceiptCard({ receipt, locale }: EBarimtReceiptCardProps) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-300 bg-[#FAFAFA] p-5 font-mono text-xs text-zinc-800">
      <div className="flex items-start justify-between border-b border-dashed border-zinc-300 pb-3">
        <div>
          <div className="flex items-center gap-1.5 font-sans text-sm font-extrabold text-zinc-950">
            <ReceiptText className="h-4 w-4 text-[#D91E2A]" />
            eBarimt · GNC Live Well Mongolia
          </div>
          <p className="mt-1 text-[11px] text-zinc-500">{receipt.issuedAt}</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-sans text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
        >
          <Printer className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Хэвлэх' : 'Print'}
        </button>
      </div>

      <div className="mt-3 space-y-1.5 border-b border-dashed border-zinc-300 pb-3">
        <div className="flex justify-between gap-2">
          <span className="text-zinc-500">ДДТД:</span>
          <span className="font-bold">{receipt.ddtd}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-zinc-500">
            {locale === 'mn' ? 'Төрөл:' : 'Type:'}
          </span>
          <span className="font-semibold">
            {receipt.recipientType === 'individual'
              ? locale === 'mn'
                ? 'Хувь хүн'
                : 'Individual'
              : `${receipt.orgName} (${receipt.orgTin})`}
          </span>
        </div>
        {receipt.lottery && (
          <div className="flex justify-between gap-2">
            <span className="text-zinc-500">
              {locale === 'mn' ? 'Сугалаа:' : 'Lottery:'}
            </span>
            <span className="font-extrabold text-[#D91E2A]">{receipt.lottery}</span>
          </div>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <div className="flex justify-between">
          <span className="text-zinc-500">
            {locale === 'mn' ? 'Барааны дүн:' : 'Subtotal:'}
          </span>
          <span className="tabular-nums">{formatMNT(receipt.subtotalMnt)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">
            {locale === 'mn' ? 'Хүргэлт:' : 'Delivery:'}
          </span>
          <span className="tabular-nums">{formatMNT(receipt.deliveryFeeMnt)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">
            {locale === 'mn' ? 'НӨАТ (10%):' : 'VAT (10%):'}
          </span>
          <span className="tabular-nums">{formatMNT(receipt.vatMnt)}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-zinc-200 pt-2 font-sans text-sm font-extrabold text-zinc-950">
          <span>{locale === 'mn' ? 'Нийт төлсөн:' : 'Total Paid:'}</span>
          <span className="tabular-nums">{formatMNT(receipt.totalMnt)}</span>
        </div>
      </div>
    </div>
  );
}
