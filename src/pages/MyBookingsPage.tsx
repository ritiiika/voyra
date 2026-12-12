import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, BookmarkX, Info, XCircle } from 'lucide-react';
import { useVoyra } from '../context/VoyraContext';
import { formatDisplayDate, formatINR } from '../utils/pricing';

export const MyBookingsPage: React.FC = () => {
  const { bookings, cancelBookingByRef } = useVoyra();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#EAE4D7] pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            Local Demo Reservations
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B3B2B] mt-1">
            My Bookings
          </h1>
        </div>
        <Link
          to="/search"
          className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-[#12281D] shrink-0"
        >
          <span>Book another stay</span>
          <ArrowRight className="h-4 w-4 text-[#C5A059]" />
        </Link>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-[#E2D2B0] bg-[#F5EFE2] px-4 py-3 text-xs text-[#5A441A]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#8A6A28]" />
        <span>
          Demo reservations are saved in your browser&apos;s LocalStorage. They are frontend demonstrations and not live hotel reservations.
        </span>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE4D7] bg-white p-12 text-center space-y-4">
          <div className="mx-auto h-14 w-14 rounded-full bg-[#F3EFE6] flex items-center justify-center text-[#1B3B2B]">
            <BookmarkX className="h-7 w-7" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            No demo bookings saved yet
          </h2>
          <p className="text-sm text-[#5C635E] max-w-md mx-auto">
            Explore our fictional properties, inspect room-level confirmation badges, customise optional extras, and complete a demo booking to see it persisted here.
          </p>
          <div className="pt-2">
            <Link
              to="/search"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-semibold text-[#FBF9F5]"
            >
              <span>Explore stays</span>
              <ArrowRight className="h-4 w-4 text-[#C5A059]" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {bookings.map((b) => {
            const isCancelled = b.status === 'Cancelled (Demo)';
            return (
              <article key={b.bookingReference} className="voyra-card p-5 sm:p-6">
                <div className="flex flex-col md:flex-row gap-5 justify-between">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <img
                      src={b.roomImage}
                      alt={b.roomName}
                      className="h-28 w-full sm:w-36 rounded-xl object-cover border border-[#E5DEC9] shrink-0"
                    />
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                            isCancelled
                              ? 'bg-[#FDF2F2] text-[#9B2C2C] border-[#F2CACA]'
                              : 'bg-[#E9F2EC] text-[#1B3B2B] border-[#C5DEC9]'
                          }`}
                        >
                          {b.status}
                        </span>
                        <span className="font-mono text-xs text-[#5C635E]">{b.bookingReference}</span>
                      </div>

                      <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                        {b.hotelName}
                      </h2>
                      <p className="text-sm font-medium text-[#1F2421]">{b.roomName}</p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C635E] pt-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                          {b.hotelNeighborhood}, {b.hotelDestination}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#1B3B2B]" />
                          {formatDisplayDate(b.checkIn)} → {formatDisplayDate(b.checkOut)} ({b.nights}{' '}
                          {b.nights === 1 ? 'night' : 'nights'})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between items-start md:items-end gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-[#EAE4D7] shrink-0">
                    <div className="md:text-right">
                      <p className="text-[11px] uppercase tracking-wider text-[#5C635E]">
                        Total payable (Demo)
                      </p>
                      <p className="font-serif text-2xl font-bold text-[#1B3B2B]">
                        {formatINR(b.priceBreakdown.totalPayable)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {!isCancelled && (
                        <button
                          type="button"
                          onClick={() => cancelBookingByRef(b.bookingReference)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C9C9] bg-white px-3.5 py-2 text-xs font-medium text-[#9B2C2C] hover:bg-[#FDF2F2] cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Cancel Demo
                        </button>
                      )}
                      <Link
                        to={`/confirmation/${b.bookingReference}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3B2B] px-4 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#12281D]"
                      >
                        <span>View booking details</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C5A059]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
