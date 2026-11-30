import { useEffect, useState } from 'react';

export function OpeningCurtain() {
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

    const t1 = window.setTimeout(() => setPhase('exit'), 520);
    const t2 = window.setTimeout(() => setPhase('done'), 1180);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`opening-curtain ${phase === 'exit' ? 'is-exiting' : ''}`}
      aria-hidden="true"
    >
      <div className="opening-curtain__inner">
        <img
          src="/assets/white-logo.png"
          alt=""
          className="opening-curtain__logo"
        />
        <div className="opening-curtain__wordmark">VINTZ</div>
        <div className="opening-curtain__track">
          <div className="opening-curtain__fill" />
        </div>
      </div>
    </div>
  );
}
