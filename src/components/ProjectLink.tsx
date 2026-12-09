import { useEffect, useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '@/data/projects';

const fullClip = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
const cornerClips = [
  'polygon(0 0, 100% 0, 0 0, 0 100%)',
  'polygon(0 0, 100% 0, 100% 100%, 100% 0)',
  'polygon(100% 100%, 100% 0, 100% 100%, 0 100%)',
  'polygon(0 0, 0 100%, 100% 100%, 0 100%)',
];

export const ProjectLink = ({ project }: { project: Project }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);

  useEffect(() => () => animationRef.current?.cancel(), []);

  const reveal = (clip: string, start?: string) => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const current = getComputedStyle(overlay).clipPath;
    const from = animationRef.current?.playState === 'running' ? current : start ?? current;
    animationRef.current?.cancel();
    animationRef.current = overlay.animate([{ clipPath: from }, { clipPath: clip }], {
      duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 350,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards',
    });
  };

  const pointerReveal = (event: PointerEvent<HTMLAnchorElement>, entering: boolean) => {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const right = event.clientX - bounds.left > bounds.width / 2;
    const bottom = event.clientY - bounds.top > bounds.height / 2;
    const corner = cornerClips[bottom ? (right ? 2 : 3) : (right ? 1 : 0)];
    reveal(entering ? fullClip : corner, entering ? corner : undefined);
  };

  return (
    <Link
      className="project-row"
      to={`/project/${project.id}`}
      onPointerEnter={event => pointerReveal(event, true)}
      onPointerLeave={event => {
        if (!event.currentTarget.matches(':focus-visible')) pointerReveal(event, false);
      }}
      onFocus={event => {
        if (event.currentTarget.matches(':focus-visible')) reveal(fullClip);
      }}
      onBlur={() => reveal(cornerClips[0])}
    >
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </div>
      <div
        className="project-overlay"
        ref={overlayRef}
        style={{ backgroundColor: project.hoverColors.background, color: project.hoverColors.text }}
        aria-hidden="true"
      >
        <div className="project-overlay-title">{project.title}</div>
        <p>{project.summary}</p>
      </div>
    </Link>
  );
};
