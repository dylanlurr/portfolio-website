import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { projects } from '@/data/projects';

const empty = [0, 0, -16.5, 43.5, 0, 60, 16.5, 16.5, 80, 0, 80, 0];
const full = [0, 0, 63.5, -16.5, 80, 0, 16.5, 16.5, 0, 60, 0, 60];
const pathData = (v: number[]) => `M 0,0 c ${v.join(' ')} L 0,60 Z`;

const horizontalPath = (amount: number) => {
  const edge = 80 * amount;
  const bend = 18 * Math.sin(Math.PI * amount);
  return `M 0,0 H ${edge} C ${edge - bend},18 ${edge + bend},42 ${edge},60 H 0 Z`;
};

type HomeReveal = { x: number; y: number; radius: number };

const circlePath = (x: number, y: number, radius: number) =>
  `M ${x - radius},${y} a ${radius},${radius} 0 1,0 ${radius * 2},0 a ${radius},${radius} 0 1,0 ${-radius * 2},0 Z`;

export const PageTransition = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const grainRef = useRef<SVGPatternElement>(null);
  const snapshotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<SVGPathElement>(null);
  const busy = useRef(false);
  const frame = useRef(0);
  const sweep = useRef<string | undefined>();
  const homeReveal = useRef<HomeReveal | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const overlay = overlayRef.current;
    const path = pathRef.current;
    const grain = grainRef.current;
    const counter = counterRef.current;
    const snapshot = snapshotRef.current;
    const outline = outlineRef.current;
    if (!overlay || !path || !grain || !counter || !snapshot || !outline) return;

    const animate = (opening: boolean, complete: () => void) => {
      const mirror = sweep.current === 'next' ? 'translate(80 0) scale(-1 1)' : '';
      const exit = opening ? '' : 'rotate(180 40 30)';
      path.setAttribute('transform', `${mirror} ${exit}`.trim());
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(opening ? elapsed / 600 : Math.max(0, elapsed - 750) / 450, 1);
        if (!opening) {
          counter.textContent = `${Math.min(100, Math.floor(elapsed / 6))}%`;
          counter.style.opacity = elapsed < 750 ? '1' : '0';
        }
        const eased = progress * progress * (3 - 2 * progress);
        const amount = opening ? eased : 1 - eased;
        if (homeReveal.current) {
          const { x, y, radius } = homeReveal.current;
          const wipe = circlePath(x, y, radius * amount);
          const viewport = `M 0,0 H ${overlay.clientWidth} V ${overlay.clientHeight} H 0 Z`;
          snapshot.style.clipPath = `path(evenodd, "${viewport} ${wipe}")`;
          outline.setAttribute('d', wipe);
        } else {
          const shape = sweep.current
            ? horizontalPath(amount)
            : pathData(empty.map((value, i) => value + (full[i] - value) * amount));
          path.setAttribute('d', shape);
        }
        if (progress < 1) frame.current = requestAnimationFrame(tick);
        else complete();
      };
      frame.current = requestAnimationFrame(tick);
    };

    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
      const target = new URL(anchor.href);
      if (target.origin !== window.location.origin || target.pathname === window.location.pathname) return;
      if (!['/', '/project/', '/work/'].some(prefix => prefix === '/' ? target.pathname === '/' : target.pathname.startsWith(prefix))) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      event.preventDefault();
      event.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      const destination = projects.find(project => target.pathname.endsWith(`/${project.id}`));
      const current = projects.find(project => window.location.pathname.endsWith(`/${project.id}`));
      overlay.style.fill = (destination ?? current)?.hoverColors.background ?? '#121212';
      grain.setAttribute('width', String(128 * 80 / overlay.clientWidth));
      grain.setAttribute('height', String(128 * 60 / overlay.clientHeight));
      path.removeAttribute('transform');
      sweep.current = anchor.dataset.projectSweep;
      path.setAttribute('d', sweep.current ? horizontalPath(0) : pathData(empty));
      homeReveal.current = null;
      overlay.classList.remove('page-transition-home');
      if (target.pathname === '/' && anchor.classList.contains('identity-link')) {
        const bounds = anchor.getBoundingClientRect();
        const x = event.detail === 0 ? bounds.left + bounds.width / 2 : event.clientX;
        const y = event.detail === 0 ? bounds.top + bounds.height / 2 : event.clientY;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 4;
        homeReveal.current = { x, y, radius };
        const content = document.querySelector<HTMLElement>('.site-content');
        if (content) {
          const clone = content.cloneNode(true) as HTMLElement;
          clone.inert = true;
          clone.style.animation = 'none';
          clone.style.transform = `translateY(${-window.scrollY}px)`;
          snapshot.replaceChildren(clone);
        }
        snapshot.style.clipPath = 'none';
        outline.setAttribute('d', circlePath(x, y, 0));
        overlay.classList.add('page-transition-home');
      }
      counter.textContent = '0%';
      counter.style.opacity = '0';
      overlay.style.visibility = 'visible';
      if (homeReveal.current) navigate(target.pathname + target.search + target.hash);
      else animate(true, () => navigate(target.pathname + target.search + target.hash));
    };

    // The new route has committed before the spill reveals its content.
    if (busy.current) {
      if (homeReveal.current) {
        overlay.style.visibility = 'visible';
        animate(true, () => {
          overlay.style.visibility = 'hidden';
          snapshot.replaceChildren();
          busy.current = false;
          homeReveal.current = null;
        });
      } else {
        overlay.style.visibility = 'visible';
        frame.current = requestAnimationFrame(() => {
          animate(false, () => {
            overlay.style.visibility = 'hidden';
            busy.current = false;
          });
        });
      }
    }
    document.addEventListener('click', click, true);
    return () => {
      document.removeEventListener('click', click, true);
      cancelAnimationFrame(frame.current);
      overlay.style.visibility = 'hidden';
    };
  }, [location.key, navigate]);

  return (
    <div ref={overlayRef} className="page-transition" aria-hidden="true">
      <svg viewBox="0 0 80 60" preserveAspectRatio="none">
        <defs>
          <pattern ref={grainRef} id="transition-grain" patternUnits="userSpaceOnUse" viewBox="0 0 128 128" preserveAspectRatio="none">
            <image href="/project-grain.png" width="128" height="128" />
          </pattern>
          <path id="transition-shape" ref={pathRef} d={pathData(empty)} />
        </defs>
        <use href="#transition-shape" />
        <use href="#transition-shape" className="page-transition-grain" />
      </svg>
      <div ref={snapshotRef} className="page-transition-snapshot" />
      <svg className="page-transition-outline" aria-hidden="true">
        <path ref={outlineRef} fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
      </svg>
      <span ref={counterRef} className="page-transition-counter">0%</span>
    </div>
  );
};
