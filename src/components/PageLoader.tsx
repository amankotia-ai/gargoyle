import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function PageLoader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const overlayElement = overlayRef.current;
    if (!overlayElement) return;

    const timeline = gsap.timeline({
      defaults: { ease: 'power4.out' },
      onComplete: () => setIsDone(true),
    });

    // Initial dark overlay, then reveal up
    timeline
      .set(overlayElement, { yPercent: 0 })
      .to(overlayElement, { yPercent: -100, duration: 1.1, delay: 0.25 })
      .set(overlayElement, { display: 'none' });

    return () => {
      timeline.kill();
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[60] bg-black flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="text-center">
        <div className="text-2xl md:text-3xl font-semibold tracking-tight text-white">Gargoyle</div>
        <div className="mt-3 h-[1px] w-24 bg-neutral-700 mx-auto overflow-hidden">
          <div className="h-full w-1/3 bg-white animate-[loader_1.2s_ease-in-out_infinite]"></div>
        </div>
      </div>
      <style>
        {`
          @keyframes loader {
            0% { transform: translateX(-150%); }
            50% { transform: translateX(0%); }
            100% { transform: translateX(150%); }
          }
        `}
      </style>
    </div>
  );
}


