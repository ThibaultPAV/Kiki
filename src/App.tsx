import { useCallback, useState } from 'react';
import { CountdownGate, UNLOCK_TIMESTAMP_MS } from './components/CountdownGate';
import { LetterStory } from './components/LetterStory';
import { PasswordGate } from './components/PasswordGate';
import { SnowCanvas } from './components/SnowCanvas';
import type { LetterPayload } from './types/letter';

export default function App() {
  const [dateUnlocked, setDateUnlocked] = useState<boolean>(
    () => Date.now() >= UNLOCK_TIMESTAMP_MS,
  );
  const [letter, setLetter] = useState<LetterPayload | null>(null);

  const handleDateUnlocked = useCallback(() => {
    setDateUnlocked(true);
  }, []);

  return (
    <div
      className="theme-atmosphere-nuit relative min-h-screen w-full overflow-x-hidden"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--fg)',
      }}
    >
      <SnowCanvas />

      {!dateUnlocked ? (
        <CountdownGate onUnlocked={handleDateUnlocked} />
      ) : letter ? (
        <LetterStory letter={letter} />
      ) : (
        <PasswordGate
          onUnlock={(unlockedLetter) => {
            setLetter(unlockedLetter);
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}
    </div>
  );
}
