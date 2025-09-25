
import { ReactNode } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { Spotlight } from '@/components/Spotlight';

interface NewLayoutProps {
  children: ReactNode;
}

export const NewLayout = ({ children }: NewLayoutProps) => {
  return (
    <div className="bg-background min-h-screen relative">
      <Spotlight />
      <div className="background-blobs"></div>
      <div className="fixed bottom-0 left-8 z-10 hidden md:flex flex-col items-center gap-6">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors duration-300">
          <Github size={20} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors duration-300">
          <Linkedin size={20} />
        </a>
        <div className="w-px h-24 bg-foreground/30"></div>
      </div>
      <div className="fixed bottom-0 right-8 z-10 hidden md:flex flex-col items-center gap-6">
        <a href="mailto:wangdylanlorrenzo88@gmail.com" className="text-foreground/60 hover:text-primary transition-colors duration-300" style={{ writingMode: 'vertical-rl' }}>
          wangdylanlorrenzo88@gmail.com
        </a>
        <div className="w-px h-24 bg-foreground/30"></div>
      </div>
      <main className="container mx-auto px-24">{children}</main>
    </div>
  );
};
