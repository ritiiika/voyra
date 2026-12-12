import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Receipt, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';
import { AttributeStatusLegend } from '../components/RoomAttributeBadge';

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <div className="space-y-4 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
          Trust & Transparency Principles
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1B3B2B]">
          How VOYRA works
        </h1>
        <p className="text-base text-[#4A524D] leading-relaxed">
          VOYRA is designed around a simple premise: travellers deserve to know exactly which room category they are choosing, what is guaranteed versus merely requested, and what the stay will actually cost before they reach checkout.
        </p>
      </div>

      {/* Four Pillars */}
      <div className="grid gap-6 sm:grid-cols-2">
        <article className="voyra-card p-6 sm:p-7 space-y-3">
          <div className="h-11 w-11 rounded-xl bg-[#E9F2EC] text-[#1B3B2B] flex items-center justify-center">
            <Eye className="h-5 w-5" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">Know your room</h2>
          <p className="text-sm text-[#4A524D] leading-relaxed">
            See room-category photographs and the available room attributes before booking. Each category — from an interior quiet room to a sea-view veranda — shows its own dedicated gallery and specifications rather than generic suite marketing shots.
          </p>
        </article>

        <article className="voyra-card p-6 sm:p-7 space-y-3">
          <div className="h-11 w-11 rounded-xl bg-[#F5EFE2] text-[#6D5321] flex items-center justify-center">
            <Receipt className="h-5 w-5" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">Know your price</h2>
          <p className="text-sm text-[#4A524D] leading-relaxed">
            Understand the starting rate, taxes, mandatory charges and optional extras. On discovery cards, VOYRA pairs the base nightly rate with the estimated stay total so mandatory fees never surprise you on the last screen.
          </p>
        </article>

        <article className="voyra-card p-6 sm:p-7 space-y-3">
          <div className="h-11 w-11 rounded-xl bg-[#E9F2EC] text-[#1B3B2B] flex items-center justify-center">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">Know what&apos;s guaranteed</h2>
          <p className="text-sm text-[#4A524D] leading-relaxed">
            Understand the difference between confirmed room attributes and preferences subject to availability. A confirmed category view is clearly distinguished from a high-floor or early check-in preference that depends on arrival occupancy.
          </p>
        </article>

        <article className="voyra-card p-6 sm:p-7 space-y-3">
          <div className="h-11 w-11 rounded-xl bg-[#FDF2F2] text-[#8B2E2E] flex items-center justify-center">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">No misleading promises</h2>
          <p className="text-sm text-[#4A524D] leading-relaxed">
            Actual room guarantees and live prices require confirmation from the hotel or booking supplier. VOYRA does not claim live price assurance, audited physical inspections, or 360° panoramas without real underlying integrations and assets.
          </p>
        </article>
      </div>

      {/* Status Legend */}
      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
          How we label every room attribute
        </h2>
        <AttributeStatusLegend />
      </div>

      {/* Pricing Transparency Example */}
      <div className="rounded-2xl border border-[#DFD7C6] bg-[#F3EFE6] p-6 sm:p-8 space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
          Example of VOYRA Price Clarity (Illustrative Demo)
        </h2>
        <p className="text-sm text-[#4A524D] max-w-2xl">
          Consider a 1-night stay at <em>Vela Maris Coastal House</em> in Goa for the <em>Laterite Garden Studio</em> (base rate ₹3,000/night):
        </p>
        <div className="rounded-xl bg-white border border-[#E5DEC9] p-5 max-w-md space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#4A524D]">Room rate (1 night)</span>
            <span className="font-medium">₹3,000</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#4A524D]">Taxes (18% illustrative GST)</span>
            <span className="font-medium">₹540</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#4A524D]">Mandatory property upkeep fee</span>
            <span className="font-medium">₹160</span>
          </div>
          <div className="pt-2 border-t border-[#EAE4D7] flex justify-between font-bold text-[#1B3B2B]">
            <span>Total payable (before optional extras)</span>
            <span>₹3,700</span>
          </div>
        </div>
        <p className="text-xs text-[#5C635E]">
          Optional extras such as breakfast or airport transfer remain ₹0 until you explicitly toggle them on.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/search"
          className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#12281D]"
        >
          <span>Explore demo stays</span>
          <ArrowRight className="h-4 w-4 text-[#C5A059]" />
        </Link>
        <Link
          to="/analytics"
          className="inline-flex items-center gap-2 rounded-full border border-[#D7CEBC] bg-white px-6 py-3 text-sm font-medium text-[#1F2421] hover:border-[#1B3B2B]"
        >
          <span>View Product Analytics Demo</span>
        </Link>
      </div>
    </div>
  );
};
