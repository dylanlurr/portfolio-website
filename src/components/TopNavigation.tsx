import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

export const TopNavigation = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const userInteracted = useRef(false);
  const ticking = useRef(false);
  
  // Cache section elements to avoid repeated DOM queries
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = useCallback((sectionId: string) => {
    // Set user interacted flag to keep navbar visible
    userInteracted.current = true;
    setIsVisible(true);
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }

    // Clear the flag after navigation completes
    setTimeout(() => {
      userInteracted.current = false;
    }, 1000);
  }, []);

  useEffect(() => {
    // Cache section elements on mount
    navItems.forEach(item => {
      const element = document.getElementById(item.id);
      if (element) {
        sectionRefs.current.set(item.id, element);
      }
    });

    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Clear existing timeout when user scrolls
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const scrollY = target.scrollTop;
          const isScrollingDown = scrollY > lastScrollY.current;

          // Don't hide navbar if user just clicked a navigation item
          if (userInteracted.current) {
            lastScrollY.current = scrollY;
            ticking.current = false;
            return;
          }

          // Show navbar at the top, hide when scrolling down, show when scrolling up
          if (scrollY < 100) {
            setIsVisible(true);
          } else if (isScrollingDown && scrollY > lastScrollY.current + 10) {
            setIsVisible(false);
          } else if (!isScrollingDown && lastScrollY.current > scrollY + 10) {
            setIsVisible(true);
          }

          lastScrollY.current = scrollY;

          // Update active section - optimized with cached refs
          let currentActiveSection = 'home';
          const scrollContainer = target;
          const isNearBottom = scrollY + scrollContainer.clientHeight >= scrollContainer.scrollHeight - 100;
          
          if (isNearBottom) {
            currentActiveSection = 'contact';
          } else {
            const viewportMiddle = scrollY + scrollContainer.clientHeight / 2;
            
            for (const item of navItems) {
              const element = sectionRefs.current.get(item.id);
              if (element) {
                const elementTop = element.offsetTop;
                const elementBottom = elementTop + element.offsetHeight;

                if (viewportMiddle >= elementTop && viewportMiddle < elementBottom) {
                  currentActiveSection = item.id;
                  break;
                }
              }
            }
          }
          setActiveSection(currentActiveSection);

          // Set new timeout to show navbar after idle
          const timeout = setTimeout(() => {
            setIsVisible(true);
          }, 700);
          
          scrollTimeout.current = timeout;

          ticking.current = false;
        });

        ticking.current = true;
      }
    };

    // Find the scroll container
    const scrollContainer = document.querySelector('.overflow-y-scroll');
    
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        scrollContainer.removeEventListener('scroll', handleScroll);
        if (scrollTimeout.current) {
          clearTimeout(scrollTimeout.current);
        }
      };
    }
  }, [navItems]);

  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: 0, opacity: 1 }}
      animate={{ 
        y: isVisible ? 0 : -100, 
        opacity: isVisible ? 1 : 0 
      }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      style={{ willChange: 'transform, opacity' }}
    >
      <header className="bg-white/95 text-black shadow-sm">
        <nav className="container mx-auto px-6 py-4 relative flex justify-center items-center">
          <div className="absolute left-6 top-1/2 -translate-y-1/2">
            <img src="/dl-logo-navbar.svg" alt="logo" className="h-12 w-20" loading="lazy" />
          </div>

          {/* Centered Navigation Links with spacing */}
          <div className="flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  scrollToSection(item.id);
                  setActiveSection(item.id);
                }}
                className="relative px-3 py-2 text-sm text-black hover:text-gray-600 group"
              >
                <span
                  className="block"
                  style={{
                    fontWeight: activeSection === item.id ? 700 : 500,
                    transition: 'font-weight 0.3s ease-in-out'
                  }}
                >
                  {item.label}
                </span>
                {activeSection === item.id && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
                    style={{ willChange: 'opacity' }}
                  />
                )}
              </button>
            ))}
          </div>
        </nav>
      </header>
    </motion.div>
  );
};
