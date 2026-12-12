import { DemoBooking, SearchCriteria } from '../types/voyra';
import { getDefaultSearchCriteria } from './pricing';

const BOOKINGS_KEY = 'voyra_demo_bookings_v1';
const SEARCH_KEY = 'voyra_search_criteria_v1';
const PROFILE_KEY = 'voyra_demo_profile_v1';

export interface DemoUserProfile {
  signedIn: boolean;
  name: string;
  email: string;
}

export function loadSavedBookings(): DemoBooking[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: DemoBooking): DemoBooking[] {
  const existing = loadSavedBookings();
  const updated = [booking, ...existing.filter((b) => b.bookingReference !== booking.bookingReference)];
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors in demo
  }
  return updated;
}

export function cancelDemoBooking(bookingReference: string): DemoBooking[] {
  const existing = loadSavedBookings();
  const updated = existing.map((b) =>
    b.bookingReference === bookingReference ? { ...b, status: 'Cancelled (Demo)' as const } : b
  );
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function generateBookingReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `VOY-DEMO-${suffix}`;
}

export function loadSearchCriteria(): SearchCriteria {
  try {
    const raw = localStorage.getItem(SEARCH_KEY);
    if (!raw) return getDefaultSearchCriteria();
    const parsed = JSON.parse(raw) as Partial<SearchCriteria>;
    const defaults = getDefaultSearchCriteria();
    return {
      destination: typeof parsed.destination === 'string' ? parsed.destination : defaults.destination,
      checkIn: typeof parsed.checkIn === 'string' && parsed.checkIn ? parsed.checkIn : defaults.checkIn,
      checkOut: typeof parsed.checkOut === 'string' && parsed.checkOut ? parsed.checkOut : defaults.checkOut,
      guests: typeof parsed.guests === 'number' && parsed.guests > 0 ? parsed.guests : defaults.guests,
      rooms: typeof parsed.rooms === 'number' && parsed.rooms > 0 ? parsed.rooms : defaults.rooms,
    };
  } catch {
    return getDefaultSearchCriteria();
  }
}

export function saveSearchCriteria(criteria: SearchCriteria): void {
  try {
    localStorage.setItem(SEARCH_KEY, JSON.stringify(criteria));
  } catch {
    // ignore
  }
}

export function loadDemoProfile(): DemoUserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) {
      return {
        signedIn: false,
        name: 'Aarav Mehta',
        email: 'aarav.mehta@example.com',
      };
    }
    return JSON.parse(raw) as DemoUserProfile;
  } catch {
    return {
      signedIn: false,
      name: 'Aarav Mehta',
      email: 'aarav.mehta@example.com',
    };
  }
}

export function saveDemoProfile(profile: DemoUserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }
}
