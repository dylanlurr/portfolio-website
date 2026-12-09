import { useLayoutEffect, useState } from 'react';

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const timers: ReturnType<typeof setTimeout>[] = [];
    let disposed = false;
    let assetsReady = false;
    let frame = 0;
    let displayedProgress = 0;
    let lastTime = performance.now();
    const image = document.querySelector<HTMLImageElement>('.article-figure img');
    const resources = [document.fonts.ready, ...(image ? [image.decode()] : [])];

    void Promise.allSettled(resources).then(() => {
      if (!disposed) assetsReady = true;
    });
    // Continue opening even if a font or image request never settles.
    timers.push(setTimeout(() => { assetsReady = true; }, 4000));

    const tick = (time: number) => {
      const elapsed = Math.min(Math.max(time - lastTime, 0), 64);
      lastTime = time;
      displayedProgress = Math.min(assetsReady ? 100 : 95, displayedProgress + elapsed / 9);
      setProgress(Math.floor(displayedProgress));

      if (displayedProgress < 100) {
        frame = requestAnimationFrame(tick);
        return;
      }

      timers.push(setTimeout(() => {
        setLeaving(true);
        timers.push(setTimeout(onComplete, 750));
      }, 180));
    };
    frame = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div className={`preloader${leaving ? ' preloader-leaving' : ''}`} role="status" aria-label="Loading website">
      <div className="preloader-inner" aria-hidden="true">
        <span className="preloader-word">Welcome</span>
        <span className="preloader-track">
          <span className="preloader-progress" style={{ transform: `scaleX(${progress / 100})` }} />
        </span>
        <span className="preloader-percentage">{progress}%</span>
      </div>
    </div>
  );
};
