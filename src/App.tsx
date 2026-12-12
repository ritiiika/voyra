import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { VoyraProvider } from './context/VoyraContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { HotelDetailsPage } from './pages/HotelDetailsPage';
import { RoomPreviewPage } from './pages/RoomPreviewPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { HowItWorksPage } from './pages/HowItWorksPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <VoyraProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1F2421]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/hotels/:hotelId" element={<HotelDetailsPage />} />
              <Route path="/hotels/:hotelId/rooms/:roomId/preview" element={<RoomPreviewPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/confirmation/:bookingRef" element={<ConfirmationPage />} />
              <Route path="/bookings" element={<MyBookingsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </VoyraProvider>
  );
};

export default App;
