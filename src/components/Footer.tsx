import React, { useState } from 'react';
import { Instagram, Linkedin, Github, MessageCircle, Phone, ChevronDown, Mail, FileText } from 'lucide-react';

export const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <footer className="bg-white text-black py-20" id="contact">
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

              {/* Dropdown Menu */}
              {isOpen && (
                <div className="absolute top-full mt-2 w-full min-w-[280px] bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-10">
                  <a
                    href="mailto:darryl.christopher.e@gmail.com"
                    className="flex items-center px-6 py-4 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="h-10 w-10 rounded-full bg-lime-300 flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="w-5 h-5 text-black" />
                    </div>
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
                  </a>

                  <a
                    href="/newResume.pdf"
                    download
                    className="flex items-center px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="h-10 w-10 rounded-full bg-yellow-300 flex items-center justify-center mr-4 flex-shrink-0">
                      <FileText className="w-5 h-5 text-black" />
                    </div>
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
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Social Media Links (Vertical) */}
          <div className="flex flex-col space-y-6 lg:pt-16">
            <a 
              href="https://instagram.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-black hover:-translate-y-1 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            
            <a 
              href="https://line.me/ti/p/~yourlineid" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-black hover:-translate-y-1 transition-all duration-300"
              aria-label="Line"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            
            <a 
              href="https://wa.me/1234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-black hover:-translate-y-1 transition-all duration-300"
              aria-label="WhatsApp"
            >
              <Phone className="w-5 h-5" />
            </a>
            
            <a 
              href="https://github.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-black hover:-translate-y-1 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            
            <a 
              href="https://linkedin.com/in/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-black hover:-translate-y-1 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-24 pt-8">
          <p className="text-lg text-gray-400">&copy; 2025 portfolio by Dylan Lorrenzo</p>
        </div>
      </div>
    </footer>
  );
};