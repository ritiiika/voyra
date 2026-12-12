import React, { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Info } from 'lucide-react';
import { RoomImage } from '../types/voyra';

interface RoomGalleryProps {
  roomName: string;
  images: RoomImage[];
}

export const RoomGallery: React.FC<RoomGalleryProps> = ({ roomName, images }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const safeImages = images.length > 0 ? images : [];
  const active = safeImages[activeIndex];

  useEffect(() => {
    setActiveIndex(0);
    setIsZoomed(false);
  }, [roomName]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (safeImages.length <= 1) return;
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [safeImages.length]);

  if (!active) return null;

  return (
    <div className="space-y-4">
      {/* Honest Disclosure Banner per Requirement 9 */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#E2D2B0] bg-[#F5EFE2] px-4 py-3 text-xs text-[#5A441A]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#8A6A28]" />
        <div>
          <span className="font-semibold">Room Photo Preview:</span> Genuine 360° equirectangular panorama assets are not connected for this demo property. VOYRA presents verified-category angle photographs without simulating a fake 360° view.
        </div>
      </div>

      {/* Main Viewer */}
      <div className="relative overflow-hidden rounded-2xl border border-[#DFD7C6] bg-[#1F2421] aspect-[16/10]">
        <img
          src={active.url}
          alt={`${roomName} — ${active.caption}`}
          className={`h-full w-full object-cover transition-transform duration-500 ${
            isZoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed((z) => !z)}
        />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3B2B]/90 backdrop-blur-xs px-3 py-1.5 text-xs font-medium text-[#FBF9F5]">
            <Camera className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>Room Photo Preview · {active.angleLabel}</span>
          </span>

          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#1F2421] hover:bg-white shadow cursor-pointer"
            aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
          >
            {isZoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
            <span>{isZoomed ? 'Reset zoom' : 'Inspect detail'}</span>
          </button>
        </div>

        {/* Navigation Controls */}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#1F2421] shadow-md hover:bg-white cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#1F2421] shadow-md hover:bg-white cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Caption Bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 sm:p-5 text-[#FBF9F5] flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#E8D9B5] font-semibold">
              {roomName}
            </p>
            <p className="text-sm mt-0.5">{active.caption}</p>
          </div>
          <span className="text-xs text-white/80 shrink-0">
            Photo {activeIndex + 1} of {safeImages.length}
          </span>
        </div>
      </div>

      {/* Angle Thumbnails */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {safeImages.map((img, idx) => (
            <button
              key={img.angleLabel + idx}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setIsZoomed(false);
              }}
              className={`rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#1B3B2B] ring-2 ring-[#1B3B2B]/25 bg-white'
                  : 'border-[#E5DEC9] bg-[#FBF9F5] opacity-80 hover:opacity-100'
              }`}
            >
              <img src={img.url} alt={img.caption} className="h-20 w-full object-cover" />
              <div className="px-2.5 py-1.5">
                <p className="text-[11px] font-semibold text-[#1F2421] truncate">{img.angleLabel}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
