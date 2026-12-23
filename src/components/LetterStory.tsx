import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { LetterPayload, MemoryPhoto } from '../types/letter';
import { ChristmasGift } from './ChristmasGift';
import { MemoryFrame } from './MemoryFrame';
import { PhotoLightbox, type LightboxState } from './PhotoLightbox';
import { ScrollReveal } from './ScrollReveal';

interface LetterStoryProps {
  letter: LetterPayload;
}

function HairlineOrnament() {
  return (
    <div
      aria-hidden="true"
      className="my-20 flex items-center justify-center gap-4 sm:my-28"
    >
      <span
        className="h-px w-14 sm:w-20"
        style={{ backgroundColor: 'var(--border)' }}
      />
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="currentColor"
        style={{ color: 'var(--accent)' }}
      >
        <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" />
      </svg>
      <span
        className="h-px w-14 sm:w-20"
        style={{ backgroundColor: 'var(--border)' }}
      />
    </div>
  );
}

export function LetterStory({ letter }: LetterStoryProps) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openSinglePhoto = (photo: MemoryPhoto) => {
    setLightbox({ photos: [photo], index: 0 });
  };

  const openAlbumPhoto = (photos: MemoryPhoto[], index: number) => {
    setLightbox({ photos, index });
  };

  return (
    <>
      <article className="relative z-10 mx-auto w-full max-w-[920px] px-6 pb-36 sm:px-10">
        {/* Opening Viewport — Handmade authenticity note + Greeting */}
        <header className="flex min-h-[86vh] flex-col items-center justify-center py-20 text-center">
          <ScrollReveal immediate>
            <p
              className="mx-auto max-w-[44ch] text-xs italic leading-relaxed sm:text-sm"
              style={{ color: 'var(--primary)' }}
            >
              {letter.handmadeNote}
            </p>
            <h1
              className="font-display mt-6 text-4xl leading-[1.15] sm:text-6xl"
              style={{ color: 'var(--fg)' }}
            >
              {letter.greeting}
            </h1>
            <p
              className="mx-auto mt-10 max-w-[36ch] text-lg leading-[1.85] sm:text-xl"
              style={{ color: 'var(--fg)' }}
            >
              {letter.intro}
            </p>
          </ScrollReveal>

          <div
            aria-hidden="true"
            className="animate-gentle-float mt-16 flex flex-col items-center"
            style={{ color: 'var(--muted)' }}
          >
            <ChevronDown className="h-5 w-5 opacity-70" strokeWidth={1.6} />
          </div>
        </header>

        {/* Opening Year Photo */}
        <section className="mx-auto max-w-[680px]">
          <ScrollReveal>
            <MemoryFrame
              photo={letter.introPhoto}
              onOpenLightbox={openSinglePhoto}
            />
          </ScrollReveal>
        </section>

        <HairlineOrnament />

        {/* Vacations — Alternating editorial scroll beats */}
        <section className="space-y-24 sm:space-y-32">
          <ScrollReveal>
            <h2
              className="font-display text-center text-3xl sm:text-4xl"
              style={{ color: 'var(--fg)' }}
            >
              {letter.vacationsHeading}
            </h2>
          </ScrollReveal>

          {letter.vacations.map((trip, index) => {
            const isEven = index % 2 === 0;
            return (
              <ScrollReveal key={trip.id}>
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
                  <div
                    className={`md:col-span-5 ${
                      isEven ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <h3
                      className="font-display text-2xl sm:text-3xl"
                      style={{ color: 'var(--primary)' }}
                    >
                      {trip.place}
                    </h3>
                    {trip.note ? (
                      <p
                        className="mt-1 text-sm italic"
                        style={{ color: 'var(--muted)' }}
                      >
                        ({trip.note})
                      </p>
                    ) : null}
                    <p
                      className="mt-5 text-[17px] leading-[1.85] sm:text-lg"
                      style={{ color: 'var(--fg)' }}
                    >
                      {trip.text}
                    </p>
                  </div>

                  <div
                    className={`md:col-span-7 ${
                      isEven ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <MemoryFrame
                      photo={trip.photo}
                      onOpenLightbox={openSinglePhoto}
                    />
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </section>

        <HairlineOrnament />

        {/* Living Together — Intimate centered column + photo duo */}
        <section className="mx-auto max-w-[660px] space-y-10">
          <ScrollReveal>
            <h2
              className="font-display text-2xl leading-[1.35] sm:text-4xl"
              style={{ color: 'var(--fg)' }}
            >
              {letter.livingTogether.lead}
            </h2>
          </ScrollReveal>

          {letter.livingTogether.paragraphs.map((paragraph, idx) => (
            <ScrollReveal key={idx} delayMs={60}>
              <p
                className="text-[17px] leading-[1.9] sm:text-[19px]"
                style={{ color: 'var(--fg)' }}
              >
                {paragraph}
              </p>
            </ScrollReveal>
          ))}

          {/* Centered Portrait Photo */}
          <ScrollReveal delayMs={80}>
            <div className="mx-auto max-w-[440px] pt-4">
              <MemoryFrame
                photo={letter.livingTogether.photo}
                onOpenLightbox={openSinglePhoto}
              />
            </div>
          </ScrollReveal>

          {/* Emotional Pull Quote */}
          <ScrollReveal>
            <div
              className="my-14 border-y py-10 text-center"
              style={{ borderColor: 'var(--border)' }}
            >
              <p
                className="font-display text-2xl italic leading-[1.45] sm:text-3xl"
                style={{ color: 'var(--primary)' }}
              >
                {letter.livingTogether.highlight}
              </p>
            </div>
          </ScrollReveal>
        </section>

        <HairlineOrnament />

        {/* Christmas Gift Clues — Sequential reveal */}
        <section className="mx-auto max-w-[660px]">
          <ScrollReveal>
            <h2
              className="font-display text-2xl leading-[1.35] sm:text-4xl"
              style={{ color: 'var(--fg)' }}
            >
              {letter.giftClues.intro}
            </h2>
            <p
              className="mt-6 text-[17px] leading-[1.85] sm:text-[19px]"
              style={{ color: 'var(--muted)' }}
            >
              {letter.giftClues.hollandLine}
            </p>
          </ScrollReveal>

          <ol className="mt-12 space-y-6">
            {letter.giftClues.clues.map((clue, index) => (
              <ScrollReveal key={index} delayMs={index * 110}>
                <li
                  className="rounded-xl border px-6 py-6 sm:px-8 sm:py-7"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <span
                    className="text-xs italic tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    Hinweis {index + 1}
                  </span>
                  <p
                    className="mt-3 text-[17px] leading-[1.8] sm:text-lg"
                    style={{ color: 'var(--fg)' }}
                  >
                    {clue}
                  </p>
                </li>
              </ScrollReveal>
            ))}
          </ol>

          {letter.giftClues.photo ? (
            <ScrollReveal delayMs={100}>
              <div className="mt-10">
                <MemoryFrame
                  photo={letter.giftClues.photo}
                  onOpenLightbox={openSinglePhoto}
                />
              </div>
            </ScrollReveal>
          ) : null}

          <ScrollReveal delayMs={120}>
            <p
              className="font-display mt-12 text-center text-2xl italic sm:text-3xl"
              style={{ color: 'var(--primary)' }}
            >
              {letter.giftClues.outro}
            </p>
          </ScrollReveal>
        </section>

        <HairlineOrnament />

        {/* Finale — Clickable Christmas Gift */}
        <section className="mx-auto max-w-[780px] text-center">
          <ScrollReveal>
            <p
              className="mx-auto max-w-[40ch] text-[18px] leading-[1.85] sm:text-xl"
              style={{ color: 'var(--fg)' }}
            >
              {letter.finale.text}
            </p>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <ChristmasGift
              promptLabel={letter.finale.giftPrompt}
              openedNote={letter.finale.giftOpenedNote}
              surprisePhotos={letter.finale.surprisePhotos}
              onOpenAlbumPhoto={openAlbumPhoto}
            />
          </ScrollReveal>
        </section>
      </article>

      <PhotoLightbox
        state={lightbox}
        onChangeIndex={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
        onClose={() => setLightbox(null)}
      />
    </>
  );
}
