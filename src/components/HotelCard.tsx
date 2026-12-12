import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowRight, Eye, ShieldCheck } from 'lucide-react';
import { Hotel, SearchCriteria } from '../types/voyra';
import { calculateNights, calculateRoomPriceBreakdown, formatINR } from '../utils/pricing';

interface HotelCardProps {
  hotel: Hotel;
  searchCriteria: SearchCriteria;
}

export const HotelCard: React.FC<HotelCardProps> = ({ hotel, searchCriteria }) => {
  const nights = calculateNights(searchCriteria.checkIn, searchCriteria.checkOut);
  const sortedRooms = [...hotel.rooms].sort((a, b) => a.nightlyRate - b.nightlyRate);
  const startingRoom = sortedRooms[0];

  const hasValidDates = nights > 0 && searchCriteria.rooms > 0;
  const estimatedBreakdown =
    hasValidDates && startingRoom
      ? calculateRoomPriceBreakdown({
          room: startingRoom,
          nights,
          roomCount: searchCriteria.rooms,
          guests: searchCriteria.guests,
          selectedExtras: [],
          isEstimated: true,
        })
      : null;

  const uniqueFeatures = Array.from(
    new Set(hotel.rooms.flatMap((r) => [r.viewCategory, r.hasBalcony ? 'Balcony options' : r.bedConfiguration]))
  ).slice(0, 4);

  return (
    <article className="voyra-card overflow-hidden flex flex-col md:flex-row">
      {/* Property Photograph */}
      <div className="md:w-72 lg:w-80 shrink-0 relative overflow-hidden bg-[#EAE4D7]">
        <img
          src={hotel.heroImage}
          alt={`${hotel.name} exterior in ${hotel.destination}`}
          className="h-56 md:h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#1B3B2B]/90 backdrop-blur-xs px-2.5 py-1 text-[11px] font-medium text-[#FBF9F5]">
          Demo Property
        </span>
      </div>

      {/* Property Content */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#5C635E]">
                <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>
                  {hotel.neighborhood}, {hotel.destination}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B] mt-1">
                <Link to={`/hotels/${hotel.id}`} className="hover:underline decoration-[#C5A059] underline-offset-4">
                  {hotel.name}
                </Link>
              </h3>
            </div>

            <div className="flex items-center gap-1.5 rounded-xl bg-[#F3EFE6] px-3 py-1.5 border border-[#E6DFD1]">
              <Star className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
              <span className="text-sm font-semibold text-[#1F2421]">{hotel.rating.toFixed(1)}</span>
              <span className="text-xs text-[#5C635E]">({hotel.reviewCount} demo)</span>
            </div>
          </div>

          <p className="mt-2.5 text-sm text-[#4A524D] leading-relaxed line-clamp-2">
            {hotel.shortDescription}
          </p>

          {/* Available room categories */}
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E] mb-1.5">
              Available Room Categories ({hotel.rooms.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {hotel.rooms.map((room) => (
                <span
                  key={room.id}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#FBF9F5] border border-[#E5DEC9] px-2.5 py-1 text-xs text-[#1F2421]"
                >
                  <span>{room.name}</span>
                  <span className="text-[#7A756B]">• {formatINR(room.nightlyRate)}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Main room features */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#5C635E]">
            {uniqueFeatures.map((feat) => (
              <span key={feat} className="inline-flex items-center gap-1">
                <Eye className="h-3 w-3 text-[#C5A059]" />
                {feat}
              </span>
            ))}
          </div>
        </div>

        {/* Transparent Pricing Footer */}
        <div className="pt-4 border-t border-[#EAE4D7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs font-medium text-[#5C635E]">Starting from</span>
              <span className="text-xl font-bold text-[#1B3B2B]">{formatINR(startingRoom.nightlyRate)}</span>
              <span className="text-xs text-[#5C635E]">/ night</span>
            </div>

            {estimatedBreakdown ? (
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#1F2421]">
                  Estimated total for your selected stay:{' '}
                  <span className="text-[#1B3B2B]">{formatINR(estimatedBreakdown.mandatoryTotalBeforeExtras)}</span>
                </p>
                <p className="text-[11px] text-[#5C635E] flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1B3B2B]" />
                  <span>
                    Includes {formatINR(estimatedBreakdown.roomSubtotal)} room ({nights}{' '}
                    {nights === 1 ? 'night' : 'nights'}, {searchCriteria.rooms}{' '}
                    {searchCriteria.rooms === 1 ? 'room' : 'rooms'}) + {formatINR(estimatedBreakdown.taxes)} taxes +{' '}
                    {formatINR(estimatedBreakdown.mandatoryFees)} mandatory fees
                  </span>
                </p>
              </div>
            ) : (
              <p className="text-xs font-medium text-[#6D5321]">
                Price breakdown available after room selection
              </p>
            )}
          </div>

          <Link
            to={`/hotels/${hotel.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-[#12281D] transition-colors shrink-0"
          >
            <span>View Rooms</span>
            <ArrowRight className="h-4 w-4 text-[#C5A059]" />
          </Link>
        </div>
      </div>
    </article>
  );
};
