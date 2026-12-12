import React from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Receipt,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Sparkles,
  Compass,
} from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { DESTINATIONS, HOTELS } from '../data/hotels';
import { useVoyra } from '../context/VoyraContext';
import { HotelCard } from '../components/HotelCard';

export const HomePage: React.FC = () => {
  const { searchCriteria } = useVoyra();
  const featuredHotels = HOTELS.filter((h) => h.isFeatured).slice(0, 3);
  const handpickedHotels = HOTELS.filter((h) => h.isHandpicked).slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#EAE4D7] bg-gradient-to-b from-[#F3EFE6] via-[#FBF9F5] to-[#FBF9F5] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD7C6] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1B3B2B] shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>Interactive Product Prototype · Fictional Demo Listings</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1B3B2B] leading-[1.08]">
                Your next stay, without the surprises.
              </h1>

              <p className="text-base sm:text-lg text-[#4A524D] max-w-2xl leading-relaxed">
                Discover stays with room-level clarity and transparent pricing, so you know what you&apos;re booking before you pay.
              </p>

              {/* Two Core Promises Strip */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-[#E5DEC9] bg-white/90 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1B3B2B]">
                    <Eye className="h-4 w-4 text-[#C5A059]" />
                    <span>Room Clarity</span>
                  </div>
                  <p className="text-xs text-[#5C635E] leading-relaxed">
                    Know the room category, photographs, view and facilities before booking.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5DEC9] bg-white/90 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1B3B2B]">
                    <Receipt className="h-4 w-4 text-[#C5A059]" />
                    <span>Price Clarity</span>
                  </div>
                  <p className="text-xs text-[#5C635E] leading-relaxed">
                    See the room rate, mandatory charges and total payable amount before checkout.
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Editorial Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#DFD7C6] shadow-xl bg-[#EAE4D7] aspect-[4/3] lg:aspect-[5/4]">
                <img
                  src="/images/hotel-jaipur.jpg"
                  alt="Haveli Suryavanshi sandstone courtyard in Jaipur (Demo)"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#FBF9F5]/95 backdrop-blur-md border border-[#E5DEC9] p-4 shadow-lg">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059]">
                        Upfront Clarity Preview
                      </p>
                      <p className="font-serif text-lg font-semibold text-[#1B3B2B]">
                        Courtyard Heritage Room
                      </p>
                      <p className="text-xs text-[#5C635E]">
                        Garden view — hotel confirmed · Floor 1–2 — subject to availability
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[11px] text-[#5C635E]">1 night est. total</p>
                      <p className="text-base font-bold text-[#1B3B2B]">₹4,684</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search Component */}
          <div className="mt-10">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section id="destinations" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Curated Regions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B3B2B] mt-1">
              Popular destinations
            </h2>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] hover:text-[#2A523E]"
          >
            <span>Browse all sample stays</span>
            <ArrowRight className="h-4 w-4 text-[#C5A059]" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest) => (
            <Link
              key={dest.name}
              to={`/search?destination=${encodeURIComponent(dest.name)}`}
              className="group voyra-card overflow-hidden flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-[#EAE4D7]">
                <img
                  src={dest.image}
                  alt={`${dest.name}, ${dest.state}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-[#1B3B2B]">
                  {dest.propertyCountLabel}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#5C635E]">
                    <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                    <span>{dest.state}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B] mt-1 group-hover:underline decoration-[#C5A059] underline-offset-4">
                    {dest.name}
                  </h3>
                  <p className="text-sm text-[#4A524D] mt-1.5 leading-relaxed">{dest.tagline}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Stays */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Fictional Demo Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B3B2B] mt-1">
              Featured stays
            </h2>
            <p className="text-sm text-[#5C635E] mt-1">
              Every listing shows both the starting nightly rate and the estimated stay total including taxes and mandatory charges.
            </p>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D7CEBC] bg-white px-4 py-2 text-sm font-medium text-[#1F2421] hover:border-[#1B3B2B]"
          >
            <span>Compare all 6 properties</span>
            <ArrowRight className="h-4 w-4 text-[#C5A059]" />
          </Link>
        </div>

        <div className="space-y-6">
          {featuredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} searchCriteria={searchCriteria} />
          ))}
        </div>
      </section>

      {/* Why book with VOYRA + How VOYRA works */}
      <section className="bg-[#F3EFE6] border-y border-[#EAE4D7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Why Book With VOYRA?
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B3B2B] mt-1">
              Built to remove guesswork from hotel booking
            </h2>
            <p className="text-sm text-[#4A524D] mt-2 leading-relaxed">
              Traditional booking sites often show photos of a suite while pricing an interior standard room, and reveal mandatory resort fees only at the final step. VOYRA separates every room category and shows the full math upfront.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white border border-[#E5DEC9] p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#E9F2EC] text-[#1B3B2B] flex items-center justify-center">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                1. Category-specific visuals
              </h3>
              <p className="text-sm text-[#4A524D] leading-relaxed">
                Each room category displays its own photographs, dimensions, bed layout, balcony status, and honest view classification — from sea views to interior or roadside rooms.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5DEC9] p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#F5EFE2] text-[#6D5321] flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                2. Confirmed vs requested
              </h3>
              <p className="text-sm text-[#4A524D] leading-relaxed">
                VOYRA labels every room detail clearly: <strong>Hotel confirmed</strong>,{' '}
                <strong>Hotel provided</strong>, or <strong>Subject to availability</strong> — never promising an unverified floor or room number.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5DEC9] p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#E9F2EC] text-[#1B3B2B] flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                3. Upfront payable total
              </h3>
              <p className="text-sm text-[#4A524D] leading-relaxed">
                See base rate, taxes, and mandatory charges before checkout. Optional extras like breakfast or airport transfers are only added when you choose them.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1B3B2B] p-6 sm:p-8 text-[#FBF9F5]">
            <div className="space-y-1 max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E8D9B5]">
                <Compass className="h-3.5 w-3.5" />
                <span>How VOYRA Works</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Explore our trust & transparency standards
              </h3>
              <p className="text-sm text-[#D7E2DC]">
                Learn how VOYRA distinguishes verified room commitments from supplier-provided estimates.
              </p>
            </div>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5A059] px-6 py-3 text-sm font-semibold text-[#12281D] hover:bg-[#D5B26E] transition-colors shrink-0"
            >
              <span>Read How It Works</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Handpicked Stays */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            Thoughtful Retreats
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B3B2B] mt-1">
            Handpicked stays
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {handpickedHotels.map((hotel) => {
            const minRoom = [...hotel.rooms].sort((a, b) => a.nightlyRate - b.nightlyRate)[0];
            return (
              <Link
                key={hotel.id}
                to={`/hotels/${hotel.id}`}
                className="group voyra-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#EAE4D7]">
                    <img
                      src={hotel.heroImage}
                      alt={hotel.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#1B3B2B]">
                      {hotel.destination}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B] group-hover:underline decoration-[#C5A059] underline-offset-4">
                      {hotel.name}
                    </h3>
                    <p className="text-xs text-[#5C635E]">{hotel.neighborhood}</p>
                    <p className="text-sm text-[#4A524D] line-clamp-2 leading-relaxed">
                      {hotel.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-[#EAE4D7] bg-[#FBF9F5] flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-[#5C635E] block">Starting from</span>
                    <span className="text-base font-bold text-[#1B3B2B]">
                      ₹{minRoom.nightlyRate.toLocaleString('en-IN')} / night
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B2B]">
                    View Rooms <ArrowRight className="h-3.5 w-3.5 text-[#C5A059]" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
