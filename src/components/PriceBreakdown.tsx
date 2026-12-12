import React from 'react';
import { Receipt, Info, Sparkles } from 'lucide-react';
import { PriceBreakdownResult } from '../types/voyra';
import { formatINR } from '../utils/pricing';

interface PriceBreakdownProps {
  breakdown: PriceBreakdownResult;
  roomName: string;
  priceChangeReason?: string | null;
  mode?: 'estimate' | 'review';
}

export const PriceBreakdown: React.FC<PriceBreakdownProps> = ({
  breakdown,
  roomName,
  priceChangeReason,
  mode = 'review',
}) => {
  return (
    <div className="rounded-2xl border border-[#DFD7C6] bg-white p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex items-start justify-between gap-3 border-b border-[#EAE4D7] pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]">
            <Receipt className="h-4 w-4 text-[#C5A059]" />
            <span>Transparent Price Breakdown</span>
          </div>
          <p className="text-sm font-medium text-[#1F2421] mt-1">{roomName}</p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            mode === 'estimate'
              ? 'bg-[#F5EFE2] text-[#6D5321] border border-[#E2D2B0]'
              : 'bg-[#E9F2EC] text-[#1B3B2B] border border-[#C5DEC9]'
          }`}
        >
          {mode === 'estimate' ? 'Estimated (Demo)' : 'Review Total (Demo)'}
        </span>
      </div>

      {priceChangeReason && (
        <div className="flex items-start gap-2 rounded-xl bg-[#FBF9F5] border border-[#E2D2B0] p-3 text-xs text-[#6D5321]">
          <Sparkles className="h-4 w-4 text-[#C5A059] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Price updated</p>
            <p className="mt-0.5">{priceChangeReason}</p>
          </div>
        </div>
      )}

      <dl className="space-y-2.5 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-[#4A524D]">
            Room rate ({formatINR(breakdown.nightlyRate)} × {breakdown.nights}{' '}
            {breakdown.nights === 1 ? 'night' : 'nights'}
            {breakdown.roomCount > 1 ? ` × ${breakdown.roomCount} rooms` : ''})
          </dt>
          <dd className="font-medium text-[#1F2421]">{formatINR(breakdown.roomSubtotal)}</dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-[#4A524D]">
            Taxes ({breakdown.taxRatePercent}% illustrative GST)
          </dt>
          <dd className="font-medium text-[#1F2421]">{formatINR(breakdown.taxes)}</dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-[#4A524D]">{breakdown.mandatoryFeeLabel}</dt>
          <dd className="font-medium text-[#1F2421]">{formatINR(breakdown.mandatoryFees)}</dd>
        </div>

        {breakdown.selectedExtrasDetails.length > 0 && (
          <div className="pt-2 mt-2 border-t border-dashed border-[#EAE4D7] space-y-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C635E]">
              Selected Optional Extras
            </dt>
            {breakdown.selectedExtrasDetails.map(({ extra, computedCost }) => (
              <div key={extra.id} className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[#4A524D]">+ {extra.name}</span>
                <span className="font-medium text-[#1B3B2B]">{formatINR(computedCost)}</span>
              </div>
            ))}
          </div>
        )}
      </dl>

      <div className="border-t border-[#1B3B2B]/15 pt-4 flex items-baseline justify-between gap-4">
        <div>
          <span className="text-base font-semibold text-[#1B3B2B]">Total payable</span>
          <p className="text-[11px] text-[#5C635E]">
            {breakdown.selectedExtrasDetails.length === 0
              ? 'Includes all mandatory taxes & fees (no optional extras added)'
              : 'Includes taxes, mandatory fees & selected optional extras'}
          </p>
        </div>
        <span className="font-serif text-3xl font-bold text-[#1B3B2B]">
          {formatINR(breakdown.totalPayable)}
        </span>
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-[#F3EFE6] p-3 text-[11px] text-[#5C635E] leading-relaxed">
        <Info className="h-3.5 w-3.5 text-[#1B3B2B] shrink-0 mt-0.5" />
        <span>
          Figures shown are illustrative demo calculations. Live hotel availability, tax brackets, and final payable totals require real-time hotel/supplier confirmation.
        </span>
      </div>
    </div>
  );
};
