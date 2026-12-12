import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Building2 } from 'lucide-react';

interface HotelGalleryProps {
  hotelName: string;
  images: { url: string; caption: string }[];
}

export const HotelGallery: React.FC<HotelGalleryProps> = ({ hotelName, images }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const safeImages = images.length > 0 ? images : [];
  const active = safeImages[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
  };

  if (!active) return null;

  return (
    <section aria-label={`${hotelName} property gallery`} className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl bg-[#EAE4D7] border border-[#E5DEC9] aspect-[16/9] max-h-[460px] w-full">
        <img
          src={active.url}
          alt={`${hotelName} — ${active.caption}`}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 sm:p-5 flex items-end justify-between gap-4">
          <div className="text-[#FBF9F5]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3B2B]/90 px-2.5 py-0.5 text-[11px] font-medium text-[#E8D9B5] mb-1.5">
              <Building2 className="h-3 w-3" />
              Property & Common Grounds (Not a specific room)
            </span>
            <p className="text-sm font-medium">{active.caption}</p>
          </div>
          {safeImages.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-full bg-white/90 p-2 text-[#1F2421] hover:bg-white transition-colors cursor-pointer"
                aria-label="Previous property image"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-white/90 p-2 text-[#1F2421] hover:bg-white transition-colors cursor-pointer"
                aria-label="Next property image"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {safeImages.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {safeImages.map((img, idx) => (
            <button
              key={img.caption + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#1B3B2B] ring-2 ring-[#1B3B2B]/25'
                  : 'border-[#E5DEC9] opacity-80 hover:opacity-100'
              }`}
            >
              <img
                src={img.url}
                alt={img.caption}
                className="h-20 w-full object-cover"
              />
              <span className="block truncate bg-white px-2 py-1 text-[11px] text-[#4A524D]">
                {img.caption}
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
