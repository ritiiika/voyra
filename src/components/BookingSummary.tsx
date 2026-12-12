import React from 'react';
import { Calendar, Users, DoorOpen, MapPin, ShieldCheck } from 'lucide-react';
import { Hotel, RoomCategory, SearchCriteria } from '../types/voyra';
import { formatDisplayDate } from '../utils/pricing';
import { RoomAttributeBadge } from './RoomAttributeBadge';

interface BookingSummaryProps {
  hotel: Hotel;
  room: RoomCategory;
  searchCriteria: SearchCriteria;
  nights: number;
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  hotel,
  room,
  searchCriteria,
  nights,
}) => {
  return (
    <div className="rounded-2xl border border-[#EAE4D7] bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row gap-4">
        <img
          src={room.images[0]?.url || hotel.heroImage}
          alt={room.name}
          className="h-28 w-full sm:w-36 rounded-xl object-cover shrink-0 border border-[#E5DEC9]"
        />
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-[#5C635E]">
            <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>
              {hotel.neighborhood}, {hotel.destination}
            </span>
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#1B3B2B]">{hotel.name}</h3>
          <p className="text-sm font-medium text-[#1F2421]">
            Room Category: <span className="text-[#1B3B2B]">{room.name}</span>
          </p>
          <p className="text-xs text-[#5C635E]">
            {room.sizeSqFt} sq ft · {room.bedConfiguration} · {room.mealPlan}
          </p>
        </div>
      </div>

      {/* Stay Details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#EAE4D7] text-xs">
        <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
          <div className="flex items-center gap-1.5 text-[#5C635E] mb-1">
            <Calendar className="h-3.5 w-3.5 text-[#1B3B2B]" />
            <span>Check-in</span>
          </div>
          <p className="font-semibold text-[#1F2421]">{formatDisplayDate(searchCriteria.checkIn)}</p>
          <p className="text-[11px] text-[#5C635E] mt-0.5">From {hotel.checkInTime}</p>
        </div>

        <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
          <div className="flex items-center gap-1.5 text-[#5C635E] mb-1">
            <Calendar className="h-3.5 w-3.5 text-[#1B3B2B]" />
            <span>Check-out</span>
          </div>
          <p className="font-semibold text-[#1F2421]">{formatDisplayDate(searchCriteria.checkOut)}</p>
          <p className="text-[11px] text-[#5C635E] mt-0.5">Until {hotel.checkOutTime}</p>
        </div>

        <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
          <div className="flex items-center gap-1.5 text-[#5C635E] mb-1">
            <Users className="h-3.5 w-3.5 text-[#1B3B2B]" />
            <span>Stay Configuration</span>
          </div>
          <p className="font-semibold text-[#1F2421]">
            {nights} {nights === 1 ? 'Night' : 'Nights'} · {searchCriteria.guests}{' '}
            {searchCriteria.guests === 1 ? 'Guest' : 'Guests'}
          </p>
          <p className="text-[11px] text-[#5C635E] mt-0.5 inline-flex items-center gap-1">
            <DoorOpen className="h-3 w-3" /> {searchCriteria.rooms}{' '}
            {searchCriteria.rooms === 1 ? 'Room' : 'Rooms'}
          </p>
        </div>
      </div>

      {/* Room Attributes Confirmation Check */}
      <div className="pt-4 border-t border-[#EAE4D7] space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5C635E]">
          Room Clarity Check — Confirmed vs Subject to Availability
        </p>
        <div className="space-y-2">
          {room.attributes.slice(0, 4).map((attr) => (
            <div
              key={attr.id}
              className="flex flex-wrap items-center justify-between gap-2 text-xs rounded-lg bg-[#FBF9F5] px-3 py-2 border border-[#EAE4D7]"
            >
              <span>
                <strong className="text-[#1F2421]">{attr.label}:</strong>{' '}
                <span className="text-[#4A524D]">{attr.value}</span>
              </span>
              <RoomAttributeBadge status={attr.status} compact />
            </div>
          ))}
        </div>
      </div>

      {/* Cancellation Policy */}
      <div className="flex items-start gap-2 rounded-xl bg-[#F3F8F5] border border-[#C5DEC9] p-3.5 text-xs text-[#1B3B2B]">
        <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Cancellation Policy:</span> {room.cancellationPolicy}
        </div>
      </div>
    </div>
  );
};
