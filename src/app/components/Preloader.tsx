import { useState, useEffect, useRef } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'outro' | 'done'>('loading');
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let start: number | null = null;
    const duration = 2500;
    let raf = 0;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const easeOutQuart = (x: number) => 1 - Math.pow(1 - x, 4);

    const finish = () => {
      setPhase('outro');
      onCompleteRef.current();
      setTimeout(() => setPhase('done'), 1000);
    };

    const animateProgress = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const ratio = Math.min(elapsed / duration, 1);
      setProgress(Math.floor(easeOutQuart(ratio) * 100));

      if (ratio < 1) {
        raf = requestAnimationFrame(animateProgress);
      } else {
        finishTimer = setTimeout(finish, 300);
      }
    };

    raf = requestAnimationFrame(animateProgress);

    // Safety net: requestAnimationFrame is paused in background/hidden tabs,
    // which would otherwise leave the preloader frozen at 0% forever.
    const failsafe = setTimeout(() => {
      if (start === null) {
        cancelAnimationFrame(raf);
        setProgress(100);
        finish();
      }
    }, duration + 2000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(failsafe);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] pointer-events-none transition-transform duration-[1000ms] ${
        phase === 'outro' ? '-translate-y-full' : 'translate-y-0'
      }`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)' }}
    >
      <div
        className="w-full h-full relative overflow-hidden pointer-events-auto"
        style={{ backgroundColor: '#E5E1D4' }}
      >
        <div
          className="absolute top-1/2 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full border-[6px] sm:border-[8px] md:border-[10px] transition-all duration-75"
          style={{
            left: `${progress}%`,
            transform: 'translate(-50%, -50%)',
            borderColor: '#3F1C1A',
          }}
        >
          <div className="absolute right-[22%] top-1/2 -translate-y-1/2 flex flex-col gap-2 sm:gap-3">
            <div
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full"
              style={{ backgroundColor: '#3F1C1A' }}
            />
            <div
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full"
              style={{ backgroundColor: '#3F1C1A' }}
            />
          </div>
        </div>

        <div
          className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 md:bottom-12 md:left-12 flex items-baseline leading-none"
          style={{ color: '#3F1C1A' }}
        >
          <span
            className="tabular-nums"
            style={{ fontFamily: "'Coconat', sans-serif", fontSize: 'clamp(60px, 10vw, 120px)', fontWeight: 400, letterSpacing: '-0.01em' }}
          >
            {progress}
          </span>
          <span
            className="ml-1 sm:ml-2"
            style={{ fontFamily: "'Coconat', sans-serif", fontSize: 'clamp(34px, 5.5vw, 68px)', fontWeight: 400 }}
          >
            %
          </span>
        </div>
      </div>
    </div>
  );
}
