import { useLayoutEffect, useRef, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SmoothScroll } from './components/SmoothScroll';
import { CursorFollower } from './components/CursorFollower';
import { ThemeToggle } from './components/ThemeToggle';
import { Preloader } from './components/Preloader';
import { PageTransition } from './components/PageTransition';
import Index from './pages/Index';
import { ProjectDetail } from './pages/ProjectDetail';

const App = () => {
  const [loading, setLoading] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (contentRef.current) contentRef.current.inert = loading;
  }, [loading]);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      {!loading && <SmoothScroll />}
      {!loading && <CursorFollower />}
      {!loading && <ThemeToggle />}
      {!loading && <PageTransition />}
      <div
        className={`site-content${loading ? '' : ' site-content-ready'}`}
        ref={contentRef}
        aria-hidden={loading || undefined}
      >
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/project/:projectId" element={<ProjectDetail />} />
          <Route path="/work/:projectId" element={<ProjectDetail />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
