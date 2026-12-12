import React from 'react';

export interface FunnelStage {
  stage: string;
  count: number;
  conversionFromPrevious?: string;
  dropOffNote: string;
}

interface FunnelChartProps {
  stages: FunnelStage[];
}

export const FunnelChart: React.FC<FunnelChartProps> = ({ stages }) => {
  const maxCount = Math.max(...stages.map((s) => s.count), 1);

  return (
    <div className="rounded-2xl border border-[#EAE4D7] bg-white p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE4D7] pb-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            Illustrative Booking Funnel (Simulated Data)
          </h3>
          <p className="text-xs text-[#5C635E] mt-0.5">
            Hypothetical 10,000-search cohort illustrating where room clarity and price transparency reduce friction.
          </p>
        </div>
        <span className="rounded-full bg-[#F5EFE2] border border-[#E2D2B0] px-3 py-1 text-xs font-medium text-[#6D5321]">
          Sample PM Data · Not Live Telemetry
        </span>
      </div>

      <div className="space-y-4">
        {stages.map((item, idx) => {
          const widthPct = Math.max(8, Math.round((item.count / maxCount) * 100));
          const overallPct = ((item.count / maxCount) * 100).toFixed(1);

          return (
            <div key={item.stage} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1B3B2B] text-[11px] font-semibold text-[#FBF9F5]">
                    {idx + 1}
                  </span>
                  <span className="font-semibold text-[#1F2421]">{item.stage}</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  {item.conversionFromPrevious && (
                    <span className="rounded-full bg-[#E9F2EC] text-[#1B3B2B] px-2.5 py-0.5 font-medium">
                      {item.conversionFromPrevious} step conversion
                    </span>
                  )}
                  <span className="font-mono font-bold text-[#1B3B2B] text-sm">
                    {item.count.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[#5C635E]">({overallPct}%)</span>
                </div>
              </div>

              <div className="h-7 w-full rounded-lg bg-[#F3EFE6] overflow-hidden p-1">
                <div
                  className="h-full rounded-md bg-gradient-to-r from-[#1B3B2B] to-[#2A523E] transition-all duration-500 flex items-center justify-end pr-2.5"
                  style={{ width: `${widthPct}%` }}
                >
                  <span className="text-[10px] font-semibold text-[#E8D9B5]">{overallPct}%</span>
                </div>
              </div>

              <p className="text-xs text-[#5C635E] pl-7">{item.dropOffNote}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
