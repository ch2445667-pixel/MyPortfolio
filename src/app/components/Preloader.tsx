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

    const easeOutQuart = (x: number) => 1 - Math.pow(1 - x, 4);

    const animateProgress = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const ratio = Math.min(elapsed / duration, 1);
      setProgress(Math.floor(easeOutQuart(ratio) * 100));

      if (ratio < 1) {
        raf = requestAnimationFrame(animateProgress);
      } else {
        setTimeout(() => {
          setPhase('outro');
          onCompleteRef.current();
          setTimeout(() => setPhase('done'), 1000);
        }, 300);
      }
    };

    raf = requestAnimationFrame(animateProgress);
    return () => cancelAnimationFrame(raf);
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
        style={{ backgroundColor: '#0279BB' }}
      >
        <div
          className="absolute top-1/2 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full border-[6px] sm:border-[8px] md:border-[10px] transition-all duration-75"
          style={{
            left: `${progress}%`,
            transform: 'translate(-50%, -50%)',
            borderColor: '#FFFFFF',
          }}
        >
          <div className="absolute right-[22%] top-1/2 -translate-y-1/2 flex flex-col gap-2 sm:gap-3">
            <div
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full"
              style={{ backgroundColor: '#FFFFFF' }}
            />
            <div
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full"
              style={{ backgroundColor: '#FFFFFF' }}
            />
          </div>
        </div>

        <div
          className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 md:bottom-12 md:left-12 flex items-baseline gap-4 md:gap-6"
          style={{ color: '#FFFFFF', fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          <span
            className="mb-2 sm:mb-4 md:mb-6 uppercase"
            style={{ fontSize: 'clamp(10px, 0.9vw, 14px)', fontWeight: 700, letterSpacing: '0.18em' }}
          >
            Loading
          </span>

          <div className="flex items-baseline leading-none">
            <span
              className="tabular-nums"
              style={{ fontSize: 'clamp(80px, 14vw, 160px)', fontWeight: 800, letterSpacing: '-0.04em' }}
            >
              {progress}
            </span>
            <span
              className="ml-1 sm:ml-2"
              style={{ fontSize: 'clamp(48px, 8vw, 96px)', fontWeight: 800 }}
            >
              %
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
