import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Full-bleed photographic background with overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2400&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>
      
      <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl pt-24">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-normal mb-6 tracking-tight leading-tight text-foreground">
          Redefining how<br />money moves
        </h1>
        <p className="text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto font-light">
          Stablecoin infrastructure for a new global financial system.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" className="rounded-full px-8">
            View My Work <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8">
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  );
};
