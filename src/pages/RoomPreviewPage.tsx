import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, Maximize2, BedDouble, Bath, Building } from 'lucide-react';
import { HOTELS } from '../data/hotels';
import { useVoyra } from '../context/VoyraContext';
import { RoomGallery } from '../components/RoomGallery';
import { RoomAttributeBadge, AttributeStatusLegend } from '../components/RoomAttributeBadge';
import { calculateNights, calculateRoomPriceBreakdown, formatINR } from '../utils/pricing';

export const RoomPreviewPage: React.FC = () => {
  const { hotelId, roomId } = useParams<{ hotelId: string; roomId: string }>();
  const navigate = useNavigate();
  const { searchCriteria, selectHotelAndRoom } = useVoyra();

  const hotel = HOTELS.find((h) => h.id === hotelId);
  const room = hotel?.rooms.find((r) => r.id === roomId);

  if (!hotel || !room) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#1B3B2B]">Room preview unavailable</h1>
        <Link
          to="/search"
          className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Explore stays
        </Link>
      </div>
    );
  }

  const nights = calculateNights(searchCriteria.checkIn, searchCriteria.checkOut);
  const breakdown =
    nights > 0
      ? calculateRoomPriceBreakdown({
          room,
          nights,
          roomCount: searchCriteria.rooms,
          guests: searchCriteria.guests,
          selectedExtras: [],
          isEstimated: true,
        })
      : null;

  const handleSelectThisRoom = () => {
    selectHotelAndRoom(hotel.id, room.id);
    navigate('/checkout');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C635E]">
        <Link
          to={`/hotels/${hotel.id}`}
          className="inline-flex items-center gap-1.5 hover:text-[#1B3B2B] font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {hotel.name}
        </Link>
        <span>Page E · Dedicated Room Preview</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            {hotel.name} · {hotel.destination}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B3B2B] mt-1">
            {room.name}
          </h1>
          <p className="text-sm text-[#4A524D] mt-1">{room.shortTagline}</p>
        </div>

        <button
          type="button"
          onClick={handleSelectThisRoom}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#12281D] transition-colors shadow-sm cursor-pointer shrink-0"
        >
          <CheckCircle2 className="h-4 w-4 text-[#C5A059]" />
          <span>Select this room</span>
        </button>
      </div>

      {/* Room Photo Preview Gallery */}
      <RoomGallery roomName={room.name} images={room.images} />

      {/* Room Specifications & View Clarity */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#EAE4D7] bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
              Room specifications & view confirmation
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3.5 flex items-center gap-2.5">
                <Maximize2 className="h-4 w-4 text-[#C5A059]" />
                <div>
                  <p className="text-[#5C635E]">Dimensions</p>
                  <p className="font-semibold text-[#1F2421]">{room.sizeSqFt} sq ft</p>
                </div>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3.5 flex items-center gap-2.5">
                <BedDouble className="h-4 w-4 text-[#C5A059]" />
                <div>
                  <p className="text-[#5C635E]">Bed Configuration</p>
                  <p className="font-semibold text-[#1F2421]">{room.bedConfiguration}</p>
                </div>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3.5 flex items-center gap-2.5">
                <Bath className="h-4 w-4 text-[#C5A059]" />
                <div>
                  <p className="text-[#5C635E]">Bathroom</p>
                  <p className="font-semibold text-[#1F2421]">{room.bathroomType}</p>
                </div>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3.5 flex items-center gap-2.5">
                <Building className="h-4 w-4 text-[#C5A059]" />
                <div>
                  <p className="text-[#5C635E]">Outdoor Space</p>
                  <p className="font-semibold text-[#1F2421]">
                    {room.hasBalcony ? room.balconyDetails || 'Private balcony' : 'No balcony'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              {room.attributes.map((attr) => (
                <div
                  key={attr.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Eye className="h-3.5 w-3.5 text-[#1B3B2B]" />
                    <span>
                      <strong className="text-[#1F2421]">{attr.label}:</strong>{' '}
                      <span className="text-[#4A524D]">{attr.value}</span>
                    </span>
                  </div>
                  <RoomAttributeBadge status={attr.status} compact />
                </div>
              ))}
            </div>
          </div>

          <AttributeStatusLegend />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#EAE4D7] bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">Included facilities</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#4A524D]">
              {room.includedAmenities.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1B3B2B] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#EAE4D7] text-xs text-[#4A524D] space-y-1">
              <p><strong>Meal Plan:</strong> {room.mealPlan}</p>
              <p><strong>Cancellation:</strong> {room.cancellationPolicy}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DFD7C6] bg-[#F3EFE6] p-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C635E]">
                Starting Room Rate
              </span>
              <span className="font-serif text-2xl font-bold text-[#1B3B2B]">
                {formatINR(room.nightlyRate)} / night
              </span>
            </div>
            {breakdown && (
              <p className="text-xs text-[#4A524D]">
                Estimated total for {breakdown.nights} {breakdown.nights === 1 ? 'night' : 'nights'} (incl.{' '}
                {formatINR(breakdown.taxes)} taxes & {formatINR(breakdown.mandatoryFees)} mandatory fees):{' '}
                <strong className="text-[#1B3B2B]">{formatINR(breakdown.mandatoryTotalBeforeExtras)}</strong>
              </p>
            )}
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleSelectThisRoom}
                className="w-full rounded-full bg-[#1B3B2B] px-5 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#12281D] cursor-pointer"
              >
                Select this room
              </button>
              <Link
                to={`/hotels/${hotel.id}`}
                className="w-full text-center rounded-full border border-[#D7CEBC] bg-white px-5 py-2.5 text-xs font-semibold text-[#1F2421] hover:border-[#1B3B2B]"
              >
                Compare with other rooms at {hotel.name}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
