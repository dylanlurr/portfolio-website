import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

export const TopNavigation = () => {
  const [activeSection, setActiveSection] = useState('home');
  const controls = useAnimation();
  const [lastY, setLastY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [scrollTimeout, setScrollTimeout] = useState<NodeJS.Timeout | null>(null);
  const [userInteracted, setUserInteracted] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (sectionId: string) => {
    // Set user interacted flag to keep navbar visible
    setUserInteracted(true);
    setIsVisible(true);
    controls.start('visible');
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }

    // Clear the flag after navigation completes (after smooth scroll finishes)
    setTimeout(() => {
      setUserInteracted(false);
    }, 1000);
  };

  useEffect(() => {
    let lastScrollY = 0;
    let ticking = false;

    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Clear existing timeout when user scrolls
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = target.scrollTop;
          const isScrollingDown = scrollY > lastScrollY;

          // Don't hide navbar if user just clicked a navigation item
          if (userInteracted) {
            lastScrollY = scrollY;
            ticking = false;
            return;
          }

          // Show navbar at the top, hide when scrolling down, show when scrolling up
          if (scrollY < 100) {
            setIsVisible(true);
            controls.start('visible');
          } else if (isScrollingDown && scrollY > lastScrollY + 10) {
            setIsVisible(false);
            controls.start('hidden');
          } else if (!isScrollingDown && lastScrollY > scrollY + 10) {
            setIsVisible(true);
            controls.start('visible');
          }

          lastScrollY = scrollY;

          // Update active section
          let currentActiveSection = 'home';
          const scrollContainer = target;
          const isNearBottom = scrollY + scrollContainer.clientHeight >= scrollContainer.scrollHeight - 100;
          
          // If near the bottom, set contact as active
          if (isNearBottom) {
            currentActiveSection = 'contact';
          } else {
            // Otherwise, check which section is in view
            for (const item of navItems) {
              const element = document.getElementById(item.id);
              if (element) {
                const elementTop = element.offsetTop;
                const elementBottom = elementTop + element.offsetHeight;
                const viewportTop = scrollY;
                const viewportMiddle = scrollY + scrollContainer.clientHeight / 2;

                // Check if the middle of the viewport is within this section
                if (viewportMiddle >= elementTop && viewportMiddle < elementBottom) {
                  currentActiveSection = item.id;
                  break;
                }
              }
            }
          }
          setActiveSection(currentActiveSection);

          // Set new timeout to show navbar after 1.5 seconds of inactivity
          const timeout = setTimeout(() => {
            setIsVisible(true);
            controls.start('visible');
          }, 700); // 1.5 seconds
          
          setScrollTimeout(timeout);

          ticking = false;
        });

        ticking = true;
      }
    };

    // Find the scroll container (the div with overflow-y-scroll)
    const scrollContainer = document.querySelector('.overflow-y-scroll');
    
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        scrollContainer.removeEventListener('scroll', handleScroll);
        if (scrollTimeout) {
          clearTimeout(scrollTimeout);
        }
      };
    }
  }, [controls, scrollTimeout, navItems, userInteracted]);

  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 z-50"
      initial="visible"
      animate={controls}
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: -100, opacity: 0 },
      }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      <header className="bg-white/80 backdrop-blur-md text-black shadow-sm">
        <nav className="container mx-auto px-6 py-4 relative flex justify-center items-center">
          <div className="absolute left-6 top-1/2 -translate-y-1/2">
            <img src="/dl-logo-navbar.svg" alt="logo" className="h-12 w-20" />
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
                <motion.span
                  className="block"
                  animate={{
                    fontWeight: activeSection === item.id ? 700 : 500,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut"
                  }}
                >
                  {item.label}
                </motion.span>
                {activeSection === item.id && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
                    layoutId="underline"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30
                    }}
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
