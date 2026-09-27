import React, { useState, useEffect } from 'react';

export default function App() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'outro' | 'done'

  useEffect(() => {
    let start = null;
    const duration = 2500; // 2.5 seconds total loading time

    // A smooth ease-out function for realistic loading feel
    const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);

    const animateProgress = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progressRatio = Math.min(elapsed / duration, 1);
      
      const easedProgress = easeOutQuart(progressRatio);
      setProgress(Math.floor(easedProgress * 100));

      if (progressRatio < 1) {
        requestAnimationFrame(animateProgress);
      } else {
        // Once hit 100%, hold for a brief moment, then trigger the slide-up outro
        setTimeout(() => {
          setPhase('outro');
          
          // After the slide-up animation completes, set to done to fully unmount it
          setTimeout(() => setPhase('done'), 1000); 
        }, 300);
      }
    };

    requestAnimationFrame(animateProgress);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-[#0d0d0d] overflow-hidden font-sans selection:bg-[#FFE600] selection:text-black">
      
      {/* --- MOCK BACKGROUND WEBSITE --- */}
      {/* This is the site that gets revealed when the yellow box slides up */}
      <div className="absolute inset-0 z-0 text-white flex flex-col">
        {/* Navbar */}
        <header className="flex justify-between items-center px-6 py-6 sm:px-12 sm:py-8 border-b border-white/10">
          <div className="text-xl sm:text-2xl font-black tracking-tighter">
            UNBENCH <span className="text-xs align-top opacity-50">®</span>
          </div>
          <nav className="hidden md:flex gap-10 text-xs font-bold tracking-widest text-white/80">
            <a href="#" className="hover:text-white transition-colors">FIND DEVS</a>
            <a href="#" className="hover:text-white transition-colors">FIND WORK</a>
          </nav>
          <div className="flex items-center gap-6 text-xs font-bold tracking-widest">
            <a href="#" className="hidden sm:block hover:text-white/80 transition-colors">LOG IN</a>
            <button className="bg-white text-black px-5 py-3 rounded-full hover:bg-white/90 transition-colors">
              TRY IT FOR FREE <span className="ml-2">&rarr;</span>
            </button>
            <button className="hidden sm:flex items-center gap-2">
              MENU <div className="w-6 h-[2px] bg-white relative before:absolute before:w-6 before:h-[2px] before:bg-white before:-top-1.5 after:absolute after:w-6 after:h-[2px] after:bg-white after:top-1.5"></div>
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <main className="flex-1 flex flex-col justify-center px-6 sm:px-12 md:px-24 relative z-10">
          {/* Subtle background glow/gradient to match video aesthetics */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-l from-white/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>

          <h1 className="text-5xl sm:text-7xl md:text-[6.5rem] lg:text-[8rem] font-black uppercase tracking-tighter leading-[0.9] text-white">
            Find Devs <br />
            Or get a dream project <br />
            For your
            
            {/* Inline Smiley Face in Typography */}
            <span className="inline-flex relative items-center justify-center bg-[#FFE600] w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full mx-3 sm:mx-4 md:mx-6 border-[4px] sm:border-[6px] md:border-[8px] border-black align-middle flex-shrink-0">
              <div className="absolute right-[25%] top-1/2 -translate-y-1/2 flex flex-col gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 bg-black rounded-full"></div>
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 bg-black rounded-full"></div>
              </div>
            </span>
            
            Company
          </h1>
          
          <div className="flex flex-wrap gap-4 mt-12 md:mt-16">
            <button className="border border-white/20 rounded-full px-6 py-4 uppercase text-xs font-bold tracking-widest flex items-center gap-4 hover:bg-white hover:text-black transition-all">
              Find Devs &rarr;
            </button>
            <button className="border border-white/20 rounded-full px-6 py-4 uppercase text-xs font-bold tracking-widest flex items-center gap-4 hover:bg-white hover:text-black transition-all">
              Find Work &rarr;
            </button>
          </div>
        </main>
      </div>


      {/* --- YELLOW LOADING OVERLAY --- */}
      {/* This wrapper handles the smooth slide-up transition when loading finishes.
        We unmount it completely (phase === 'done') so the site below is fully interactive.
      */}
      {phase !== 'done' && (
        <div 
          className={`absolute inset-0 z-50 flex items-center justify-center p-3 sm:p-5 transition-transform duration-[800ms] pointer-events-none ${
            phase === 'outro' ? '-translate-y-full' : 'translate-y-0'
          }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)' }} // Snappy, elegant easing
        >
          <div className="w-full h-full bg-[#FFE600] rounded-[30px] sm:rounded-[40px] relative overflow-hidden shadow-2xl pointer-events-auto">
            
            {/* The Rolling Smiley Face */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full border-[6px] sm:border-[8px] md:border-[10px] border-[#111111] transition-all duration-75"
              style={{
                // Moves perfectly from left edge to right edge based on progress.
                // -translate-x-1/2 ensures exactly half is hidden at 0% and 100%.
                left: `${progress}%`,
                transform: 'translate(-50%, -50%)' 
              }}
            >
              {/* Vertical Eyes (looking right) */}
              <div className="absolute right-[22%] top-1/2 -translate-y-1/2 flex flex-col gap-2 sm:gap-3">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-[#111111] rounded-full"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-[#111111] rounded-full"></div>
              </div>
            </div>

            {/* Bottom Left Loading Text & Percentage */}
            <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 md:bottom-12 md:left-12 flex items-baseline gap-4 md:gap-6 text-[#111111]">
              <span className="text-[10px] sm:text-xs md:text-sm font-bold tracking-widest mb-2 sm:mb-4 md:mb-6 uppercase">
                Loading
              </span>
              
              <div className="flex items-baseline leading-none">
                <span className="text-[5rem] sm:text-[7rem] md:text-[10rem] font-black tracking-tighter tabular-nums">
                  {progress}
                </span>
                <span className="text-[3rem] sm:text-[4rem] md:text-[6rem] font-black ml-1 sm:ml-2">
                  %
                </span>
              </div>
            </div>

          </div>
        </div>
      )}
      
    </div>
  );
}