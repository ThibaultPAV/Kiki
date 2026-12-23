import { useEffect, useRef } from 'react';
import { Lock } from 'lucide-react';

/**
 * Unlocks on December 24, 2026 at 18:00 CET (Europe/Berlin / Paris).
 */
export const UNLOCK_TIMESTAMP_MS = Date.parse('2026-12-24T18:00:00+01:00');

interface CountdownGateProps {
  onUnlocked: () => void;
}

/**
 * Access-locked screen shown until December 24 evening (no countdown timer).
 */
export function CountdownGate({ onUnlocked }: CountdownGateProps) {
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (Date.now() >= UNLOCK_TIMESTAMP_MS) {
      onUnlocked();
      return;
    }

    const interval = window.setInterval(() => {
      if (Date.now() >= UNLOCK_TIMESTAMP_MS) {
        window.clearInterval(interval);
        onUnlocked();
      }
    }, 15000);

    return () => window.clearInterval(interval);
  }, [onUnlocked]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  // Invisible 5-tap shortcut on the title so Tibi can test entering the password today
  const handleTitleTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      onUnlocked();
      return;
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 2000);
  };

  return (
    <main className="relative z-10 flex min-h-screen w-full items-center justify-center px-6 py-16">
      <div
        className="w-full max-w-[420px] rounded-2xl border px-8 py-12 text-center sm:px-10 sm:py-14"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--frame-shadow)',
        }}
      >
        <div
          className="mx-auto mb-6 flex h-11 w-11 items-center justify-center rounded-full border"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--primary)',
          }}
        >
          <Lock className="h-4 w-4" strokeWidth={1.7} />
        </div>

        <h1
          onClick={handleTitleTap}
          className="font-display select-none text-3xl tracking-tight sm:text-4xl"
          style={{ color: 'var(--fg)' }}
        >
          Für Kiki
        </h1>

        <p
          className="mt-5 text-[16px] leading-relaxed"
          style={{ color: 'var(--fg)' }}
        >
          Zugang noch gesperrt.
        </p>

        <p
          className="mt-2.5 text-sm italic leading-relaxed"
          style={{ color: 'var(--muted)' }}
        >
          Diese Seite öffnet erst am 24. Dezember abends :)
        </p>
      </div>
    </main>
  );
}
