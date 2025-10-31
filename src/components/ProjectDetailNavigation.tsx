import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface ProjectDetailNavigationProps {
  isVisible: boolean;
  handleNavigation: (sectionId: string) => void;
}

export const ProjectDetailNavigation = ({ isVisible, handleNavigation }: ProjectDetailNavigationProps) => {
  const navigate = useNavigate();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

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
      <header className="bg-white/95 text-black shadow-sm backdrop-blur-sm">
        <nav className="container mx-auto px-6 h-[72px] flex items-center justify-between">
          {/* Logo on the left */}
          <button onClick={() => navigate('/')} className="flex items-center cursor-pointer">
            <img src="/dl-logo-navbar.svg" alt="logo" className="h-12 w-20" loading="lazy" />
          </button>

          {/* Navigation Items on the right */}
          <div className="flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className="relative px-3 py-2 text-sm font-medium text-black hover:text-gray-600 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </header>
    </motion.div>
  );
};