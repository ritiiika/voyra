import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, AlertCircle, Lock } from 'lucide-react';
import { HOTELS } from '../data/hotels';
import { OPTIONAL_EXTRAS } from '../data/extras';
import { useVoyra } from '../context/VoyraContext';
import { BookingSummary } from '../components/BookingSummary';
import { PriceBreakdown } from '../components/PriceBreakdown';
import { calculateNights, calculateRoomPriceBreakdown } from '../utils/pricing';
import { generateBookingReference } from '../utils/storage';
import { DemoBooking } from '../types/voyra';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    searchCriteria,
    selectedHotelId,
    selectedRoomId,
    selectedExtraIds,
    profile,
    addDemoBooking,
    clearSelectedExtras,
  } = useVoyra();

  const hotel = HOTELS.find((h) => h.id === selectedHotelId) || HOTELS[0];
  const room = hotel.rooms.find((r) => r.id === selectedRoomId) || hotel.rooms[0];

  const [fullName, setFullName] = useState(profile.signedIn ? profile.name : 'Aarav Mehta');
  const [email, setEmail] = useState(profile.signedIn ? profile.email : 'aarav.mehta@example.com');
  const [phone, setPhone] = useState('+91 98201 44510');
  const [specialRequest, setSpecialRequest] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (profile.signedIn) {
      setFullName(profile.name);
      setEmail(profile.email);
    }
  }, [profile]);

  const nights = calculateNights(searchCriteria.checkIn, searchCriteria.checkOut);
  const selectedExtras = OPTIONAL_EXTRAS.filter((ex) => selectedExtraIds.includes(ex.id));

  if (nights <= 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#1B3B2B]">Invalid stay dates</h1>
        <p className="text-sm text-[#5C635E]">
          Please select a valid check-in and check-out range before proceeding to checkout.
        </p>
        <Link
          to={`/hotels/${hotel.id}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to {hotel.name}
        </Link>
      </div>
    );
  }

  const breakdown = calculateRoomPriceBreakdown({
    room,
    nights,
    roomCount: searchCriteria.rooms,
    guests: searchCriteria.guests,
    selectedExtras,
    isEstimated: false,
  });

  const handleConfirmDemoBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setFormError('Please provide your full name, email address, and phone number.');
      return;
    }
    setFormError(null);

    const bookingRef = generateBookingReference();
    const newBooking: DemoBooking = {
      bookingReference: bookingRef,
      createdAt: new Date().toISOString(),
      status: 'Confirmed (Demo)',
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelDestination: hotel.destination,
      hotelNeighborhood: hotel.neighborhood,
      roomId: room.id,
      roomName: room.name,
      roomImage: room.images[0]?.url || hotel.heroImage,
      checkIn: searchCriteria.checkIn,
      checkOut: searchCriteria.checkOut,
      nights,
      guests: searchCriteria.guests,
      roomCount: searchCriteria.rooms,
      guestDetails: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        specialRequest: specialRequest.trim(),
      },
      cancellationPolicy: room.cancellationPolicy,
      mealPlan: room.mealPlan,
      selectedExtras: breakdown.selectedExtrasDetails.map((d) => ({
        id: d.extra.id,
        name: d.extra.name,
        cost: d.computedCost,
      })),
      priceBreakdown: {
        nightlyRate: breakdown.nightlyRate,
        roomSubtotal: breakdown.roomSubtotal,
        taxes: breakdown.taxes,
        mandatoryFees: breakdown.mandatoryFees,
        mandatoryFeeLabel: breakdown.mandatoryFeeLabel,
        extrasTotal: breakdown.extrasTotal,
        totalPayable: breakdown.totalPayable,
      },
      roomAttributesSnapshot: room.attributes,
    };

    addDemoBooking(newBooking);
    clearSelectedExtras();
    navigate(`/confirmation/${bookingRef}`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C635E]">
        <Link
          to={`/hotels/${hotel.id}`}
          className="inline-flex items-center gap-1.5 hover:text-[#1B3B2B] font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Edit room or optional extras at {hotel.name}
        </Link>
        <span>Page G · Checkout (Demo)</span>
      </div>

      <div className="space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B3B2B]">
          Checkout & final review
        </h1>
        <p className="text-sm text-[#4A524D]">
          Review your room details and total payable amount before confirming your booking.
        </p>
      </div>

      <form onSubmit={handleConfirmDemoBooking} className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <BookingSummary
            hotel={hotel}
            room={room}
            searchCriteria={searchCriteria}
            nights={nights}
          />

          {/* Guest Details Form */}
          <div className="rounded-2xl border border-[#EAE4D7] bg-white p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
              Guest details (Demo Only)
            </h2>
            <p className="text-xs text-[#5C635E]">
              Stored locally in your browser to render your confirmation and My Bookings summary. No payment card details are collected.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="guest-name" className="block text-xs font-medium text-[#4A524D] mb-1">
                  Primary Guest Full Name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="guest-email" className="block text-xs font-medium text-[#4A524D] mb-1">
                  Email Address
                </label>
                <input
                  id="guest-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="guest-phone" className="block text-xs font-medium text-[#4A524D] mb-1">
                  Phone Number
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="guest-request" className="block text-xs font-medium text-[#4A524D] mb-1">
                  Special Request (Optional — always subject to availability)
                </label>
                <textarea
                  id="guest-request"
                  rows={2}
                  placeholder="e.g., Quiet wing preferred, late arrival around 9 PM..."
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD5C4] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <div role="alert" className="flex items-center gap-2 rounded-lg bg-[#FDF2F2] border border-[#F2CACA] px-3 py-2 text-xs text-[#9B2C2C]">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Price Breakdown & Demo Confirm CTA */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <PriceBreakdown breakdown={breakdown} roomName={room.name} mode="review" />

          <div className="rounded-2xl border border-[#C5DEC9] bg-[#F3F8F5] p-5 space-y-4">
            <div className="flex items-start gap-2.5 text-xs text-[#1B3B2B]">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                <strong>Review your room details and total payable amount before confirming your booking.</strong> Clicking below creates a local demonstration reservation without charging any payment method.
              </span>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-sm font-semibold text-[#FBF9F5] hover:bg-[#12281D] transition-colors shadow-md cursor-pointer"
            >
              <Lock className="h-4 w-4 text-[#C5A059]" />
              <span>Complete Demo Booking</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
