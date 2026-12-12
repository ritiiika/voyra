import React, { createContext, useContext, useState } from 'react';
import { DemoBooking, SearchCriteria } from '../types/voyra';
import {
  cancelDemoBooking,
  DemoUserProfile,
  loadDemoProfile,
  loadSavedBookings,
  loadSearchCriteria,
  saveBooking,
  saveDemoProfile,
  saveSearchCriteria,
} from '../utils/storage';

interface VoyraContextValue {
  searchCriteria: SearchCriteria;
  setSearchCriteria: (criteria: SearchCriteria) => void;
  selectedHotelId: string | null;
  selectedRoomId: string | null;
  selectedExtraIds: string[];
  selectHotelAndRoom: (hotelId: string, roomId: string) => void;
  toggleExtraId: (extraId: string) => void;
  clearSelectedExtras: () => void;
  bookings: DemoBooking[];
  addDemoBooking: (booking: DemoBooking) => void;
  cancelBookingByRef: (bookingRef: string) => void;
  profile: DemoUserProfile;
  toggleSignIn: (signedIn: boolean) => void;
  updateProfileName: (name: string, email: string) => void;
}

const VoyraContext = createContext<VoyraContextValue | undefined>(undefined);

export const VoyraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchCriteria, setSearchCriteriaState] = useState<SearchCriteria>(() => loadSearchCriteria());
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [bookings, setBookings] = useState<DemoBooking[]>(() => loadSavedBookings());
  const [profile, setProfile] = useState<DemoUserProfile>(() => loadDemoProfile());

  const setSearchCriteria = (criteria: SearchCriteria) => {
    setSearchCriteriaState(criteria);
    saveSearchCriteria(criteria);
  };

  const selectHotelAndRoom = (hotelId: string, roomId: string) => {
    setSelectedHotelId(hotelId);
    setSelectedRoomId(roomId);
  };

  const toggleExtraId = (extraId: string) => {
    setSelectedExtraIds((prev) =>
      prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
    );
  };

  const clearSelectedExtras = () => {
    setSelectedExtraIds([]);
  };

  const addDemoBooking = (booking: DemoBooking) => {
    const updated = saveBooking(booking);
    setBookings(updated);
  };

  const cancelBookingByRef = (bookingRef: string) => {
    const updated = cancelDemoBooking(bookingRef);
    setBookings(updated);
  };

  const toggleSignIn = (signedIn: boolean) => {
    const updated = { ...profile, signedIn };
    setProfile(updated);
    saveDemoProfile(updated);
  };

  const updateProfileName = (name: string, email: string) => {
    const updated = { ...profile, name, email };
    setProfile(updated);
    saveDemoProfile(updated);
  };

  return (
    <VoyraContext.Provider
      value={{
        searchCriteria,
        setSearchCriteria,
        selectedHotelId,
        selectedRoomId,
        selectedExtraIds,
        selectHotelAndRoom,
        toggleExtraId,
        clearSelectedExtras,
        bookings,
        addDemoBooking,
        cancelBookingByRef,
        profile,
        toggleSignIn,
        updateProfileName,
      }}
    >
      {children}
    </VoyraContext.Provider>
  );
};

export function useVoyra(): VoyraContextValue {
  const ctx = useContext(VoyraContext);
  if (!ctx) {
    throw new Error('useVoyra must be used within a VoyraProvider');
  }
  return ctx;
}
