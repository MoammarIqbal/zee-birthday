import { useEffect, useRef, useState } from 'react';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export default function LiquidReveal({ baseSrc, revealSrc, onComplete, trigger }) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const startRef = useRef(null);
  const completedRef = useRef(false);

  useEffect(() => {
    // 🔥 RESET setiap trigger berubah
    setProgress(0);
    startRef.current = null;
    completedRef.current = false;

    const duration = 7600;

    const tick = (timestamp) => {
      if (completedRef.current) return;

      if (!startRef.current) startRef.current = timestamp;

      const elapsed = timestamp - startRef.current;
      const raw = clamp(elapsed / duration, 0, 1);
      const next = easeInOutSine(raw) * 100;

      setProgress(next);

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        completedRef.current = true;
        setProgress(100);
        onComplete?.();
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger]); // 🔥 KEY DI SINI

  return (
    <div className="liquid-card">
      <div className="liquid-stage" style={{ '--progress': `${progress}%` }}>
        <img className="liquid-img liquid-base" src={baseSrc} />

        <img
          className="liquid-img liquid-reveal"
          src={revealSrc}
          style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
        />

        <div className="liquid-water">
          <div className="liquid-wave" />
        </div>

        <div className="liquid-label">
          <span>loading memories</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}