const STORAGE_KEY = 'kiki_weihnachten_gate_v1';

interface GateState {
  failedAttempts: number;
  lockedUntil: number;
}

const LOCKOUT_SCHEDULE_SECONDS = [0, 0, 0, 15, 60, 300, 900];

let memoryState: GateState = {
  failedAttempts: 0,
  lockedUntil: 0,
};

function readState(): GateState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memoryState;
    const parsed = JSON.parse(raw) as Partial<GateState>;
    const failedAttempts =
      typeof parsed.failedAttempts === 'number' && parsed.failedAttempts >= 0
        ? parsed.failedAttempts
        : 0;
    const lockedUntil =
      typeof parsed.lockedUntil === 'number' && parsed.lockedUntil >= 0
        ? parsed.lockedUntil
        : 0;
    memoryState = {
      failedAttempts: Math.max(failedAttempts, memoryState.failedAttempts),
      lockedUntil: Math.max(lockedUntil, memoryState.lockedUntil),
    };
    return memoryState;
  } catch {
    return memoryState;
  }
}

function writeState(next: GateState): void {
  memoryState = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Fallback gracefully to in-memory state if storage is restricted
  }
}

export function getRemainingLockoutSeconds(now = Date.now()): number {
  const state = readState();
  if (state.lockedUntil <= now) {
    return 0;
  }
  return Math.ceil((state.lockedUntil - now) / 1000);
}

export function recordFailedAttempt(now = Date.now()): {
  failedAttempts: number;
  lockoutSeconds: number;
} {
  const current = readState();
  const nextAttempts = current.failedAttempts + 1;
  const scheduleIndex = Math.min(nextAttempts, LOCKOUT_SCHEDULE_SECONDS.length - 1);
  const lockoutSeconds = LOCKOUT_SCHEDULE_SECONDS[scheduleIndex];
  const lockedUntil = lockoutSeconds > 0 ? now + lockoutSeconds * 1000 : 0;

  writeState({
    failedAttempts: nextAttempts,
    lockedUntil,
  });

  return {
    failedAttempts: nextAttempts,
    lockoutSeconds,
  };
}

export function resetAttempts(): void {
  writeState({
    failedAttempts: 0,
    lockedUntil: 0,
  });
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
