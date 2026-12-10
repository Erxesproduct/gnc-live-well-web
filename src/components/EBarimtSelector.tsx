'use client';

import { Building2, Receipt, User } from 'lucide-react';
import type { Locale } from '@/data/brand';
import { isValidMongolianTin, type EBarimtSelection } from '@/lib/ebarimt';

interface EBarimtSelectorProps {
  value: EBarimtSelection;
  locale: Locale;
  onChange: (next: EBarimtSelection) => void;
}

export function EBarimtSelector({ value, locale, onChange }: EBarimtSelectorProps) {
  const tinValid =
    value.type === 'individual' || isValidMongolianTin(value.orgTin);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Receipt className="h-4 w-4 text-[#D91E2A]" />
        <h4 className="text-sm font-bold text-zinc-900">
          {locale === 'mn' ? 'eBarimt баримт авах төрөл' : 'eBarimt Tax Receipt Type'}
        </h4>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'individual' })}
          className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
            value.type === 'individual'
              ? 'border-[#D91E2A] bg-red-50/50 text-zinc-950'
              : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
          }`}
        >
          <User className="h-5 w-5 shrink-0 text-[#D91E2A]" />
          <div>
            <div className="text-sm font-bold">
              {locale === 'mn' ? 'Хувь хүн' : 'Individual'}
            </div>
            <div className="text-xs text-zinc-500">
              {locale === 'mn' ? 'Сугалаа + НӨАТ 2%' : 'Lottery + 2% VAT'}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'organization' })}
          className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
            value.type === 'organization'
              ? 'border-[#D91E2A] bg-red-50/50 text-zinc-950'
              : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
          }`}
        >
          <Building2 className="h-5 w-5 shrink-0 text-[#D91E2A]" />
          <div>
            <div className="text-sm font-bold">
              {locale === 'mn' ? 'Байгууллага' : 'Organization'}
            </div>
            <div className="text-xs text-zinc-500">
              {locale === 'mn' ? '7 оронтой РД' : '7-digit TIN'}
            </div>
          </div>
        </button>
      </div>

      {value.type === 'organization' && (
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-700">
              {locale === 'mn' ? 'Байгууллагын РД (7 орон)' : 'Organization TIN (7 digits)'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={7}
              value={value.orgTin}
              onChange={(e) =>
                onChange({ ...value, orgTin: e.target.value.replace(/\D/g, '') })
              }
              placeholder="5432109"
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-[#D91E2A]"
            />
            {!tinValid && value.orgTin.length > 0 && (
              <p className="mt-1 text-xs text-red-600">
                {locale === 'mn'
                  ? '7 оронтой тоо оруулна уу.'
                  : 'Please enter a valid 7-digit TIN.'}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-700">
              {locale === 'mn' ? 'Байгууллагын нэр' : 'Organization Name'}
            </label>
            <input
              type="text"
              value={value.orgName}
              onChange={(e) => onChange({ ...value, orgName: e.target.value })}
              placeholder={locale === 'mn' ? 'Жишээ ХХК' : 'Company LLC'}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-[#D91E2A]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
