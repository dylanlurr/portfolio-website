import { useEffect, useRef } from 'react';

export const CursorFollower = () => {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let visible = false;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let lastTime = 0;

    const draw = (angle = 0, stretch = 0) => {
      const scale = 1 + stretch;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${scale}, ${1 / scale})`;
    };

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      visible = false;
      dot.style.opacity = '0';
    };

    const follow = (time: number) => {
      const elapsed = time - lastTime;
      const progress = 1 - Math.exp(-elapsed / 105);
      lastTime = time;
      const dx = (targetX - x) * progress;
      const dy = (targetY - y) * progress;
      x += dx;
      y += dy;
      const stretch = Math.min(Math.hypot(dx, dy) / Math.max(elapsed, 1) * 0.2, 0.4);
      draw(Math.atan2(dy, dx), stretch);

      if (Math.hypot(targetX - x, targetY - y) > 0.1) {
        frame = requestAnimationFrame(follow);
      } else {
        x = targetX;
        y = targetY;
        draw();
        frame = 0;
      }
    };

    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        x = targetX;
        y = targetY;
        draw();
        dot.style.opacity = '1';
        visible = true;
      }
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(follow);
      }
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    enabled.addEventListener('change', hide);

    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      enabled.removeEventListener('change', hide);
    };
  }, []);

  return <div ref={dotRef} className="cursor-follower" aria-hidden="true" />;
};
