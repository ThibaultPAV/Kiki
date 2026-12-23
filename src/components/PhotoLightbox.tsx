import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MemoryPhoto } from '../types/letter';

export interface LightboxState {
  photos: MemoryPhoto[];
  index: number;
}

interface PhotoLightboxProps {
  state: LightboxState | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function PhotoLightbox({
  state,
  onChangeIndex,
  onClose,
}: PhotoLightboxProps) {
  const total = state?.photos.length ?? 0;
  const currentIndex = state?.index ?? 0;
  const photo = state?.photos[currentIndex] ?? null;

  useEffect(() => {
    if (!state) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (total > 1 && event.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % total);
      } else if (total > 1 && event.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state, total, currentIndex, onChangeIndex, onClose]);

  if (!state || !photo || !photo.src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/86 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Schließen"
        className="fixed top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="h-5 w-5" strokeWidth={1.8} />
      </button>

      {total > 1 ? (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((currentIndex - 1 + total) % total);
            }}
            aria-label="Vorheriges Foto"
            className="fixed left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((currentIndex + 1) % total);
            }}
            aria-label="Nächstes Foto"
            className="fixed right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </>
      ) : null}

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] max-w-4xl flex-col items-center px-10 sm:px-14"
      >
        <img
          src={photo.src}
          alt={photo.caption}
          referrerPolicy="no-referrer"
          className="max-h-[78vh] w-auto rounded-lg object-contain shadow-2xl"
        />
        <p className="mt-4 text-center text-sm italic text-white/85">
          {photo.caption}
          {total > 1 ? (
            <span className="ml-3 not-italic text-xs text-white/55 tabular-nums">
              {currentIndex + 1} / {total}
            </span>
          ) : null}
        </p>
      </div>
    </div>
  );
}
