import React from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import { OptionalExtra } from '../types/voyra';
import { calculateExtraCost, formatINR } from '../utils/pricing';

interface OptionalExtrasProps {
  extras: OptionalExtra[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  nights: number;
  guests: number;
  roomCount: number;
}

const UNIT_LABELS: Record<OptionalExtra['pricingUnit'], string> = {
  per_stay: 'per room / stay',
  per_night: 'per room / night',
  per_guest_per_night: 'per guest / night',
};

export const OptionalExtras: React.FC<OptionalExtrasProps> = ({
  extras,
  selectedIds,
  onToggle,
  nights,
  guests,
  roomCount,
}) => {
  return (
    <section className="rounded-2xl border border-[#EAE4D7] bg-white p-5 sm:p-6 space-y-4">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]">
          <Sparkles className="h-4 w-4 text-[#C5A059]" />
          <span>Optional Extras (Never Auto-Added)</span>
        </div>
        <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B] mt-1">
          Customise your stay
        </h3>
        <p className="text-xs text-[#5C635E] mt-1">
          Optional services are excluded from the mandatory total until you explicitly select them. Your payable total updates immediately.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {extras.map((extra) => {
          const isSelected = selectedIds.includes(extra.id);
          const computedCost = calculateExtraCost(extra, Math.max(1, nights), guests, roomCount);

          return (
            <button
              key={extra.id}
              type="button"
              onClick={() => onToggle(extra.id)}
              aria-pressed={isSelected}
              className={`text-left rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                isSelected
                  ? 'border-[#1B3B2B] bg-[#F5F8F6] ring-1 ring-[#1B3B2B]'
                  : 'border-[#E5DEC9] bg-[#FBF9F5] hover:border-[#C5A059]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-white border border-[#E5DEC9] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5C635E] mb-1.5">
                    {extra.category}
                  </span>
                  <h4 className="text-sm font-semibold text-[#1F2421]">{extra.name}</h4>
                  <p className="text-xs text-[#5C635E] mt-1 leading-relaxed">{extra.description}</p>
                </div>

                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                      : 'bg-white border-[#D7CEBC] text-[#5C635E]'
                  }`}
                >
                  {isSelected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </div>

              <div className="pt-2 border-t border-[#EAE4D7] flex items-baseline justify-between gap-2 text-xs">
                <span className="text-[#5C635E]">
                  {formatINR(extra.price)} {UNIT_LABELS[extra.pricingUnit]}
                </span>
                <span className="font-semibold text-[#1B3B2B]">
                  {isSelected ? `Added: +${formatINR(computedCost)}` : `+${formatINR(computedCost)} total`}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
