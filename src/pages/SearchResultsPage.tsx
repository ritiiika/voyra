import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, RotateCcw, SearchX, Info } from 'lucide-react';
import { HOTELS } from '../data/hotels';
import { useVoyra } from '../context/VoyraContext';
import { SearchBar } from '../components/SearchBar';
import { HotelCard } from '../components/HotelCard';
import { calculateNights, formatDisplayDate } from '../utils/pricing';
import { CancellationPolicyType, ViewCategory } from '../types/voyra';

type SortOption = 'relevance' | 'price_asc' | 'price_desc' | 'rating_desc';

export const SearchResultsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchCriteria, setSearchCriteria } = useVoyra();

  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [maxNightlyBudget, setMaxNightlyBudget] = useState<number>(12000);
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedViews, setSelectedViews] = useState<ViewCategory[]>([]);
  const [freeCancelOnly, setFreeCancelOnly] = useState<boolean>(false);
  const [balconyOnly, setBalconyOnly] = useState<boolean>(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params into context on mount/change
  useEffect(() => {
    const destParam = searchParams.get('destination');
    const checkInParam = searchParams.get('checkIn');
    const checkOutParam = searchParams.get('checkOut');
    const guestsParam = searchParams.get('guests');
    const roomsParam = searchParams.get('rooms');

    if (destParam !== null || checkInParam || checkOutParam || guestsParam || roomsParam) {
      setSearchCriteria({
        destination: destParam ?? searchCriteria.destination,
        checkIn: checkInParam || searchCriteria.checkIn,
        checkOut: checkOutParam || searchCriteria.checkOut,
        guests: guestsParam ? Math.max(1, Number(guestsParam)) : searchCriteria.guests,
        rooms: roomsParam ? Math.max(1, Number(roomsParam)) : searchCriteria.rooms,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const nights = calculateNights(searchCriteria.checkIn, searchCriteria.checkOut);

  const amenityOptions = ['Courtyard Pool', 'Spa & Wellness', 'Airport Transfer', 'High-Speed Wi-Fi', 'Rooftop Dining'];
  const viewOptions: ViewCategory[] = [
    'Sea view',
    'Mountain view',
    'City view',
    'Garden view',
    'Roadside view',
    'Interior view',
  ];

  const isFreeCancellation = (policy: CancellationPolicyType) =>
    policy.toLowerCase().includes('free cancellation');

  const filteredHotels = useMemo(() => {
    const destQuery = searchCriteria.destination.trim().toLowerCase();

    const list = HOTELS.filter((hotel) => {
      if (destQuery) {
        const matchesDest =
          hotel.destination.toLowerCase().includes(destQuery) ||
          hotel.neighborhood.toLowerCase().includes(destQuery) ||
          hotel.state.toLowerCase().includes(destQuery) ||
          hotel.name.toLowerCase().includes(destQuery);
        if (!matchesDest) return false;
      }

      if (hotel.rating < minRating) return false;

      if (selectedAmenities.length > 0) {
        const hasAllAmenities = selectedAmenities.every((am) => hotel.facilities.includes(am));
        if (!hasAllAmenities) return false;
      }

      const matchingRooms = hotel.rooms.filter((room) => {
        if (room.nightlyRate > maxNightlyBudget) return false;
        if (selectedViews.length > 0 && !selectedViews.includes(room.viewCategory)) return false;
        if (freeCancelOnly && !isFreeCancellation(room.cancellationPolicy)) return false;
        if (balconyOnly && !room.hasBalcony) return false;
        return true;
      });

      return matchingRooms.length > 0;
    });

    const getMinPrice = (h: (typeof HOTELS)[number]) =>
      Math.min(...h.rooms.map((r) => r.nightlyRate));

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return getMinPrice(a) - getMinPrice(b);
      if (sortBy === 'price_desc') return getMinPrice(b) - getMinPrice(a);
      if (sortBy === 'rating_desc') return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [
    searchCriteria.destination,
    minRating,
    selectedAmenities,
    maxNightlyBudget,
    selectedViews,
    freeCancelOnly,
    balconyOnly,
    sortBy,
  ]);

  const resetFilters = () => {
    setMaxNightlyBudget(12000);
    setMinRating(0);
    setSelectedAmenities([]);
    setSelectedViews([]);
    setFreeCancelOnly(false);
    setBalconyOnly(false);
    setSortBy('relevance');
  };

  const clearDestination = () => {
    setSearchCriteria({ ...searchCriteria, destination: '' });
    setSearchParams({});
  };

  const toggleItem = <T extends string>(list: T[], value: T, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const FilterPanel = (
    <div className="rounded-2xl border border-[#EAE4D7] bg-white p-5 space-y-6">
      <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1B3B2B]">
          <SlidersHorizontal className="h-4 w-4 text-[#C5A059]" />
          <span>Filters</span>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#5C635E] hover:text-[#1B3B2B] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Budget Filter */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <label htmlFor="budget-range" className="font-semibold text-[#1F2421]">
            Max starting nightly rate
          </label>
          <span className="font-semibold text-[#1B3B2B]">₹{maxNightlyBudget.toLocaleString('en-IN')}</span>
        </div>
        <input
          id="budget-range"
          type="range"
          min={2500}
          max={12000}
          step={500}
          value={maxNightlyBudget}
          onChange={(e) => setMaxNightlyBudget(Number(e.target.value))}
          className="w-full accent-[#1B3B2B]"
        />
        <div className="flex justify-between text-[11px] text-[#5C635E]">
          <span>₹2,500</span>
          <span>₹12,000+</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#1F2421]">Minimum guest rating (demo)</p>
        <div className="grid grid-cols-3 gap-2">
          {[0, 4.5, 4.7].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(r)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                minRating === r
                  ? 'border-[#1B3B2B] bg-[#1B3B2B] text-white'
                  : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#4A524D] hover:border-[#C5A059]'
              }`}
            >
              {r === 0 ? 'Any' : `${r}+ ★`}
            </button>
          ))}
        </div>
      </div>

      {/* Cancellation & Room Features */}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold text-[#1F2421]">Room & policy options</p>
        <label className="flex items-center gap-2 text-xs text-[#4A524D] cursor-pointer">
          <input
            type="checkbox"
            checked={freeCancelOnly}
            onChange={(e) => setFreeCancelOnly(e.target.checked)}
            className="rounded accent-[#1B3B2B]"
          />
          <span>Free cancellation room available</span>
        </label>
        <label className="flex items-center gap-2 text-xs text-[#4A524D] cursor-pointer">
          <input
            type="checkbox"
            checked={balconyOnly}
            onChange={(e) => setBalconyOnly(e.target.checked)}
            className="rounded accent-[#1B3B2B]"
          />
          <span>Private balcony / terrace option</span>
        </label>
      </div>

      {/* View Category Filter */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#1F2421]">Room view category</p>
        <div className="space-y-1.5">
          {viewOptions.map((view) => (
            <label key={view} className="flex items-center gap-2 text-xs text-[#4A524D] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedViews.includes(view)}
                onChange={() => toggleItem(selectedViews, view, setSelectedViews)}
                className="rounded accent-[#1B3B2B]"
              />
              <span>{view}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Property Amenities */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#1F2421]">Property amenities</p>
        <div className="space-y-1.5">
          {amenityOptions.map((am) => (
            <label key={am} className="flex items-center gap-2 text-xs text-[#4A524D] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes(am)}
                onChange={() => toggleItem(selectedAmenities, am, setSelectedAmenities)}
                className="rounded accent-[#1B3B2B]"
              />
              <span>{am}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Compact Search Bar */}
      <SearchBar compact />

      {/* Search Summary Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EAE4D7] pb-5">
        <div className="space-y-1">
          <h1 className="font-serif text-3xl font-semibold text-[#1B3B2B]">
            {searchCriteria.destination
              ? `Stays in ${searchCriteria.destination}`
              : 'All curated demo stays'}
          </h1>
          <p className="text-sm text-[#5C635E]">
            {nights > 0 ? (
              <>
                {formatDisplayDate(searchCriteria.checkIn)} → {formatDisplayDate(searchCriteria.checkOut)} ({nights}{' '}
                {nights === 1 ? 'night' : 'nights'}) · {searchCriteria.guests}{' '}
                {searchCriteria.guests === 1 ? 'guest' : 'guests'} · {searchCriteria.rooms}{' '}
                {searchCriteria.rooms === 1 ? 'room' : 'rooms'}
              </>
            ) : (
              'Select valid dates to calculate estimated stay totals.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((o) => !o)}
            className="lg:hidden inline-flex items-center gap-2 rounded-full border border-[#D7CEBC] bg-white px-4 py-2 text-xs font-semibold text-[#1F2421]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {mobileFiltersOpen ? 'Hide Filters' : 'Filters'}
          </button>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-[#5C635E]" />
            <label htmlFor="sort-stays" className="sr-only">
              Sort stays
            </label>
            <select
              id="sort-stays"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-[#D7CEBC] bg-white px-4 py-2 text-xs font-medium text-[#1F2421] focus:border-[#1B3B2B] focus:outline-none"
            >
              <option value="relevance">Sort: Recommended</option>
              <option value="price_asc">Sort: Starting price (Low to High)</option>
              <option value="price_desc">Sort: Starting price (High to Low)</option>
              <option value="rating_desc">Sort: Guest rating (High to Low)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pricing Honesty Callout */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#E2D2B0] bg-[#F5EFE2] px-4 py-3 text-xs text-[#5A441A]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#8A6A28]" />
        <span>
          <strong>Price Clarity Note:</strong> Estimated stay totals shown below apply to each hotel&apos;s starting room category for your selected dates, taxes, and mandatory property charges. Optional extras are never included automatically.
        </span>
      </div>

      {mobileFiltersOpen && <div className="lg:hidden">{FilterPanel}</div>}

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 sticky top-24">{FilterPanel}</aside>

        <main className="lg:col-span-9 space-y-6">
          <p className="text-xs font-medium text-[#5C635E]">
            Showing {filteredHotels.length} {filteredHotels.length === 1 ? 'property' : 'properties'} (fictional sample data)
          </p>

          {filteredHotels.length > 0 ? (
            <div className="space-y-6">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} searchCriteria={searchCriteria} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#EAE4D7] bg-white p-10 text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-[#F3EFE6] flex items-center justify-center text-[#1B3B2B]">
                <SearchX className="h-6 w-6" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                No matching stays found
              </h2>
              <p className="text-sm text-[#5C635E] max-w-md mx-auto">
                Try broadening your destination (available demo cities: Jaipur, Goa, Manali, Delhi, Udaipur, Rishikesh) or resetting your active room filters.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full bg-[#1B3B2B] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Reset filters
                </button>
                {searchCriteria.destination && (
                  <button
                    type="button"
                    onClick={clearDestination}
                    className="rounded-full border border-[#D7CEBC] bg-white px-5 py-2 text-xs font-semibold text-[#1F2421] cursor-pointer"
                  >
                    Show all destinations
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
