import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useVoyra } from '../context/VoyraContext';
import { BookingConfirmation } from '../components/BookingConfirmation';

export const ConfirmationPage: React.FC = () => {
  const { bookingRef } = useParams<{ bookingRef: string }>();
  const { bookings } = useVoyra();

  const booking = bookings.find((b) => b.bookingReference === bookingRef);

  if (!booking) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#1B3B2B]">
          Booking reference not found
        </h1>
        <p className="text-sm text-[#5C635E]">
          We could not find demo reference <span className="font-mono">{bookingRef}</span> in local browser storage.
        </p>
        <Link
          to="/bookings"
          className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Go to My Bookings
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <BookingConfirmation booking={booking} />
    </div>
  );
};
