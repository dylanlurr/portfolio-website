import { ReactNode } from 'react';
import { Navigation } from '@/components/Navigation';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="bg-background min-h-screen relative">
      <div className="background-blobs"></div>
      <Navigation />
      <main>{children}</main>
    </div>
  );
};