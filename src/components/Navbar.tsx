import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, Sparkles, BookOpenCheck } from 'lucide-react';
import { useVoyra } from '../context/VoyraContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const { profile, toggleSignIn, updateProfileName, bookings } = useVoyra();
  const [nameInput, setNameInput] = useState(profile.name);
  const [emailInput, setEmailInput] = useState(profile.email);
  const navigate = useNavigate();

  const activeBookingsCount = bookings.filter((b) => b.status === 'Confirmed (Demo)').length;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#1B3B2B] underline decoration-[#C5A059] decoration-2 underline-offset-8'
        : 'text-[#4A524D] hover:text-[#1B3B2B]'
    }`;

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileName(nameInput.trim() || 'Aarav Mehta', emailInput.trim() || 'aarav.mehta@example.com');
    if (!profile.signedIn) {
      toggleSignIn(true);
    }
    setProfileModalOpen(false);
  };

  return (
    <>
      {/* Subtle Prototype Disclosure Strip */}
      <div className="bg-[#1B3B2B] text-[#FBF9F5] text-xs py-1.5 px-4 text-center border-b border-[#2A523E]">
        <span className="inline-flex items-center gap-1.5 opacity-95">
          <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
          <span>
            <strong>VOYRA Frontend Prototype</strong> — Fictional hotels, sample room attributes & illustrative INR pricing for demonstration only.
          </span>
        </span>
      </div>

      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#EAE4D7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Custom Typographic Wordmark */}
            <Link to="/" className="flex items-center gap-2.5 group" aria-label="VOYRA Home">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B3B2B] text-[#C5A059] border border-[#2A523E] transition-transform group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 18V9a8 8 0 0 1 16 0v9" />
                  <path d="M8 18v-6a4 4 0 0 1 8 0v6" />
                  <path d="M2 18h20" />
                </svg>
              </span>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-semibold tracking-[0.22em] text-[#1B3B2B] leading-none">
                  VOYRA
                </span>
                <span className="text-[9px] uppercase tracking-[0.16em] text-[#7A756B] mt-0.5 hidden sm:block">
                  Know your room. Know your price.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
              <NavLink to="/search" className={navLinkClass}>
                Explore Stays
              </NavLink>
              <a
                href="/#destinations"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                  setTimeout(() => {
                    document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
                  }, 80);
                }}
                className="text-sm font-medium text-[#4A524D] hover:text-[#1B3B2B] transition-colors"
              >
                Destinations
              </a>
              <NavLink to="/how-it-works" className={navLinkClass}>
                How It Works
              </NavLink>
              <NavLink to="/analytics" className={navLinkClass}>
                Product Analytics
              </NavLink>
              <NavLink to="/bookings" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  My Bookings
                  {activeBookingsCount > 0 && (
                    <span className="inline-flex items-center justify-center rounded-full bg-[#C5A059]/20 text-[#1B3B2B] px-1.5 py-0.5 text-[11px] font-semibold">
                      {activeBookingsCount}
                    </span>
                  )}
                </span>
              </NavLink>
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setNameInput(profile.name);
                  setEmailInput(profile.email);
                  setProfileModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#D7CEBC] bg-white px-3.5 py-1.5 text-sm font-medium text-[#1F2421] hover:border-[#1B3B2B] transition-colors cursor-pointer"
              >
                <User className="h-4 w-4 text-[#1B3B2B]" />
                <span>{profile.signedIn ? profile.name.split(' ')[0] : 'Sign In / Profile'}</span>
              </button>

              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-4 py-2 text-sm font-medium text-[#FBF9F5] hover:bg-[#12281D] transition-colors shadow-sm"
              >
                Explore stays
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg p-2 text-[#1F2421] hover:bg-[#F3EFE6]"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#EAE4D7] bg-[#FBF9F5] px-4 py-4 space-y-3">
            <Link
              to="/search"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#1F2421] hover:bg-[#F3EFE6]"
            >
              Explore Stays
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/');
                setTimeout(() => {
                  document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
                }, 80);
              }}
              className="w-full text-left block rounded-lg px-3 py-2 text-sm font-medium text-[#1F2421] hover:bg-[#F3EFE6]"
            >
              Destinations
            </button>
            <Link
              to="/how-it-works"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#1F2421] hover:bg-[#F3EFE6]"
            >
              How It Works
            </Link>
            <Link
              to="/analytics"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#1F2421] hover:bg-[#F3EFE6]"
            >
              Product Analytics
            </Link>
            <Link
              to="/bookings"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#1F2421] hover:bg-[#F3EFE6]"
            >
              <span>My Bookings</span>
              {activeBookingsCount > 0 && (
                <span className="rounded-full bg-[#1B3B2B] text-white px-2 py-0.5 text-xs">
                  {activeBookingsCount}
                </span>
              )}
            </Link>
            <div className="pt-2 border-t border-[#EAE4D7] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setProfileModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 rounded-full border border-[#D7CEBC] bg-white px-4 py-2 text-sm font-medium"
              >
                <User className="h-4 w-4" />
                {profile.signedIn ? `Profile: ${profile.name}` : 'Sign In / Profile (Demo)'}
              </button>
              <Link
                to="/search"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center rounded-full bg-[#1B3B2B] px-4 py-2.5 text-sm font-medium text-[#FBF9F5]"
              >
                Explore stays
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Demo Profile Modal */}
      {profileModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-profile-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#FBF9F5] border border-[#EAE4D7] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h2 id="demo-profile-title" className="font-serif text-2xl font-semibold text-[#1B3B2B]">
                  Traveller Profile (Demo)
                </h2>
                <p className="text-xs text-[#5C635E] mt-1">
                  Local-only demo profile used to pre-fill guest details at checkout.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="rounded-lg p-1.5 text-[#5C635E] hover:bg-[#F3EFE6]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div>
                <label htmlFor="demo-name" className="block text-xs font-medium text-[#4A524D] mb-1">
                  Full Name
                </label>
                <input
                  id="demo-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full rounded-xl border border-[#D7CEBC] bg-white px-3.5 py-2.5 text-sm focus:border-[#1B3B2B] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="demo-email" className="block text-xs font-medium text-[#4A524D] mb-1">
                  Email Address
                </label>
                <input
                  id="demo-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full rounded-xl border border-[#D7CEBC] bg-white px-3.5 py-2.5 text-sm focus:border-[#1B3B2B] focus:outline-none"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2 gap-3">
                {profile.signedIn ? (
                  <button
                    type="button"
                    onClick={() => {
                      toggleSignIn(false);
                      setProfileModalOpen(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D7CEBC] px-4 py-2 text-xs font-medium text-[#5C635E] hover:text-[#1F2421]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </button>
                ) : (
                  <span className="text-xs text-[#5C635E] inline-flex items-center gap-1">
                    <BookOpenCheck className="h-3.5 w-3.5 text-[#C5A059]" />
                    No password required
                  </span>
                )}
                <button
                  type="submit"
                  className="rounded-full bg-[#1B3B2B] px-5 py-2 text-sm font-medium text-[#FBF9F5] hover:bg-[#12281D] cursor-pointer"
                >
                  {profile.signedIn ? 'Update Demo Profile' : 'Sign In (Demo)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
