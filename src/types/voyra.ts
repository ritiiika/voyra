export type AttributeStatus = 'hotel_confirmed' | 'hotel_provided' | 'subject_to_availability';

export type ViewCategory =
  | 'Sea view'
  | 'Mountain view'
  | 'City view'
  | 'Garden view'
  | 'Roadside view'
  | 'Interior view';

export type CancellationPolicyType =
  | 'Free cancellation up to 48 hours before check-in'
  | 'Free cancellation up to 24 hours before check-in'
  | 'Partial refund up to 72 hours before check-in'
  | 'Non-refundable promotional rate';

export interface RoomAttribute {
  id: string;
  label: string;
  value: string;
  status: AttributeStatus;
  note?: string;
}

export interface RoomImage {
  url: string;
  caption: string;
  angleLabel: string;
}

export interface RoomCategory {
  id: string;
  hotelId: string;
  name: string;
  shortTagline: string;
  description: string;
  sizeSqFt: number;
  bedConfiguration: string;
  bathroomType: string;
  hasBalcony: boolean;
  balconyDetails?: string;
  viewCategory: ViewCategory;
  viewStatus: AttributeStatus;
  floorInfo: string;
  floorStatus: AttributeStatus;
  maxGuests: number;
  includedAmenities: string[];
  mealPlan: string;
  cancellationPolicy: CancellationPolicyType;
  nightlyRate: number;
  taxRatePercent: number; // e.g. 18 for 18% GST/taxes or 12 for 12%
  mandatoryFeePerNight: number; // illustrative property / resort fee per night
  mandatoryFeeLabel: string;
  images: RoomImage[];
  attributes: RoomAttribute[];
  whatYouAreBookingSummary: string[];
}

export interface GuestReview {
  id: string;
  author: string;
  stayType: string;
  date: string;
  rating: number;
  roomBooked: string;
  comment: string;
  clarityHighlight: string;
}

export interface NearbyAttraction {
  name: string;
  distance: string;
  category: string;
}

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  destination: string;
  neighborhood: string;
  state: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  propertyImages: { url: string; caption: string }[];
  facilities: string[];
  nearbyAttractions: NearbyAttraction[];
  coordinatesLabel: string;
  checkInTime: string;
  checkOutTime: string;
  propertyCancellationSummary: string;
  highlightTags: string[];
  isFeatured?: boolean;
  isHandpicked?: boolean;
  rooms: RoomCategory[];
  reviews: GuestReview[];
}

export interface OptionalExtra {
  id: string;
  name: string;
  description: string;
  price: number;
  pricingUnit: 'per_stay' | 'per_night' | 'per_guest_per_night';
  category: 'Dining' | 'Comfort' | 'Transfer' | 'Experience';
}

export interface SearchCriteria {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
}

export interface PriceBreakdownResult {
  nights: number;
  roomCount: number;
  nightlyRate: number;
  roomSubtotal: number;
  taxes: number;
  taxRatePercent: number;
  mandatoryFees: number;
  mandatoryFeeLabel: string;
  extrasTotal: number;
  selectedExtrasDetails: {
    extra: OptionalExtra;
    computedCost: number;
  }[];
  mandatoryTotalBeforeExtras: number;
  totalPayable: number;
  isEstimated: boolean;
}

export interface GuestDetails {
  fullName: string;
  email: string;
  phone: string;
  specialRequest: string;
}

export interface DemoBooking {
  bookingReference: string;
  createdAt: string;
  status: 'Confirmed (Demo)' | 'Cancelled (Demo)';
  hotelId: string;
  hotelName: string;
  hotelDestination: string;
  hotelNeighborhood: string;
  roomId: string;
  roomName: string;
  roomImage: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  roomCount: number;
  guestDetails: GuestDetails;
  cancellationPolicy: string;
  mealPlan: string;
  selectedExtras: {
    id: string;
    name: string;
    cost: number;
  }[];
  priceBreakdown: {
    nightlyRate: number;
    roomSubtotal: number;
    taxes: number;
    mandatoryFees: number;
    mandatoryFeeLabel: string;
    extrasTotal: number;
    totalPayable: number;
  };
  roomAttributesSnapshot: RoomAttribute[];
}

export interface DestinationSummary {
  name: string;
  state: string;
  tagline: string;
  image: string;
  propertyCountLabel: string;
}
