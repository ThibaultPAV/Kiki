import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { decryptVault } from '../lib/crypto';
import {
  formatCountdown,
  getRemainingLockoutSeconds,
  recordFailedAttempt,
  resetAttempts,
} from '../lib/rateLimit';
import type { LetterPayload } from '../types/letter';

interface PasswordGateProps {
  onUnlock: (letter: LetterPayload) => void;
}

export function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(() =>
    getRemainingLockoutSeconds(),
  );
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const interval = window.setInterval(() => {
      const remaining = getRemainingLockoutSeconds();
      setLockoutSeconds(remaining);
      if (remaining <= 0) {
        setErrorMessage(null);
      }
    }, 500);
    return () => window.clearInterval(interval);
  }, [lockoutSeconds]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const remaining = getRemainingLockoutSeconds();
    if (remaining > 0) {
      setLockoutSeconds(remaining);
      return;
    }

    if (!password.trim() || isDecrypting) {
      return;
    }

    setIsDecrypting(true);
    setErrorMessage(null);

    const decrypted = await decryptVault(password);

    setIsDecrypting(false);

    if (decrypted) {
      resetAttempts();
      setPassword('');
      onUnlock(decrypted);
      return;
    }

    const result = recordFailedAttempt();
    setShakeKey((prev) => prev + 1);
    setPassword('');

    if (result.lockoutSeconds > 0) {
      setLockoutSeconds(result.lockoutSeconds);
      setErrorMessage(null);
    } else {
      setErrorMessage('Das Passwort stimmt nicht.');
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
    }
  };

  const isLocked = lockoutSeconds > 0;

  return (
    <main className="relative z-10 flex min-h-screen w-full items-center justify-center px-6 py-16">
      <div
        key={shakeKey}
        className={`w-full max-w-[410px] rounded-2xl border p-8 transition-colors sm:p-10 ${
          shakeKey > 0 ? 'animate-shake-soft' : ''
        }`}
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--frame-shadow)',
        }}
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <div
            className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--primary)',
            }}
          >
            <Lock className="h-4 w-4" strokeWidth={1.7} />
          </div>

          <h1
            className="font-display text-3xl tracking-tight sm:text-4xl"
            style={{ color: 'var(--fg)' }}
          >
            Für Kiki
          </h1>
          <p
            className="mt-2.5 text-sm leading-relaxed"
            style={{ color: 'var(--muted)' }}
          >
            Weihnachten 2026
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="letter-password" className="sr-only">
              Passwort
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                id="letter-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                disabled={isDecrypting || isLocked}
                autoComplete="off"
                autoFocus
                placeholder="Passwort"
                className="w-full rounded-xl border px-4 py-3 pr-11 text-[15px] outline-none transition-colors focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-55"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--fg)',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={isDecrypting || isLocked}
                aria-label={
                  showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'
                }
                className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-40"
                style={{ color: 'var(--muted)' }}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.7} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.7} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isDecrypting || isLocked || !password.trim()}
            className="w-full rounded-xl px-5 py-3 text-sm font-medium tracking-wide transition-all duration-200 hover:opacity-92 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              backgroundColor: 'var(--primary)',
              color: 'var(--primary-fg)',
            }}
          >
            {isDecrypting ? 'Wird geöffnet...' : 'Öffnen'}
          </button>

          <div
            role="status"
            aria-live="polite"
            className="min-h-[22px] pt-1 text-center text-xs"
          >
            {isLocked ? (
              <p className="tabular-nums" style={{ color: 'var(--primary)' }}>
                Zu viele Versuche. Bitte warte noch{' '}
                {formatCountdown(lockoutSeconds)}.
              </p>
            ) : errorMessage ? (
              <p style={{ color: 'var(--primary)' }}>{errorMessage}</p>
            ) : null}
          </div>
        </form>
      </div>
    </main>
  );
}
