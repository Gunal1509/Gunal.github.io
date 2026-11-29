import { useState, useEffect } from 'react';

export const IntroPreloader = ({ onComplete }) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const greetings = [
    { text: "Hello", lang: "EN" },
    { text: "வணக்கம்", lang: "TA" }, // Puducherry regional native
    { text: "Bonjour", lang: "FR" }, // Puducherry heritage
    { text: "नमस्ते", lang: "HI" },
    { text: "Hola", lang: "ES" },
    { text: "Ciao", lang: "IT" },
    { text: "Gunal S.", lang: "DEV" }
  ];

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Keyboard listener for Escape key to skip
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Fast words cycling interval
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => {
        if (prev < greetings.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 240);

    // Progress percentage increment
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Rapid increment with easing
        const step = Math.max(1, Math.floor((100 - prev) / 6));
        return Math.min(100, prev + step);
      });
    }, 45);

    // Auto finish after progress hits 100%
    const timer = setTimeout(() => {
      finishIntro();
    }, 1800);

    const finishIntro = () => {
      setIsExiting(true);
      setTimeout(() => {
        onComplete();
      }, 700); // Wait for curtain slide-up transition
    };

    return () => {
      clearInterval(wordInterval);
      clearInterval(progressInterval);
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete, greetings.length]);

  return (
    <div 
      className={`intro-preloader-backdrop ${isExiting ? 'preloader-slide-up' : ''}`}
      role="status"
      aria-live="polite"
    >
      {/* Top Status & Skip Action */}
      <div className="w-100 d-flex justify-content-between align-items-center px-4 py-3 position-absolute top-0 start-0">
        <div className="d-flex align-items-center gap-2 font-mono text-muted" style={{ fontSize: '0.75rem' }}>
          <span className="status-indicator"></span>
          <span>SYSTEM_INITIALIZING</span>
        </div>

        <button 
          type="button" 
          onClick={() => {
            setIsExiting(true);
            setTimeout(onComplete, 400);
          }}
          className="btn-engineering btn-ghost-eng py-1 px-3 font-mono text-muted"
          style={{ fontSize: '0.72rem' }}
          aria-label="Skip Introduction"
        >
          SKIP [ESC]
        </button>
      </div>

      {/* Center Cinematic Typography & Language Badge */}
      <div className="text-center d-flex flex-column align-items-center justify-content-center z-1 px-3">
        <div className="d-flex align-items-center gap-2 mb-3">
          <span className="badge rounded-pill font-mono" style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.16)', fontSize: '0.72rem' }}>
            {greetings[wordIndex].lang}
          </span>
          <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
            // WELCOME
          </span>
        </div>

        <div className="intro-greeting-text mb-3">
          {greetings[wordIndex].text}
        </div>

        <div className="font-mono text-secondary" style={{ fontSize: '0.85rem', letterSpacing: '0.04em' }}>
          FULL-STACK DEVELOPER &bull; SOFTWARE ENGINEER
        </div>
      </div>

      {/* Bottom Progress Bar & Counter */}
      <div className="w-100 position-absolute bottom-0 start-0 px-4 pb-4">
        <div className="container" style={{ maxWidth: '720px' }}>
          <div className="d-flex justify-content-between align-items-center mb-2 font-mono" style={{ fontSize: '0.76rem' }}>
            <span className="text-muted">PORTFOLIO_OS // BOOT_SEQUENCE</span>
            <span className="text-white fw-bold">{progress}%</span>
          </div>

          <div 
            className="w-100 rounded-pill overflow-hidden" 
            style={{ height: '3px', background: 'rgba(255, 255, 255, 0.08)' }}
          >
            <div 
              className="h-100 bg-white rounded-pill" 
              style={{ 
                width: `${progress}%`, 
                transition: 'width 80ms ease-out',
                boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)'
              }}
            ></div>
          </div>
        </div>
      </div>

    </div>
  );
};
