import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useContactGlow } from '@/contexts/ContactGlowContext';

export const TopNavigation = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { triggerGlow } = useContactGlow();

  const navItems = [
    { id: 'about', label: 'About Me' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'work', label: 'Projects' },
    { id: 'contact', label: 'Contact Me' }
  ];

  const scrollToSection = (sectionId: string) => {
    // Special handling for contact section (doesn't exist on page)
    if (sectionId === 'contact') {
      triggerGlow();
      setActiveSection('contact');
      // Scroll to bottom of the page or work section
      const workSection = document.getElementById('work');
      if (workSection) {
        workSection.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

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

      // Only update active section if we've scrolled more than 50px from top
      if (currentScrollY > 50) {
        // Only check sections that actually exist on the page
        const sectionsToCheck = ['about', 'experience', 'skills', 'work'];
        const offset = window.innerHeight * 0.4;

        let currentActiveSection = 'about'; // Default to about
        for (const sectionId of sectionsToCheck) {
          const element = document.getElementById(sectionId);
          if (element && element.offsetTop <= currentScrollY + offset) {
            currentActiveSection = sectionId;
          }
        }

        // Check if we're at the bottom of the page
        const body = document.body;
        const html = document.documentElement;
        const docHeight = Math.max(body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight);
        if (window.innerHeight + window.scrollY >= docHeight - 100) {
            currentActiveSection = 'work'; // Last actual section
        }

        setActiveSection(currentActiveSection);
      } else {
        // When at the top of the page, always show "About Me" as active
        setActiveSection('about');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Don't call handleScroll immediately to preserve initial "about" state
    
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
