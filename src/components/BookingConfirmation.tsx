import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { DemoBooking } from '../types/voyra';
import { formatDisplayDate, formatINR } from '../utils/pricing';
import { RoomAttributeBadge } from './RoomAttributeBadge';

interface BookingConfirmationProps {
  booking: DemoBooking;
}

export const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ booking }) => {
  return (
    <div className="space-y-6">
      {/* Confirmation Hero Card */}
      <div className="rounded-2xl border border-[#C5DEC9] bg-[#F3F8F5] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1B3B2B] text-[#C5A059]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-white border border-[#C5DEC9] px-3 py-0.5 text-[11px] font-semibold text-[#1B3B2B] mb-2">
                {booking.status}
              </span>
              <h1 className="font-serif text-3xl font-semibold text-[#1B3B2B]">
                Demo booking saved
              </h1>
              <p className="text-sm text-[#4A524D] mt-1">
                Your booking summary has been saved locally to <strong>My Bookings</strong>.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-[#C5DEC9] px-4 py-3 text-left sm:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E]">
              Booking Reference
            </p>
            <p className="font-mono text-lg font-bold text-[#1B3B2B] mt-0.5">
              {booking.bookingReference}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-white/90 border border-[#DFD7C6] p-3.5 text-xs text-[#5C635E]">
          <Info className="h-4 w-4 text-[#C5A059] shrink-0 mt-0.5" />
          <span>
            <strong>Frontend Demonstration Notice:</strong> This is a simulated reservation stored only in your browser&apos;s LocalStorage. No real hotel room has been reserved and no payment was processed.
          </span>
        </div>
      </div>

      {/* Detailed Summary Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#EAE4D7] bg-white p-6 space-y-5">
            <div className="flex flex-col sm:flex-row gap-4">
              <img
                src={booking.roomImage}
                alt={booking.roomName}
                className="h-24 w-full sm:w-32 rounded-xl object-cover border border-[#E5DEC9]"
              />
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#5C635E]">
                  <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>
                    {booking.hotelNeighborhood}, {booking.hotelDestination}
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B] mt-0.5">
                  {booking.hotelName}
                </h2>
                <p className="text-sm font-medium text-[#1F2421] mt-1">
                  Room Category: {booking.roomName}
                </p>
                <p className="text-xs text-[#5C635E] mt-0.5">{booking.mealPlan}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-[#EAE4D7] text-xs">
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                <p className="text-[#5C635E] flex items-center gap-1.5 mb-1">
                  <Calendar className="h-3.5 w-3.5 text-[#1B3B2B]" />
                  Stay Dates
                </p>
                <p className="font-semibold text-[#1F2421]">
                  {formatDisplayDate(booking.checkIn)} → {formatDisplayDate(booking.checkOut)}
                </p>
                <p className="text-[#5C635E] mt-0.5">
                  {booking.nights} {booking.nights === 1 ? 'night' : 'nights'} · {booking.roomCount}{' '}
                  {booking.roomCount === 1 ? 'room' : 'rooms'} · {booking.guests}{' '}
                  {booking.guests === 1 ? 'guest' : 'guests'}
                </p>
              </div>

              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3">
                <p className="text-[#5C635E] mb-1">Primary Guest</p>
                <p className="font-semibold text-[#1F2421]">{booking.guestDetails.fullName}</p>
                <p className="text-[#5C635E] mt-0.5">{booking.guestDetails.email}</p>
                <p className="text-[#5C635E]">{booking.guestDetails.phone}</p>
              </div>
            </div>

            {booking.guestDetails.specialRequest && (
              <div className="rounded-xl bg-[#FBF9F5] border border-[#EAE4D7] p-3 text-xs">
                <span className="font-semibold text-[#1F2421]">Special Request (Subject to availability): </span>
                <span className="text-[#4A524D]">{booking.guestDetails.specialRequest}</span>
              </div>
            )}

            <div className="pt-4 border-t border-[#EAE4D7] space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C635E]">
                Room Attributes & Confirmation Status
              </h3>
              <div className="space-y-2">
                {booking.roomAttributesSnapshot.map((attr) => (
                  <div
                    key={attr.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#FBF9F5] border border-[#EAE4D7] px-3 py-2 text-xs"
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
          </div>
        </div>

        {/* Price Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#DFD7C6] bg-white p-6 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-[#1B3B2B] border-b border-[#EAE4D7] pb-3">
              Price Summary (Demo)
            </h3>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#4A524D]">
                  Room rate ({formatINR(booking.priceBreakdown.nightlyRate)} × {booking.nights}{' '}
                  {booking.nights === 1 ? 'night' : 'nights'}
                  {booking.roomCount > 1 ? ` × ${booking.roomCount} rooms` : ''})
                </dt>
                <dd className="font-medium">{formatINR(booking.priceBreakdown.roomSubtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4A524D]">Taxes</dt>
                <dd className="font-medium">{formatINR(booking.priceBreakdown.taxes)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#4A524D]">{booking.priceBreakdown.mandatoryFeeLabel}</dt>
                <dd className="font-medium">{formatINR(booking.priceBreakdown.mandatoryFees)}</dd>
              </div>
              {booking.selectedExtras.length > 0 && (
                <div className="pt-2 border-t border-dashed border-[#EAE4D7] space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C635E]">
                    Selected Optional Extras
                  </p>
                  {booking.selectedExtras.map((ex) => (
                    <div key={ex.id} className="flex justify-between text-sm">
                      <span className="text-[#4A524D]">+ {ex.name}</span>
                      <span className="font-medium text-[#1B3B2B]">{formatINR(ex.cost)}</span>
                    </div>
                  ))}
                </div>
              )}
            </dl>
            <div className="pt-4 border-t border-[#1B3B2B]/15 flex items-baseline justify-between">
              <span className="font-semibold text-[#1B3B2B]">Total payable (Demo)</span>
              <span className="font-serif text-3xl font-bold text-[#1B3B2B]">
                {formatINR(booking.priceBreakdown.totalPayable)}
              </span>
            </div>
            <p className="text-xs text-[#5C635E]">
              <strong>Cancellation Policy:</strong> {booking.cancellationPolicy}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/bookings"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#12281D] transition-colors"
            >
              <span>View in My Bookings</span>
              <ArrowRight className="h-4 w-4 text-[#C5A059]" />
            </Link>
            <Link
              to="/search"
              className="inline-flex items-center justify-center rounded-full border border-[#D7CEBC] bg-white px-5 py-3 text-sm font-medium text-[#1F2421] hover:border-[#1B3B2B] transition-colors"
            >
              Explore more stays
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
