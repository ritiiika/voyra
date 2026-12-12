import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#EAE4D7] bg-[#F3EFE6] text-[#1F2421]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B3B2B] text-[#C5A059]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 18V9a8 8 0 0 1 16 0v9" />
                  <path d="M8 18v-6a4 4 0 0 1 8 0v6" />
                  <path d="M2 18h20" />
                </svg>
              </span>
              <span className="font-serif text-xl font-semibold tracking-[0.22em] text-[#1B3B2B]">
                VOYRA
              </span>
            </div>
            <p className="text-sm text-[#4A524D] max-w-md leading-relaxed">
              <strong>Know your room. Know your price.</strong> VOYRA is a hospitality transparency prototype built to replace guesswork with room-level clarity and upfront total pricing.
            </p>
            <div className="inline-flex items-start gap-2 rounded-xl border border-[#DFD7C6] bg-[#FBF9F5] p-3 text-xs text-[#5C635E] max-w-md">
              <ShieldCheck className="h-4 w-4 text-[#1B3B2B] shrink-0 mt-0.5" />
              <span>
                Frontend demonstration only: all hotel names, room details, availability, and INR pricing are fictional sample data. Actual live confirmation requires a real supplier integration.
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#1B3B2B] mb-3">Platform</h3>
            <ul className="space-y-2.5 text-sm text-[#4A524D]">
              <li>
                <Link to="/search" className="hover:text-[#1B3B2B] transition-colors">
                  Explore Stays
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#1B3B2B] transition-colors">
                  How VOYRA Works
                </Link>
              </li>
              <li>
                <Link to="/bookings" className="hover:text-[#1B3B2B] transition-colors">
                  My Bookings (Demo)
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-[#1B3B2B] transition-colors">
                  Product Analytics Demo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#1B3B2B] mb-3">Destinations</h3>
            <ul className="space-y-2.5 text-sm text-[#4A524D]">
              {['Jaipur', 'Goa', 'Manali', 'Delhi', 'Udaipur', 'Rishikesh'].map((city) => (
                <li key={city}>
                  <Link
                    to={`/search?destination=${encodeURIComponent(city)}`}
                    className="hover:text-[#1B3B2B] transition-colors"
                  >
                    Stays in {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#DFD7C6] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C635E]">
          <p>© {new Date().getFullYear()} VOYRA Demo Prototype. Local browser persistence via LocalStorage.</p>
          <p>No real payments or external bookings are processed.</p>
        </div>
      </div>
    </footer>
  );
};
