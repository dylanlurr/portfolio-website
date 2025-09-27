import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export const TopNavigation = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  const navItems = [
    { id: 'about', label: 'About Me' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact Me' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (lastScrollY.current < currentScrollY && currentScrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentScrollY;

      const sections = navItems.map(item => item.id);
      const viewportHeight = window.innerHeight;
      
      // Find which section is most visible in the viewport
      let activeSection = sections[0];
      let maxVisibility = 0;

      sections.forEach(sectionId => {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top;
          const elementBottom = rect.bottom;
          
          // Calculate how much of the section is visible
          const visibleTop = Math.max(0, -elementTop);
          const visibleBottom = Math.min(viewportHeight, elementBottom);
          const visibleHeight = Math.max(0, visibleBottom - Math.max(0, elementTop));
          
          // Calculate visibility percentage
          const visibility = visibleHeight / viewportHeight;
          
          // Section is considered active if it's more than 50% visible
          if (visibility > 0.5 && visibility > maxVisibility) {
            maxVisibility = visibility;
            activeSection = sectionId;
          }
        }
      });

      setActiveSection(activeSection);
    };

    // Initial call to set the correct section on load
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div 
      className="fixed top-7 left-0 right-0 z-50 flex justify-center"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      <nav className="bg-card/90 backdrop-blur-strong rounded-full px-8 py-2.5 glass-card">
        <div className="flex items-center space-x-8">
          {/* Navigation Items */}
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? 'text-green-400'
                  : 'text-foreground hover:text-green-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </motion.div>
  );
};
