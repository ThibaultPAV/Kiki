import { useState, type CSSProperties } from 'react';
import type { MemoryPhoto } from '../types/letter';
import { MemoryFrame } from './MemoryFrame';

interface ChristmasGiftProps {
  promptLabel: string;
  openedNote: string;
  surprisePhotos: MemoryPhoto[];
  onOpenAlbumPhoto: (photos: MemoryPhoto[], index: number) => void;
}

const SPARKLES = [
  { tx: '-74px', ty: '-66px', delay: '0ms', size: 12 },
  { tx: '-34px', ty: '-88px', delay: '60ms', size: 9 },
  { tx: '12px', ty: '-94px', delay: '30ms', size: 13 },
  { tx: '58px', ty: '-74px', delay: '90ms', size: 10 },
  { tx: '84px', ty: '-36px', delay: '45ms', size: 11 },
  { tx: '-86px', ty: '-24px', delay: '75ms', size: 10 },
];

export function ChristmasGift({
  promptLabel,
  openedNote,
  surprisePhotos,
  onOpenAlbumPhoto,
}: ChristmasGiftProps) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (!opened) {
      setOpened(true);
    }
  };

  const leadPhoto = surprisePhotos[0];
  const restPhotos = surprisePhotos.slice(1);

  return (
    <div className="mt-10 flex flex-col items-center">
      {!opened ? (
        <button
          type="button"
          onClick={handleOpen}
          className="gift-hover group relative flex flex-col items-center rounded-2xl p-6 focus-visible:outline-none focus-visible:ring-2"
          aria-label={promptLabel}
        >
          <div className="relative h-44 w-44 sm:h-48 sm:w-48">
            <svg
              viewBox="0 0 200 200"
              className="h-full w-full drop-shadow-md"
              aria-hidden="true"
            >
              <ellipse
                cx="100"
                cy="176"
                rx="64"
                ry="10"
                fill="currentColor"
                opacity="0.1"
              />

              <rect
                x="42"
                y="84"
                width="116"
                height="86"
                rx="8"
                fill="var(--gift-box)"
              />
              <rect
                x="42"
                y="84"
                width="116"
                height="10"
                fill="var(--gift-box-dark)"
                opacity="0.35"
              />

              <rect
                x="89"
                y="84"
                width="22"
                height="86"
                fill="var(--gift-ribbon)"
              />
              <rect
                x="98"
                y="84"
                width="4"
                height="86"
                fill="var(--gift-ribbon-dark)"
                opacity="0.22"
              />

              <g className="transition-transform duration-300 ease-out group-hover:-translate-y-2">
                <rect
                  x="34"
                  y="60"
                  width="132"
                  height="28"
                  rx="6"
                  fill="var(--gift-box)"
                />
                <rect
                  x="34"
                  y="81"
                  width="132"
                  height="7"
                  rx="2"
                  fill="var(--gift-box-dark)"
                  opacity="0.28"
                />
                <rect
                  x="89"
                  y="60"
                  width="22"
                  height="28"
                  fill="var(--gift-ribbon)"
                />

                <path
                  d="M99 61 C82 34 52 38 56 54 C60 66 84 64 99 61 Z"
                  fill="var(--gift-ribbon)"
                  stroke="var(--gift-ribbon-dark)"
                  strokeWidth="1.5"
                />
                <path
                  d="M101 61 C118 34 148 38 144 54 C140 66 116 64 101 61 Z"
                  fill="var(--gift-ribbon)"
                  stroke="var(--gift-ribbon-dark)"
                  strokeWidth="1.5"
                />
                <rect
                  x="91"
                  y="51"
                  width="18"
                  height="14"
                  rx="5"
                  fill="var(--gift-ribbon)"
                  stroke="var(--gift-ribbon-dark)"
                  strokeWidth="1.5"
                />
              </g>
            </svg>
          </div>

          <span
            className="mt-4 text-sm tracking-wide transition-opacity duration-200 group-hover:opacity-100"
            style={{ color: 'var(--primary)' }}
          >
            {promptLabel}
          </span>
        </button>
      ) : (
        <div className="relative flex w-full flex-col items-center">
          {/* Gentle celebratory star burst */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 left-1/2 z-20 -translate-x-1/2"
          >
            {SPARKLES.map((s, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                width={s.size}
                height={s.size}
                className="sparkle-particle absolute"
                style={
                  {
                    '--tx': s.tx,
                    '--ty': s.ty,
                    animationDelay: s.delay,
                    color: 'var(--accent)',
                  } as CSSProperties
                }
                fill="currentColor"
              >
                <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" />
              </svg>
            ))}
          </div>

          {/* Lead childhood smile photo */}
          {leadPhoto ? (
            <div className="w-full max-w-[540px] animate-[fadeIn_650ms_cubic-bezier(0.16,1,0.3,1)_forwards]">
              <MemoryFrame
                photo={leadPhoto}
                onOpenLightbox={() => onOpenAlbumPhoto(surprisePhotos, 0)}
              />
            </div>
          ) : null}

          {/* Remaining 8 childhood photos in a balanced 2-column masonry grid */}
          {restPhotos.length > 0 ? (
            <div className="mt-8 w-full columns-1 gap-6 space-y-6 sm:columns-2">
              {restPhotos.map((photo, idx) => (
                <div
                  key={photo.src ?? idx}
                  className="break-inside-avoid opacity-0 animate-[fadeIn_650ms_cubic-bezier(0.16,1,0.3,1)_forwards]"
                  style={{ animationDelay: `${140 + idx * 90}ms` }}
                >
                  <MemoryFrame
                    photo={photo}
                    onOpenLightbox={() =>
                      onOpenAlbumPhoto(surprisePhotos, idx + 1)
                    }
                  />
                </div>
              ))}
            </div>
          ) : null}

          <p
            className="font-display mt-12 text-center text-2xl italic sm:text-3xl"
            style={{ color: 'var(--primary)' }}
          >
            {openedNote}
          </p>
        </div>
      )}
    </div>
  );
}
