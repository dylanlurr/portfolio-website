import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';

import { flushSync } from 'react-dom';

export const ThemeToggle = () => {
  const eclipseId = useId();
  const switching = useRef(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');

  useEffect(() => {
    document.documentElement.classList.add('theme-ready');
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => {
      try {
        if (localStorage.getItem('theme')) return;
      } catch { /* Keep system theme available when storage is blocked. */ }
      document.documentElement.dataset.theme = media.matches ? 'dark' : 'light';
      setDark(media.matches);
    };
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, []);

  const toggle = async (event: MouseEvent<HTMLButtonElement>) => {
    if (switching.current) return;
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = theme;
      setDark(theme === 'dark');
      try {
        localStorage.setItem('theme', theme);
      } catch { /* Theme still works for the current visit. */ }
    };
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    switching.current = true;
    root.classList.add('theme-revealing');
    try {
      const transition = document.startViewTransition(() => flushSync(apply));
      await transition.ready;
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, {
        duration: 800,
        easing: 'cubic-bezier(.22, 1, .36, 1)',
        pseudoElement: '::view-transition-new(root)',
        fill: 'both',
      });
      await transition.finished;
    } catch {
      apply();
    } finally {
      root.classList.remove('theme-revealing');
      switching.current = false;
    }
  };

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
      <svg className="theme-eclipse" viewBox="0 0 32 32" width="19" height="19" fill="currentColor" aria-hidden="true">
        <defs>
          <mask id={eclipseId} maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
            <rect width="32" height="32" fill="white" />
            <circle className="theme-eclipse-shadow" cx="48" cy="16" r="10" fill="black" />
          </mask>
        </defs>
        <circle cx="16" cy="16" r="16" mask={`url(#${eclipseId})`} />
      </svg>
    </button>
  );
};
