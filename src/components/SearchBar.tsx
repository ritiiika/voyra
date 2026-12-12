import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Search, Users, DoorOpen, AlertCircle } from 'lucide-react';
import { useVoyra } from '../context/VoyraContext';
import { calculateNights } from '../utils/pricing';

interface SearchBarProps {
  compact?: boolean;
  onSearchComplete?: () => void;
}

const DESTINATIONS_LIST = ['All Destinations', 'Jaipur', 'Goa', 'Manali', 'Delhi', 'Udaipur', 'Rishikesh'];

export const SearchBar: React.FC<SearchBarProps> = ({ compact = false, onSearchComplete }) => {
  const { searchCriteria, setSearchCriteria } = useVoyra();
  const navigate = useNavigate();

  const [destination, setDestination] = useState(searchCriteria.destination);
  const [checkIn, setCheckIn] = useState(searchCriteria.checkIn);
  const [checkOut, setCheckOut] = useState(searchCriteria.checkOut);
  const [guests, setGuests] = useState(searchCriteria.guests);
  const [rooms, setRooms] = useState(searchCriteria.rooms);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nights = calculateNights(checkIn, checkOut);
    if (nights <= 0) {
      setError('Check-out date must be at least 1 night after check-in.');
      return;
    }
    if (guests < 1 || rooms < 1) {
      setError('Please select at least 1 guest and 1 room.');
      return;
    }
    setError(null);

    const normalizedDest = destination === 'All Destinations' ? '' : destination.trim();
    const next = {
      destination: normalizedDest,
      checkIn,
      checkOut,
      guests,
      rooms,
    };
    setSearchCriteria(next);

    if (onSearchComplete) {
      onSearchComplete();
    } else {
      const params = new URLSearchParams();
      if (normalizedDest) params.set('destination', normalizedDest);
      params.set('checkIn', checkIn);
      params.set('checkOut', checkOut);
      params.set('guests', String(guests));
      params.set('rooms', String(rooms));
      navigate(`/search?${params.toString()}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl bg-white border border-[#E5DEC9] shadow-lg shadow-[#1B3B2B]/5 ${
        compact ? 'p-3 sm:p-4' : 'p-4 sm:p-6'
      }`}
      aria-label="Hotel Search"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 items-end">
        {/* Destination */}
        <div className="lg:col-span-3">
          <label htmlFor="voyra-dest" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C635E] mb-1.5">
            Destination
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1B3B2B]" />
            <input
              id="voyra-dest"
              list="voyra-destination-options"
              type="text"
              placeholder="Jaipur, Goa, Manali..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] pl-9 pr-3 py-2.5 text-sm text-[#1F2421] placeholder:text-[#8E897E] focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
            />
            <datalist id="voyra-destination-options">
              {DESTINATIONS_LIST.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Check-in */}
        <div className="lg:col-span-2">
          <label htmlFor="voyra-checkin" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C635E] mb-1.5">
            Check-in
          </label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1B3B2B]" />
            <input
              id="voyra-checkin"
              type="date"
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setError(null);
              }}
              className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] pl-9 pr-2.5 py-2.5 text-sm text-[#1F2421] focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Check-out */}
        <div className="lg:col-span-2">
          <label htmlFor="voyra-checkout" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C635E] mb-1.5">
            Check-out
          </label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1B3B2B]" />
            <input
              id="voyra-checkout"
              type="date"
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setError(null);
              }}
              className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] pl-9 pr-2.5 py-2.5 text-sm text-[#1F2421] focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Guests */}
        <div className="lg:col-span-2">
          <label htmlFor="voyra-guests" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C635E] mb-1.5">
            Guests
          </label>
          <div className="relative">
            <Users className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1B3B2B]" />
            <select
              id="voyra-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] pl-9 pr-3 py-2.5 text-sm text-[#1F2421] focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Rooms */}
        <div className="lg:col-span-1">
          <label htmlFor="voyra-rooms" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C635E] mb-1.5">
            Rooms
          </label>
          <div className="relative">
            <DoorOpen className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1B3B2B]" />
            <select
              id="voyra-rooms"
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] pl-8 pr-2 py-2.5 text-sm text-[#1F2421] focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search CTA */}
        <div className="lg:col-span-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B3B2B] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] hover:bg-[#12281D] transition-colors shadow-sm cursor-pointer"
          >
            <Search className="h-4 w-4 text-[#C5A059]" />
            <span>Search stays</span>
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="mt-3 flex items-center gap-2 rounded-lg bg-[#FDF2F2] border border-[#F2CACA] px-3 py-2 text-xs text-[#9B2C2C]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </form>
  );
};
