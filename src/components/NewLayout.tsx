
import { ReactNode } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { Spotlight } from '@/components/Spotlight';
import { TopNavigation } from '@/components/TopNavigation';
import { useContactGlow } from '@/contexts/ContactGlowContext';

interface NewLayoutProps {
  children: ReactNode;
}

export const NewLayout = ({ children }: NewLayoutProps) => {
  const { isGlowing } = useContactGlow();

  const getGlowClass = (baseClass: string, isText: boolean = false) => {
    if (isGlowing) {
      if (isText) {
        return `${baseClass} contact-text-glow`;
      }
      return `${baseClass} contact-glow-pulse contact-glow-bright`;
    }
    return baseClass;
  };

  return (
    <div className="bg-background min-h-screen relative">
      <TopNavigation />
      <Spotlight />
      <div className="background-blobs"></div>
      <div className="fixed bottom-0 left-8 z-10 hidden md:flex flex-col items-center gap-6">
        <a href="https://github.com/dylanlurr" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-purple-500 transition-all duration-300 hover:scale-110 transform hover:drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
          <Github size={20} className={getGlowClass("")} />
        </a>
        <a href="https://www.linkedin.com/in/dylan-lorrenzo88" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-blue-600 transition-all duration-300 hover:scale-110 transform hover:drop-shadow-[0_0_15px_rgba(37,99,235,0.8)]">
          <Linkedin size={20} className={getGlowClass("")} />
        </a>
        {/* WhatsApp */}
        <a href="https://wa.me/6281292892727" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-green-500 transition-all duration-300 hover:scale-110 transform hover:drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]" title="WhatsApp">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className={getGlowClass("")}>
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
          </svg>
        </a>
        {/* Line */}
        <a href="https://line.me/ti/p/~milkitachickennugget" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-green-400 transition-all duration-300 hover:scale-110 transform hover:drop-shadow-[0_0_15px_rgba(74,222,128,0.8)]" title="Line">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className={getGlowClass("")}>
            <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.595-.061.021-.124.030-.188.030-.184 0-.363-.088-.474-.252l-2.262-3.336V12.88c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.27.173-.51.43-.595.06-.023.123-.031.19-.031.185 0 .363.089.474.253l2.262 3.334V8.108c0-.345.282-.63.628-.63.348 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.630 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.070 9.436-6.963C23.176 14.393 24 12.458 24 10.314"/>
          </svg>
        </a>
        {/* CV/Resume */}
        <a href="/newResume.pdf" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-blue-400 transition-all duration-300 hover:scale-110 transform hover:drop-shadow-[0_0_15px_rgba(96,165,250,0.8)]" title="Download Resume">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={getGlowClass("")}>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10,9 9,9 8,9"/>
          </svg>
        </a>
        <div className="w-px h-24 bg-foreground/30"></div>
      </div>
      <div className="fixed bottom-0 right-8 z-10 hidden md:flex flex-col items-center gap-6">
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=wangdylanlorrenzo88@gmail.com" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-all duration-300 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]" style={{ writingMode: 'vertical-rl' }}>
          <span className={getGlowClass("", true)}>wangdylanlorrenzo88@gmail.com</span>
        </a>
        <div className="w-px h-24 bg-foreground/30"></div>
      </div>
      <main className="container mx-auto px-24">{children}</main>
    </div>
  );
};
