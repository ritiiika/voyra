import React from 'react';
import { FlaskConical, Info, BarChart3, ShieldAlert } from 'lucide-react';
import { AnalyticsCard } from '../components/AnalyticsCard';
import { FunnelChart, FunnelStage } from '../components/FunnelChart';

const FUNNEL_STAGES: FunnelStage[] = [
  {
    stage: 'Hotel searches',
    count: 10000,
    dropOffNote: 'Simulated top-of-funnel discovery queries across destination and date filters.',
  },
  {
    stage: 'Hotel detail views',
    count: 6500,
    conversionFromPrevious: '65.0%',
    dropOffNote: '35.0% drop-off before opening a property page (filtering, price range, or location mismatch).',
  },
  {
    stage: 'Room selections',
    count: 3900,
    conversionFromPrevious: '60.0%',
    dropOffNote: '40.0% drop-off on property page when travellers compare room categories, views, and cancellation terms.',
  },
  {
    stage: 'Checkout initiated',
    count: 2400,
    conversionFromPrevious: '61.5%',
    dropOffNote: '38.5% drop-off after reviewing full price breakdown and optional extras.',
  },
  {
    stage: 'Bookings completed',
    count: 1800,
    conversionFromPrevious: '75.0%',
    dropOffNote: '25.0% checkout abandonment (simulated); overall search-to-booking conversion = 18.0%.',
  },
];

export const AnalyticsPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E2D2B0] bg-[#F5EFE2] px-3.5 py-1 text-xs font-semibold text-[#6D5321]">
          <BarChart3 className="h-3.5 w-3.5" />
          <span>Page J · Product Management & Experimentation Demo</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1B3B2B]">
          Product Analytics & Validation
        </h1>
        <p className="text-sm sm:text-base text-[#4A524D] leading-relaxed">
          All numbers on this page are <strong>simulated hypothetical examples</strong> created to illustrate how VOYRA&apos;s product team would instrument the booking funnel and validate transparency hypotheses with live A/B testing. No actual VOYRA customer data is represented.
        </p>
      </div>

      {/* Explicit Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#DFD7C6] bg-[#F3EFE6] px-4 py-3 text-xs text-[#4A524D]">
        <Info className="h-4 w-4 text-[#1B3B2B] shrink-0 mt-0.5" />
        <span>
          <strong>Important:</strong> No feature in this prototype is claimed to have improved real-world conversion. Real product impact requires production event tracking, statistical power analysis, and live user experiments.
        </span>
      </div>

      {/* KPI Metrics Grid */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
          Simulated Funnel Conversion Metrics
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnalyticsCard
            label="Search-to-detail conversion"
            value="65.0%"
            sublabel="6,500 detail views out of 10,000 simulated hotel searches."
          />
          <AnalyticsCard
            label="Detail-to-room-selection"
            value="60.0%"
            sublabel="3,900 room selections out of 6,500 property detail views."
          />
          <AnalyticsCard
            label="Room-to-checkout"
            value="61.5%"
            sublabel="2,400 checkouts initiated out of 3,900 room selections."
          />
          <AnalyticsCard
            label="Checkout completion rate"
            value="75.0%"
            sublabel="1,800 bookings completed out of 2,400 checkouts initiated."
          />
          <AnalyticsCard
            label="Search-to-booking"
            value="18.0%"
            sublabel="1,800 completed bookings out of 10,000 initial searches."
          />
          <AnalyticsCard
            label="Price-related abandonment"
            value="14.2%"
            sublabel="Hypothetical share of checkout drop-offs attributed to unexpected fee/tax surprises."
          />
          <AnalyticsCard
            label="Room preview engagement"
            value="42.5%"
            sublabel="Simulated proportion of detail-page visitors opening Room Photo Preview."
          />
          <AnalyticsCard
            label="Optional extras attach rate"
            value="31.0%"
            sublabel="Hypothetical bookings adding breakfast, transfer, or extra bed."
          />
        </div>
      </section>

      {/* Funnel Visualization */}
      <FunnelChart stages={FUNNEL_STAGES} />

      {/* Product Thinking Explanation */}
      <section className="rounded-2xl border border-[#EAE4D7] bg-white p-6 sm:p-8 space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
          How room clarity and upfront pricing could shape conversion dynamics
        </h2>
        <div className="grid gap-6 md:grid-cols-2 text-sm text-[#4A524D] leading-relaxed">
          <div className="space-y-2">
            <h3 className="font-semibold text-[#1B3B2B]">1. Shifting drop-off earlier (and healthier)</h3>
            <p>
              Showing the estimated total payable early on search cards may slightly reduce top-of-funnel clicks on properties that exceed a traveller&apos;s true budget, while plausibly lowering late-stage checkout abandonment caused by unexpected taxes or mandatory fees.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-[#1B3B2B]">2. Higher confidence during room comparison</h3>
            <p>
              Separating room-category galleries and distinguishing <em>Hotel confirmed</em> attributes from <em>Subject to availability</em> requests aims to reduce uncertainty before checkout — though whether it increases net bookings must be measured empirically.
            </p>
          </div>
        </div>
      </section>

      {/* Product Experimentation Section */}
      <section className="rounded-2xl border border-[#DFD7C6] bg-[#F3EFE6] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFD7C6] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-[#1B3B2B] text-[#C5A059] flex items-center justify-center">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6D5321]">
                Product Experimentation Framework
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                Proposed A/B Experiment: Early Total-Price Visibility
              </h2>
            </div>
          </div>
          <span className="rounded-full bg-white border border-[#DFD7C6] px-3 py-1 text-xs font-medium text-[#1F2421]">
            Proposal · Not Yet Run
          </span>
        </div>

        <div className="rounded-xl bg-white border border-[#E5DEC9] p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">Hypothesis</p>
          <p className="text-sm text-[#1F2421] leading-relaxed">
            Displaying the estimated total payable price earlier in the booking journey may reduce price-related checkout abandonment.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-white border border-[#E5DEC9] p-5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C635E]">Control Group (A)</p>
            <p className="text-sm text-[#4A524D]">
              Existing-style hotel listings that prominently display the starting room rate only, revealing taxes and mandatory charges at checkout.
            </p>
          </div>

          <div className="rounded-xl bg-white border border-[#1B3B2B]/30 p-5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]">Variant Group (B)</p>
            <p className="text-sm text-[#4A524D]">
              Hotel listings that display the starting rate alongside the estimated total payable amount (including taxes and mandatory fees) on discovery cards.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-white border border-[#E5DEC9] p-5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]">Primary Metric</p>
            <p className="text-sm font-medium text-[#1F2421]">
              Hotel detail-to-room-selection conversion
            </p>
          </div>

          <div className="rounded-xl bg-white border border-[#E5DEC9] p-5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]">Secondary Metrics</p>
            <ul className="text-xs text-[#4A524D] space-y-1 list-disc list-inside">
              <li>Checkout abandonment</li>
              <li>Booking completion</li>
              <li>Price-related abandonment</li>
              <li>Room-selection conversion</li>
            </ul>
          </div>

          <div className="rounded-xl bg-white border border-[#E5DEC9] p-5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8B2E2E]">Guardrail Metrics</p>
            <ul className="text-xs text-[#4A524D] space-y-1 list-disc list-inside">
              <li>Cancellation rate</li>
              <li>Customer complaints</li>
              <li>Incorrect room-expectation reports</li>
              <li>Price discrepancy reports</li>
            </ul>
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-white border border-[#E2D2B0] p-4 text-xs text-[#5A441A]">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#8A6A28]" />
          <span>
            <strong>Validation Requirement:</strong> This experiment requires real users, randomized traffic assignment, and production event tracking before any statistical or product conclusions can be drawn.
          </span>
        </div>
      </section>
    </div>
  );
};
