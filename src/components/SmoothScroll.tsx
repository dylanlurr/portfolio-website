import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

export const SmoothScroll = () => {
  const lenis = useRef<Lenis | null>(null);
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    const instance = new Lenis({
      autoRaf: true,
      // Routes and loaded images can change the page height after the initial measurement.
      naiveDimensions: true,
      lerp: 0.085,
      wheelMultiplier: 1,
      anchors: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });
    lenis.current = instance;

    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    lenis.current?.resize();
    lenis.current?.scrollTo(target ?? 0, { immediate: true, force: true });
  }, [pathname, hash, key]);

  return null;
};
