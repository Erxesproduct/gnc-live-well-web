'use client';

import { CheckCircle2, Circle, PackageCheck, Truck } from 'lucide-react';
import type { Locale } from '@/data/brand';
import { ORDER_STATUSES, type OrderStatusKey } from '@/data/delivery';

interface OrderStatusTrackerProps {
  currentStatus: OrderStatusKey;
  locale: Locale;
}

export function OrderStatusTracker({
  currentStatus,
  locale,
}: OrderStatusTrackerProps) {
  const activeIdx = ORDER_STATUSES.findIndex((s) => s.key === currentStatus);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-bold text-zinc-900">
          <Truck className="h-4 w-4 text-[#D91E2A]" />
          {locale === 'mn' ? 'Захиалгын төлөв' : 'Order Status'}
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          <PackageCheck className="h-3.5 w-3.5" />
          {ORDER_STATUSES[Math.max(0, activeIdx)]?.label[locale]}
        </span>
      </div>

      <ol className="space-y-3">
        {ORDER_STATUSES.map((step, index) => {
          const completed = index <= activeIdx;
          const isCurrent = index === activeIdx;
          return (
            <li key={step.key} className="flex items-start gap-3">
              {completed ? (
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isCurrent ? 'text-[#D91E2A]' : 'text-emerald-600'
                  }`}
                />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
              )}
              <div>
                <div
                  className={`text-xs font-bold ${
                    completed ? 'text-zinc-900' : 'text-zinc-400'
                  }`}
                >
                  {step.label[locale]}
                </div>
                <div className="text-[11px] text-zinc-500">
                  {step.description[locale]}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
