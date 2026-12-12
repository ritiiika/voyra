import { OptionalExtra, PriceBreakdownResult, RoomCategory, SearchCriteria } from '../types/voyra';

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn + 'T00:00:00');
  const end = new Date(checkOut + 'T00:00:00');
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 0;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return 'Select date';
  const date = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function calculateExtraCost(
  extra: OptionalExtra,
  nights: number,
  guests: number,
  roomCount: number
): number {
  const safeNights = Math.max(1, nights);
  const safeGuests = Math.max(1, guests);
  const safeRooms = Math.max(1, roomCount);

  switch (extra.pricingUnit) {
    case 'per_stay':
      return extra.price * safeRooms;
    case 'per_night':
      return extra.price * safeNights * safeRooms;
    case 'per_guest_per_night':
      return extra.price * safeGuests * safeNights;
    default:
      return extra.price;
  }
}

export function calculateRoomPriceBreakdown(params: {
  room: RoomCategory;
  nights: number;
  roomCount: number;
  guests: number;
  selectedExtras: OptionalExtra[];
  isEstimated?: boolean;
}): PriceBreakdownResult {
  const { room, nights, roomCount, guests, selectedExtras, isEstimated = false } = params;
  const safeNights = Math.max(1, nights);
  const safeRooms = Math.max(1, roomCount);

  const roomSubtotal = room.nightlyRate * safeNights * safeRooms;
  const taxes = Math.round(roomSubtotal * (room.taxRatePercent / 100));
  const mandatoryFees = room.mandatoryFeePerNight * safeNights * safeRooms;
  const mandatoryTotalBeforeExtras = roomSubtotal + taxes + mandatoryFees;

  const selectedExtrasDetails = selectedExtras.map((extra) => ({
    extra,
    computedCost: calculateExtraCost(extra, safeNights, guests, safeRooms),
  }));

  const extrasTotal = selectedExtrasDetails.reduce((sum, item) => sum + item.computedCost, 0);
  const totalPayable = mandatoryTotalBeforeExtras + extrasTotal;

  return {
    nights: safeNights,
    roomCount: safeRooms,
    nightlyRate: room.nightlyRate,
    roomSubtotal,
    taxes,
    taxRatePercent: room.taxRatePercent,
    mandatoryFees,
    mandatoryFeeLabel: room.mandatoryFeeLabel,
    extrasTotal,
    selectedExtrasDetails,
    mandatoryTotalBeforeExtras,
    totalPayable,
    isEstimated,
  };
}

export function getDefaultSearchCriteria(): SearchCriteria {
  const today = new Date();
  const checkInDate = new Date(today);
  checkInDate.setDate(today.getDate() + 14);
  const checkOutDate = new Date(today);
  checkOutDate.setDate(today.getDate() + 16);

  const toISO = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return {
    destination: '',
    checkIn: toISO(checkInDate),
    checkOut: toISO(checkOutDate),
    guests: 2,
    rooms: 1,
  };
}
