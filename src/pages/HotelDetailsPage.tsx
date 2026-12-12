import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  MapPin,
  Star,
  Clock,
  ShieldCheck,
  Navigation,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { HOTELS } from '../data/hotels';
import { OPTIONAL_EXTRAS } from '../data/extras';
import { useVoyra } from '../context/VoyraContext';
import { HotelGallery } from '../components/HotelGallery';
import { RoomCard } from '../components/RoomCard';
import { OptionalExtras } from '../components/OptionalExtras';
import { PriceBreakdown } from '../components/PriceBreakdown';
import { AttributeStatusLegend } from '../components/RoomAttributeBadge';
import { calculateNights, calculateRoomPriceBreakdown } from '../utils/pricing';
import { RoomCategory } from '../types/voyra';

export const HotelDetailsPage: React.FC = () => {
  const { hotelId } = useParams<{ hotelId: string }>();
  const navigate = useNavigate();
  const {
    searchCriteria,
    setSearchCriteria,
    selectedHotelId,
    selectedRoomId,
    selectedExtraIds,
    selectHotelAndRoom,
    toggleExtraId,
  } = useVoyra();

  const hotel = useMemo(() => HOTELS.find((h) => h.id === hotelId), [hotelId]);
  const [priceChangeReason, setPriceChangeReason] = useState<string | null>(null);
  const priceSectionRef = useRef<HTMLDivElement | null>(null);

  const activeRoom: RoomCategory | undefined = useMemo(() => {
    if (!hotel) return undefined;
    if (selectedHotelId === hotel.id && selectedRoomId) {
      const found = hotel.rooms.find((r) => r.id === selectedRoomId);
      if (found) return found;
    }
    return hotel.rooms[0];
  }, [hotel, selectedHotelId, selectedRoomId]);

  useEffect(() => {
    if (hotel && activeRoom && (selectedHotelId !== hotel.id || selectedRoomId !== activeRoom.id)) {
      selectHotelAndRoom(hotel.id, activeRoom.id);
    }
  }, [hotel, activeRoom, selectedHotelId, selectedRoomId, selectHotelAndRoom]);

  if (!hotel) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#1B3B2B]">Property not found</h1>
        <p className="text-sm text-[#5C635E]">
          This demo hotel listing does not exist. Return to search to view available stays.
        </p>
        <Link
          to="/search"
          className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to stays
        </Link>
      </div>
    );
  }

  const nights = calculateNights(searchCriteria.checkIn, searchCriteria.checkOut);
  const hasValidDates = nights > 0;
  const selectedExtras = OPTIONAL_EXTRAS.filter((ex) => selectedExtraIds.includes(ex.id));

  const breakdown =
    activeRoom && hasValidDates
      ? calculateRoomPriceBreakdown({
          room: activeRoom,
          nights,
          roomCount: searchCriteria.rooms,
          guests: searchCriteria.guests,
          selectedExtras,
          isEstimated: false,
        })
      : null;

  const handleSelectRoom = (room: RoomCategory) => {
    const prevRate = activeRoom?.nightlyRate;
    selectHotelAndRoom(hotel.id, room.id);
    if (prevRate && prevRate !== room.nightlyRate) {
      setPriceChangeReason(
        `Switched room category to "${room.name}" (₹${room.nightlyRate.toLocaleString('en-IN')}/night). Taxes and stay total updated automatically.`
      );
    } else {
      setPriceChangeReason(
        `Selected "${room.name}". Review optional extras and your full payable breakdown below.`
      );
    }
    priceSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDateChange = (field: 'checkIn' | 'checkOut', value: string) => {
    const next = { ...searchCriteria, [field]: value };
    setSearchCriteria(next);
    const nextNights = calculateNights(next.checkIn, next.checkOut);
    if (nextNights > 0) {
      setPriceChangeReason(
        `Stay length updated to ${nextNights} ${nextNights === 1 ? 'night' : 'nights'}. Room subtotal, taxes, mandatory fees, and extras recalculated.`
      );
    }
  };

  const handleGuestsOrRoomsChange = (field: 'guests' | 'rooms', value: number) => {
    const next = { ...searchCriteria, [field]: value };
    setSearchCriteria(next);
    setPriceChangeReason(
      `Updated to ${next.guests} ${next.guests === 1 ? 'guest' : 'guests'} and ${next.rooms} ${
        next.rooms === 1 ? 'room' : 'rooms'
      }. Pricing recalculated below.`
    );
  };

  const handleToggleExtra = (extraId: string) => {
    const extra = OPTIONAL_EXTRAS.find((e) => e.id === extraId);
    const willAdd = !selectedExtraIds.includes(extraId);
    toggleExtraId(extraId);
    if (extra) {
      setPriceChangeReason(
        willAdd
          ? `Added optional "${extra.name}" to your stay total.`
          : `Removed "${extra.name}" from your stay total.`
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C635E]">
        <Link to="/search" className="inline-flex items-center gap-1.5 hover:text-[#1B3B2B] font-medium">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to search results
        </Link>
        <span>Demo Property · {hotel.destination}, {hotel.state}</span>
      </div>

      {/* Property Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C635E]">
            <span className="inline-flex items-center gap-1 text-[#1B3B2B]">
              <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
              {hotel.neighborhood}, {hotel.destination}, {hotel.state}
            </span>
            <span>·</span>
            <span>Fictional Demo Listing</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1B3B2B]">
            {hotel.name}
          </h1>
          <p className="text-sm sm:text-base text-[#4A524D] leading-relaxed">
            {hotel.fullDescription}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#EAE4D7] bg-white px-5 py-3.5 shrink-0">
          <Star className="h-5 w-5 fill-[#C5A059] text-[#C5A059]" />
          <div>
            <p className="text-lg font-bold text-[#1B3B2B] leading-none">
              {hotel.rating.toFixed(1)} <span className="text-xs font-normal text-[#5C635E]">/ 5.0</span>
            </p>
            <p className="text-xs text-[#5C635E] mt-1">{hotel.reviewCount} demo guest reviews</p>
          </div>
        </div>
      </div>

      {/* Property Image Gallery */}
      <HotelGallery hotelName={hotel.name} images={hotel.propertyImages} />

      {/* Property Facilities, Policies & Location */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#EAE4D7] bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
              Property facilities
            </h2>
            <div className="flex flex-wrap gap-2">
              {hotel.facilities.map((facility) => (
                <span
                  key={facility}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF9F5] border border-[#E5DEC9] px-3.5 py-1.5 text-xs font-medium text-[#1F2421]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1B3B2B]" />
                  {facility}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#EAE4D7] bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
              Check-in, check-out & cancellation
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-4 flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1F2421]">Standard Timings</p>
                  <p className="text-xs text-[#5C635E] mt-1">
                    Check-in: {hotel.checkInTime} · Check-out: {hotel.checkOutTime}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-4 flex items-start gap-3">
                <ShieldCheck className="h-4 w-4 text-[#1B3B2B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1F2421]">Property Policy</p>
                  <p className="text-xs text-[#5C635E] mt-1">{hotel.propertyCancellationSummary}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Location & Nearby Attractions */}
        <div className="lg:col-span-5 rounded-2xl border border-[#EAE4D7] bg-white p-6 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            Location & nearby landmarks
          </h2>
          <div className="rounded-xl border border-[#E5DEC9] bg-[#F3EFE6] p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C635E]">
                Location Reference (Demo Map Placeholder)
              </p>
              <p className="text-sm font-medium text-[#1B3B2B] mt-1">
                {hotel.neighborhood}, {hotel.destination}
              </p>
              <p className="text-xs text-[#5C635E] font-mono mt-0.5">{hotel.coordinatesLabel}</p>
            </div>
            <div className="h-11 w-11 rounded-full bg-white border border-[#DFD7C6] flex items-center justify-center text-[#1B3B2B] shrink-0">
              <Navigation className="h-5 w-5 text-[#C5A059]" />
            </div>
          </div>

          <ul className="space-y-2.5">
            {hotel.nearbyAttractions.map((spot) => (
              <li
                key={spot.name}
                className="flex items-center justify-between text-sm border-b border-[#F3EFE6] pb-2 last:border-none last:pb-0"
              >
                <div>
                  <p className="font-medium text-[#1F2421]">{spot.name}</p>
                  <p className="text-xs text-[#5C635E]">{spot.category}</p>
                </div>
                <span className="rounded-full bg-[#FBF9F5] border border-[#E5DEC9] px-2.5 py-0.5 text-xs font-medium text-[#1B3B2B]">
                  {spot.distance}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stay Configuration Bar for Room Selection */}
      <section className="rounded-2xl border border-[#DFD7C6] bg-[#F3EFE6] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]">
              Page D · Room Selection & Room Clarity
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#1B3B2B] mt-0.5">
              Choose your exact room category
            </h2>
          </div>
          <span className="text-xs text-[#5C635E]">
            Changing dates or guests immediately updates every room&apos;s total below.
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white rounded-xl border border-[#E5DEC9] p-3.5">
          <div>
            <label htmlFor="detail-checkin" className="block text-[11px] font-semibold uppercase text-[#5C635E] mb-1">
              Check-in
            </label>
            <input
              id="detail-checkin"
              type="date"
              value={searchCriteria.checkIn}
              onChange={(e) => handleDateChange('checkIn', e.target.value)}
              className="w-full rounded-lg border border-[#DDD5C4] px-2.5 py-1.5 text-xs"
            />
          </div>
          <div>
            <label htmlFor="detail-checkout" className="block text-[11px] font-semibold uppercase text-[#5C635E] mb-1">
              Check-out
            </label>
            <input
              id="detail-checkout"
              type="date"
              value={searchCriteria.checkOut}
              onChange={(e) => handleDateChange('checkOut', e.target.value)}
              className="w-full rounded-lg border border-[#DDD5C4] px-2.5 py-1.5 text-xs"
            />
          </div>
          <div>
            <label htmlFor="detail-guests" className="block text-[11px] font-semibold uppercase text-[#5C635E] mb-1">
              Guests
            </label>
            <select
              id="detail-guests"
              value={searchCriteria.guests}
              onChange={(e) => handleGuestsOrRoomsChange('guests', Number(e.target.value))}
              className="w-full rounded-lg border border-[#DDD5C4] px-2.5 py-1.5 text-xs"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="detail-rooms" className="block text-[11px] font-semibold uppercase text-[#5C635E] mb-1">
              Rooms
            </label>
            <select
              id="detail-rooms"
              value={searchCriteria.rooms}
              onChange={(e) => handleGuestsOrRoomsChange('rooms', Number(e.target.value))}
              className="w-full rounded-lg border border-[#DDD5C4] px-2.5 py-1.5 text-xs"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Room' : 'Rooms'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!hasValidDates && (
          <div role="alert" className="flex items-center gap-2 rounded-xl bg-[#FDF2F2] border border-[#F2CACA] px-4 py-2.5 text-xs text-[#9B2C2C]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>Please choose a check-out date at least 1 night after check-in to calculate your stay price.</span>
          </div>
        )}

        <AttributeStatusLegend />
      </section>

      {/* Room Categories List */}
      <section className="space-y-6" aria-label="Available Room Categories">
        {hotel.rooms.map((room) => (
          <RoomCard
            key={room.id}
            hotelId={hotel.id}
            room={room}
            searchCriteria={searchCriteria}
            isSelected={activeRoom?.id === room.id}
            onSelect={handleSelectRoom}
          />
        ))}
      </section>

      {/* Page F — Optional Extras & Transparent Price Breakdown */}
      {activeRoom && (
        <section ref={priceSectionRef} className="pt-4 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
              Page F · Transparent Price Breakdown
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#1B3B2B] mt-1">
              Review your total before checkout
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <OptionalExtras
                extras={OPTIONAL_EXTRAS}
                selectedIds={selectedExtraIds}
                onToggle={handleToggleExtra}
                nights={Math.max(1, nights)}
                guests={searchCriteria.guests}
                roomCount={searchCriteria.rooms}
              />
            </div>

            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
              {breakdown ? (
                <>
                  <PriceBreakdown
                    breakdown={breakdown}
                    roomName={activeRoom.name}
                    priceChangeReason={priceChangeReason}
                    mode="review"
                  />
                  <button
                    type="button"
                    onClick={() => navigate('/checkout')}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-sm font-semibold text-[#FBF9F5] hover:bg-[#12281D] transition-colors shadow-md cursor-pointer"
                  >
                    <span>Continue to Checkout</span>
                    <ArrowRight className="h-4 w-4 text-[#C5A059]" />
                  </button>
                </>
              ) : (
                <div className="rounded-2xl border border-[#EAE4D7] bg-white p-6 text-sm text-[#6D5321]">
                  Price breakdown available once valid check-in and check-out dates are selected above.
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Guest Reviews */}
      <section className="space-y-5 pt-4 border-t border-[#EAE4D7]">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            Guest reflections (Demo Sample Reviews)
          </h2>
          <p className="text-xs text-[#5C635E] mt-0.5">
            Illustrative feedback structured by the exact room category booked.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {hotel.reviews.map((rev) => (
            <article key={rev.id} className="rounded-2xl border border-[#EAE4D7] bg-white p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-sm text-[#1F2421]">{rev.author}</p>
                  <p className="text-xs text-[#5C635E]">
                    {rev.stayType} · {rev.date} · Booked: <strong>{rev.roomBooked}</strong>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EFE6] px-2.5 py-1 text-xs font-semibold text-[#1B3B2B]">
                  <Star className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                  {rev.rating.toFixed(1)}
                </span>
              </div>
              <p className="text-sm text-[#4A524D] leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
              <p className="text-xs font-medium text-[#1B3B2B] bg-[#F3F8F5] rounded-lg px-3 py-1.5 border border-[#C5DEC9]">
                Clarity highlight: {rev.clarityHighlight}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
