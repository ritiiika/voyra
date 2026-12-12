import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BedDouble,
  Maximize2,
  Bath,
  Eye,
  Users,
  Utensils,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Camera,
  Check,
  Building,
} from 'lucide-react';
import { RoomCategory, SearchCriteria } from '../types/voyra';
import { calculateNights, calculateRoomPriceBreakdown, formatINR } from '../utils/pricing';
import { RoomAttributeBadge } from './RoomAttributeBadge';

interface RoomCardProps {
  hotelId: string;
  room: RoomCategory;
  searchCriteria: SearchCriteria;
  isSelected: boolean;
  onSelect: (room: RoomCategory) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  hotelId,
  room,
  searchCriteria,
  isSelected,
  onSelect,
}) => {
  const [imgIdx, setImgIdx] = useState(0);
  const nights = calculateNights(searchCriteria.checkIn, searchCriteria.checkOut);
  const hasValidDates = nights > 0;

  const breakdown = hasValidDates
    ? calculateRoomPriceBreakdown({
        room,
        nights,
        roomCount: searchCriteria.rooms,
        guests: searchCriteria.guests,
        selectedExtras: [],
        isEstimated: true,
      })
    : null;

  const capacityExceeded =
    searchCriteria.guests > room.maxGuests * Math.max(1, searchCriteria.rooms);

  const currentImage = room.images[imgIdx] || room.images[0];

  return (
    <article
      className={`rounded-2xl border bg-white overflow-hidden transition-all ${
        isSelected
          ? 'border-[#1B3B2B] ring-2 ring-[#1B3B2B]/20 shadow-md'
          : 'border-[#E5DEC9] shadow-sm hover:border-[#C5A059]'
      }`}
    >
      <div className="grid lg:grid-cols-12">
        {/* Room-Specific Image Gallery */}
        <div className="lg:col-span-5 bg-[#F3EFE6] flex flex-col">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE4D7]">
            <img
              src={currentImage.url}
              alt={`${room.name} — ${currentImage.caption}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <span className="absolute top-3 left-3 rounded-full bg-[#1B3B2B]/90 px-2.5 py-1 text-[11px] font-medium text-[#FBF9F5]">
              Category Photo: {room.name}
            </span>

            {room.images.length > 1 && (
              <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={() => setImgIdx((prev) => (prev === 0 ? room.images.length - 1 : prev - 1))}
                  className="pointer-events-auto rounded-full bg-white/90 p-1.5 text-[#1F2421] shadow hover:bg-white cursor-pointer"
                  aria-label="Previous room photo"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setImgIdx((prev) => (prev === room.images.length - 1 ? 0 : prev + 1))}
                  className="pointer-events-auto rounded-full bg-white/90 p-1.5 text-[#1F2421] shadow hover:bg-white cursor-pointer"
                  aria-label="Next room photo"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-white flex items-center justify-between gap-2">
              <span className="text-xs truncate">{currentImage.angleLabel}</span>
              <Link
                to={`/hotels/${hotelId}/rooms/${room.id}/preview`}
                className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-xs px-2.5 py-1 text-[11px] font-medium text-white hover:bg-white/30 transition-colors shrink-0"
              >
                <Camera className="h-3 w-3" />
                Room Preview
              </Link>
            </div>
          </div>

          {room.images.length > 1 && (
            <div className="flex gap-2 p-2.5 bg-[#FBF9F5] border-t border-[#EAE4D7] overflow-x-auto">
              {room.images.map((img, i) => (
                <button
                  key={img.angleLabel + i}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`shrink-0 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                    i === imgIdx ? 'border-[#1B3B2B] ring-1 ring-[#1B3B2B]' : 'border-[#E5DEC9] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.caption} className="h-12 w-16 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Room Details & Transparency Panel */}
        <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">{room.name}</h3>
                <p className="text-xs text-[#5C635E] mt-0.5">{room.shortTagline}</p>
              </div>
              {isSelected && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1B3B2B] px-3 py-1 text-xs font-medium text-[#FBF9F5]">
                  <Check className="h-3.5 w-3.5 text-[#C5A059]" />
                  Selected Room
                </span>
              )}
            </div>

            <p className="text-sm text-[#4A524D] leading-relaxed">{room.description}</p>

            {/* Key Specifications Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-2.5 flex items-center gap-2">
                <Maximize2 className="h-4 w-4 text-[#C5A059] shrink-0" />
                <span>{room.sizeSqFt} sq ft</span>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-2.5 flex items-center gap-2">
                <BedDouble className="h-4 w-4 text-[#C5A059] shrink-0" />
                <span className="truncate" title={room.bedConfiguration}>{room.bedConfiguration}</span>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-2.5 flex items-center gap-2">
                <Bath className="h-4 w-4 text-[#C5A059] shrink-0" />
                <span className="truncate" title={room.bathroomType}>{room.bathroomType}</span>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-2.5 flex items-center gap-2">
                <Users className="h-4 w-4 text-[#C5A059] shrink-0" />
                <span>Max {room.maxGuests} guests/room</span>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-2.5 flex items-center gap-2">
                <Utensils className="h-4 w-4 text-[#C5A059] shrink-0" />
                <span className="truncate" title={room.mealPlan}>{room.mealPlan}</span>
              </div>
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-2.5 flex items-center gap-2">
                <Building className="h-4 w-4 text-[#C5A059] shrink-0" />
                <span>{room.hasBalcony ? room.balconyDetails || 'Private balcony' : 'No balcony'}</span>
              </div>
            </div>

            {/* View & Floor with explicit Confirmation States */}
            <div className="rounded-xl border border-[#EAE4D7] bg-[#FBF9F5] p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-medium text-[#1F2421]">
                  <Eye className="h-4 w-4 text-[#1B3B2B]" />
                  <span>{room.viewCategory}</span>
                </div>
                <RoomAttributeBadge status={room.viewStatus} compact />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-medium text-[#1F2421]">
                  <Building className="h-4 w-4 text-[#1B3B2B]" />
                  <span>{room.floorInfo}</span>
                </div>
                <RoomAttributeBadge status={room.floorStatus} compact />
              </div>
            </div>

            {/* Prominent "What you're booking" Section */}
            <div className="rounded-xl border border-[#C5DEC9] bg-[#F3F8F5] p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B] mb-2">
                What you&apos;re booking
              </p>
              <ul className="space-y-1.5 text-xs text-[#2B3A31]">
                {room.whatYouAreBookingSummary.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#1B3B2B] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 pt-2 border-t border-[#D7E8DC] text-[11px] text-[#4A524D]">
                <strong>Cancellation:</strong> {room.cancellationPolicy}
              </p>
            </div>

            {/* Included Amenities */}
            <div className="flex flex-wrap gap-1.5">
              {room.includedAmenities.map((am) => (
                <span
                  key={am}
                  className="rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-[11px] text-[#4A524D]"
                >
                  {am}
                </span>
              ))}
            </div>

            {capacityExceeded && (
              <div className="rounded-xl bg-[#FDF5E6] border border-[#E5C98B] px-3 py-2 text-xs text-[#6D5321]">
                Note: Your search specifies {searchCriteria.guests} guests across {searchCriteria.rooms}{' '}
                {searchCriteria.rooms === 1 ? 'room' : 'rooms'}. This category fits up to {room.maxGuests} guests per room — consider increasing rooms or adding an extra bed.
              </div>
            )}
          </div>

          {/* Pricing & CTAs */}
          <div className="pt-4 border-t border-[#EAE4D7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-[#1B3B2B]">{formatINR(room.nightlyRate)}</span>
                <span className="text-xs text-[#5C635E]">/ night (base rate)</span>
              </div>
              {breakdown ? (
                <p className="text-xs text-[#4A524D] mt-0.5">
                  Stay total before extras:{' '}
                  <strong className="text-[#1B3B2B]">{formatINR(breakdown.mandatoryTotalBeforeExtras)}</strong>{' '}
                  ({nights} {nights === 1 ? 'night' : 'nights'}, taxes & mandatory fees included)
                </p>
              ) : (
                <p className="text-xs text-[#6D5321] mt-0.5">
                  Select valid check-in & check-out dates to compute stay total
                </p>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                to={`/hotels/${hotelId}/rooms/${room.id}/preview`}
                className="rounded-full border border-[#D7CEBC] bg-white px-4 py-2 text-xs font-semibold text-[#1F2421] hover:border-[#1B3B2B] transition-colors"
              >
                Open Preview
              </Link>
              <button
                type="button"
                onClick={() => onSelect(room)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#C5A059] text-[#12281D] hover:bg-[#B89249]'
                    : 'bg-[#1B3B2B] text-[#FBF9F5] hover:bg-[#12281D]'
                }`}
              >
                {isSelected ? 'Selected — Review Price' : 'Select Room'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
