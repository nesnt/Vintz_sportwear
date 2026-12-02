import { useEffect, useState } from 'react';

interface OpeningCurtainProps {
  loading: boolean;
  progress?: number;
}

export function OpeningCurtain({ loading, progress = 0 }: OpeningCurtainProps) {
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'enter';
  });

  useEffect(() => {
    if (phase === 'done') return;
    if (loading) {
      setPhase('enter');
      return;
    }

    setPhase('exit');
    const tDone = window.setTimeout(() => setPhase('done'), 680);

    return () => {
      window.clearTimeout(tDone);
    };
  }, [loading, phase]);

  if (phase === 'done') return null;

  const clampedProgress = Math.min(1, Math.max(0, loading ? progress : 1));

  return (
    <div
      className={`opening-curtain ${phase === 'exit' ? 'is-exiting' : ''}`}
      aria-hidden={!loading}
      aria-busy={loading}
    >
      <div className="opening-curtain__inner">
        <img
          src="/assets/white-logo.png"
          alt=""
          className="opening-curtain__logo"
        />
        <div className="opening-curtain__wordmark">VINTZ</div>
        <div className="opening-curtain__track">
          <div
            className="opening-curtain__fill"
            style={{ transform: `scaleX(${clampedProgress})` }}
          />
        </div>
      </div>
    </div>
  );
}
