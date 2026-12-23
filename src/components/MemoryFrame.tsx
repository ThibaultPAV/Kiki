import type { MemoryIllustrationId, MemoryPhoto } from '../types/letter';

interface MemoryFrameProps {
  photo: MemoryPhoto;
  onOpenLightbox?: (photo: MemoryPhoto) => void;
}

function MemorySketch({ id }: { id: MemoryIllustrationId }) {
  switch (id) {
    case 'norderney':
      return (
        <svg
          viewBox="0 0 180 110"
          className="h-24 w-40 opacity-55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Minimalist tandem/bicycle & coastal dunes */}
          <path d="M12 86 Q48 74 88 82 T168 80" opacity="0.5" />
          <circle cx="56" cy="70" r="14" />
          <circle cx="116" cy="70" r="14" />
          <path d="M56 70 L78 44 L106 44 L116 70" />
          <path d="M78 44 L88 70 L56 70" />
          <path d="M72 44 L84 44" />
          <path d="M104 44 L110 34 L118 34" />
          <path d="M132 28 Q138 22 144 28" opacity="0.6" />
          <path d="M144 22 Q149 17 154 22" opacity="0.5" />
        </svg>
      );
    case 'maastricht':
      return (
        <svg
          viewBox="0 0 160 120"
          className="h-24 w-36 opacity-55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Two steaming coffee cups */}
          <path d="M24 88 L136 88" opacity="0.5" />
          <path d="M38 56 H72 V74 C72 82 65 88 55 88 C45 88 38 82 38 74 Z" />
          <path d="M72 60 H78 C82 60 84 63 84 66 C84 70 81 73 77 73 H72" />
          <path d="M90 56 H124 V74 C124 82 117 88 107 88 C97 88 90 82 90 74 Z" />
          <path d="M124 60 H130 C134 60 136 63 136 66 C136 70 133 73 129 73 H124" />
          <path d="M49 46 C47 40 53 36 51 30" opacity="0.65" />
          <path d="M60 44 C58 38 64 34 62 28" opacity="0.65" />
          <path d="M102 46 C100 40 106 36 104 30" opacity="0.65" />
          <path d="M113 44 C111 38 117 34 115 28" opacity="0.65" />
        </svg>
      );
    case 'lyon':
      return (
        <svg
          viewBox="0 0 180 110"
          className="h-24 w-40 opacity-55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* River bridge arches & evening skyline */}
          <path d="M18 76 H162" />
          <path d="M24 76 C32 56 54 56 62 76" />
          <path d="M70 76 C78 56 102 56 110 76" />
          <path d="M118 76 C126 56 148 56 156 76" />
          <path d="M46 58 V38 L58 30 L70 38 V58" opacity="0.7" />
          <path d="M104 58 V42 H122 V58" opacity="0.7" />
          <path d="M26 88 Q54 84 82 88 T154 88" opacity="0.45" />
          <circle cx="136" cy="28" r="7" opacity="0.6" />
        </svg>
      );
    case 'luettich':
      return (
        <svg
          viewBox="0 0 180 110"
          className="h-24 w-40 opacity-55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Warm thermal water waves & rising steam */}
          <path d="M24 76 Q46 68 68 76 T112 76 T156 76" />
          <path d="M36 88 Q58 80 80 88 T124 88 T148 88" opacity="0.55" />
          <path d="M62 58 C58 48 66 40 62 30" opacity="0.7" />
          <path d="M90 54 C86 42 94 34 90 22" opacity="0.8" />
          <path d="M118 58 C114 48 122 40 118 30" opacity="0.7" />
        </svg>
      );
    case 'home':
      return (
        <svg
          viewBox="0 0 160 120"
          className="h-24 w-36 opacity-55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Cozy home roofline & warm window */}
          <path d="M28 60 L80 24 L132 60" />
          <path d="M42 52 V94 H118 V52" />
          <rect x="66" y="60" width="28" height="24" rx="2" />
          <path d="M80 60 V84" />
          <path d="M66 72 H94" />
          <path d="M104 34 V24 H114 V42" opacity="0.75" />
        </svg>
      );
    case 'clues':
      return (
        <svg
          viewBox="0 0 160 120"
          className="h-24 w-36 opacity-55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M80 24 V96 M44 60 H116 M54 34 L106 86 M106 34 L54 86" />
        </svg>
      );
    case 'gift':
      return (
        <svg
          viewBox="0 0 160 120"
          className="h-24 w-36 opacity-60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Delicate heart & winter sprig */}
          <path d="M80 86 C80 86 46 64 46 44 C46 34 54 28 63 28 C71 28 76 33 80 39 C84 33 89 28 97 28 C106 28 114 34 114 44 C114 64 80 86 80 86 Z" />
          <path d="M80 14 V20 M42 22 L46 26 M118 22 L114 26" opacity="0.55" />
        </svg>
      );
    case 'year':
    default:
      return (
        <svg
          viewBox="0 0 180 110"
          className="h-24 w-40 opacity-55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Minimalist winter star & pine sprig */}
          <path d="M90 22 V88 M57 55 H123 M67 32 L113 78 M113 32 L67 78" />
          <circle cx="90" cy="55" r="5" fill="var(--frame-bg)" />
          <path d="M36 74 Q48 64 60 72" opacity="0.45" />
          <path d="M120 72 Q132 64 144 74" opacity="0.45" />
        </svg>
      );
  }
}

export function MemoryFrame({ photo, onOpenLightbox }: MemoryFrameProps) {
  const aspectClass =
    photo.aspect === 'portrait'
      ? 'aspect-[3/4]'
      : photo.aspect === 'square'
        ? 'aspect-square'
        : 'aspect-[4/3]';

  const canZoom = Boolean(photo.src && onOpenLightbox);

  return (
    <figure className="relative">
      <div
        className="rounded-xl border p-2.5 sm:p-3.5"
        style={{
          backgroundColor: 'var(--frame-bg)',
          borderColor: 'var(--frame-border)',
          boxShadow: 'var(--frame-shadow)',
        }}
      >
        {photo.src ? (
          <button
            type="button"
            onClick={() => canZoom && onOpenLightbox?.(photo)}
            className={`group relative block w-full overflow-hidden rounded-lg ${aspectClass} focus-visible:outline-none focus-visible:ring-2`}
            aria-label={
              photo.caption
                ? `${photo.caption} vergrößern`
                : 'Foto vergrößern'
            }
          >
            <img
              src={photo.src}
              alt={photo.caption || 'Erinnerungsfoto'}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
          </button>
        ) : (
          <div
            className={`flex w-full flex-col items-center justify-center rounded-lg px-6 text-center ${aspectClass}`}
            style={{
              backgroundColor: '#EFE8DC',
              color: '#5C4F44',
            }}
          >
            <MemorySketch id={photo.id} />
            <p className="mt-3 text-xs tracking-wide opacity-80">
              {photo.subcaption ? `${photo.subcaption} · ` : ''}
              {photo.caption}
            </p>
          </div>
        )}

        {photo.caption ? (
          <figcaption
            className="mt-3 flex items-baseline justify-between gap-4 px-1 text-xs italic"
            style={{ color: '#473D35' }}
          >
            <span>{photo.caption}</span>
            {!photo.src && photo.subcaption ? (
              <span className="shrink-0 not-italic opacity-65">
                {photo.subcaption}
              </span>
            ) : null}
          </figcaption>
        ) : null}
      </div>
    </figure>
  );
}
