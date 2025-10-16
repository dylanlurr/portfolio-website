
import { Outlet } from 'react-router-dom';
import { Spotlight } from '@/components/Spotlight';
import { TopNavigation } from '@/components/TopNavigation';

export const NewLayout = () => {
  return (
    <div className="bg-background min-h-screen relative">
      <TopNavigation />
      <Spotlight />
      <main><Outlet /></main>
    </div>
  );
};
