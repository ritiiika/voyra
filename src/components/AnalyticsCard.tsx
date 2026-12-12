import React from 'react';

interface AnalyticsCardProps {
  label: string;
  value: string;
  sublabel: string;
  badgeText?: string;
}

export const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  label,
  value,
  sublabel,
  badgeText = 'Simulated Demo Metric',
}) => {
  return (
    <div className="rounded-2xl border border-[#EAE4D7] bg-white p-5 shadow-xs flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#5C635E]">
          {label}
        </span>
        <span className="rounded-full bg-[#F3EFE6] border border-[#E6DFD1] px-2 py-0.5 text-[10px] font-medium text-[#6D5321] shrink-0">
          {badgeText}
        </span>
      </div>
      <div>
        <p className="font-serif text-3xl font-bold text-[#1B3B2B]">{value}</p>
        <p className="text-xs text-[#5C635E] mt-1 leading-relaxed">{sublabel}</p>
      </div>
    </div>
  );
};
