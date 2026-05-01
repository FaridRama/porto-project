import { useState, useEffect } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Show loading screen for 2.5 seconds
    const timer = setTimeout(() => {
      setIsFadingOut(true);
      // Remove from DOM after fade out transition (e.g., 500ms)
      setTimeout(() => {
        onComplete();
      }, 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-[var(--bg-section)] flex flex-col items-center justify-center transition-opacity duration-500 ease-in-out ${isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <style>
        {`
          @keyframes slideUpFade {
            0% { opacity: 0; transform: translateY(30px) scale(0.95); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-slide-up {
            animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
          }
          .delay-100 { animation-delay: 100ms; }
          .delay-300 { animation-delay: 300ms; }
          .delay-500 { animation-delay: 500ms; }
          .delay-700 { animation-delay: 700ms; }
        `}
      </style>

      <div className="flex flex-col items-center justify-center">
        
        {/* Top Icons */}
        <div className="flex items-center gap-6 mb-8">
          <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.15)] relative animate-slide-up delay-100">
            <div className="absolute inset-0 bg-[var(--primary)] blur-[25px] opacity-20 rounded-full" />
            <i className="fa-solid fa-code text-xl text-[var(--text-white)] relative z-10" />
          </div>
          <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.15)] relative animate-slide-up delay-300">
            <div className="absolute inset-0 bg-[var(--primary)] blur-[25px] opacity-20 rounded-full" />
            <i className="fa-regular fa-user text-xl text-[var(--text-white)] relative z-10" />
          </div>
          <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.15)] relative animate-slide-up delay-500">
            <div className="absolute inset-0 bg-[var(--primary)] blur-[25px] opacity-20 rounded-full" />
            <i className="fa-solid fa-code-branch text-xl text-[var(--text-white)] relative z-10" />
          </div>
        </div>

        {/* Text */}
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-white)] text-center mb-2 tracking-wide drop-shadow-lg animate-slide-up delay-500">
          Welcome To My
        </h1>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--primary)] text-center mb-10 tracking-wide drop-shadow-[0_0_15px_rgba(37,99,235,0.4)] animate-slide-up delay-700">
          Portfolio Website
        </h1>

        {/* Bottom Tag */}
        <div className="flex items-center gap-2 text-[var(--primary)] font-medium 
                        px-4 py-2 rounded-full relative animate-slide-up delay-700">
          <div className="absolute inset-0 bg-[var(--primary)] blur-[20px] opacity-10 rounded-full" />
          <i className="fa-solid fa-globe relative z-10 animate-pulse" />
          <span className="relative z-10 tracking-wider">Farid Ramadhan</span>
        </div>
        
      </div>
    </div>
  );
}
