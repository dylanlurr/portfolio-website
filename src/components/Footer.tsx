import React, { useState } from 'react';
import { Instagram, Linkedin, Github, MessageCircle, Phone, ChevronDown, Mail, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <footer className="bg-white text-black min-h-[25vh] flex flex-col justify-center py-8" id="contact">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          {/* Left Side - Title and Action Button */}
          <div className="flex-1 max-w-2xl">
            <h2 
              className="text-xl font-light text-black/70 mb-8"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              Contact
            </h2>
            <h2 
              className="text-5xl font-medium tracking-tight mb-8"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              Let's get to work
            </h2>
            
            {/* Combined Single Button with Dropdown */}
            <div className="relative inline-block">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all duration-300 min-w-[200px] group"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                <span className="text-base font-medium">Get Started</span>
                <ChevronDown 
                  className={`w-5 h-5 ml-3 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown Menu with Smooth Animation */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ 
                      duration: 0.2,
                      ease: [0.4, 0, 0.2, 1]
                    }}
                    className="absolute top-full mt-2 w-full min-w-[280px] bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-10"
                  >
                    <motion.a
                      href="mailto:darryl.christopher.e@gmail.com"
                      className="flex items-center px-6 py-4 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-100"
                      onClick={() => setIsOpen(false)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1, duration: 0.2 }}
                      whileHover={{ x: 4 }}
                    >
                      <motion.div 
                        className="h-10 w-10 rounded-full bg-gradient-to-b from-[#5AC8FA] to-[#007AFF] flex items-center justify-center mr-4 flex-shrink-0"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <Mail className="w-5 h-5 text-white" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 
                          className="text-base font-medium text-black"
                          style={{ fontFamily: "'Raleway', sans-serif" }}
                        >
                          Send Email
                        </h3>
                        <p 
                          className="text-xs text-gray-600"
                          style={{ fontFamily: "'Raleway', sans-serif" }}
                        >
                          Get in touch via email
                        </p>
                      </div>
                    </motion.a>

                    <motion.a
                      href="/newResume.pdf"
                      download
                      className="flex items-center px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => setIsOpen(false)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15, duration: 0.2 }}
                      whileHover={{ x: 4 }}
                    >
                      <motion.div 
                        className="h-10 w-10 rounded-full bg-gradient-to-b from-[#374151] to-[#1F2937] flex items-center justify-center mr-4 flex-shrink-0"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <FileText className="w-5 h-5 text-white" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 
                          className="text-base font-medium text-black"
                          style={{ fontFamily: "'Raleway', sans-serif" }}
                        >
                          Download CV
                        </h3>
                        <p 
                          className="text-xs text-gray-600"
                          style={{ fontFamily: "'Raleway', sans-serif" }}
                        >
                          View my resume
                        </p>
                      </div>
                    </motion.a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side - Social Media Links (Vertical) */}
          <div className="flex flex-col space-y-6 lg:pt-16 lg:pr-12 h-[240px]">
            <a 
              href="https://www.instagram.com/dylanlorrenzoo/?utm_source=ig_web_button_share_sheet" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group text-gray-600 hover:text-black transition-all duration-200 flex items-center justify-end"
              aria-label="Instagram"
            >
              <span
                className="mr-3 text-sm font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                dylanlorrrenzoo
              </span>
              <Instagram className="w-6 h-6 transition-colors duration-200 ease-out text-gray-600 group-hover:text-[#FF0080]" />
            </a>
            
            <a 
              href="https://line.me/ti/p/~milkitachickennugget" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group text-gray-600 hover:text-black transition-all duration-200 flex items-center justify-end"
              aria-label="Line"
            >
              <span
                className="mr-3 text-sm font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                milkitachickennugget
              </span>
              <MessageCircle className="w-6 h-6 transition-colors duration-200 ease-out text-gray-600 group-hover:text-[#06C755]" />
            </a>
            
            <a 
              href="https://wa.me/6281292892727" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group text-gray-600 hover:text-black transition-all duration-200 flex items-center justify-end"
              aria-label="WhatsApp"
            >
              <span
                className="mr-3 text-sm font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                +62 812-9289-2727
              </span>
              <Phone className="w-6 h-6 transition-colors duration-200 ease-out text-gray-600 group-hover:text-[#25D366]" />
            </a>
            
            <a 
              href="https://github.com/dylanlurr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group text-gray-600 hover:text-black transition-all duration-200 flex items-center justify-end"
              aria-label="GitHub"
            >
              <span
                className="mr-3 text-sm font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                dylanlurr
              </span>
              <Github className="w-6 h-6 transition-colors duration-200 ease-out text-gray-600 group-hover:text-[#6E5494]" />
            </a>
            
            <a 
              href="https://www.linkedin.com/in/dylan-lorrenzo88" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group text-gray-600 hover:text-black transition-all duration-200 flex items-center justify-end"
              aria-label="LinkedIn"
            >
              <span
                className="mr-3 text-sm font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                dylan-lorrenzo88
              </span>
              <Linkedin className="w-6 h-6 transition-colors duration-200 ease-out text-gray-600 group-hover:text-[#0077B5]" />
            </a>
          </div>
        </div>

        <div className="mt-32 text-center lg:text-left">
          <p className="text-lg text-gray-400">&copy; 2025 portfolio by Dylan Lorrenzo</p>
        </div>
      </div>
    </footer>
  );
};