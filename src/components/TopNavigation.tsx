import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const TopNavigation = () => {
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      let currentActiveSection = 'home';

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const offsetTop = element.offsetTop - 100; // Adjust offset as needed
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentActiveSection = item.id;
            break;
          }
        }
      }
      setActiveSection(currentActiveSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  return (
    <motion.div 
      className="fixed top-2 left-0 right-0 z-50"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <header className="bg-transparent text-black">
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
