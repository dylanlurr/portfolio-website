import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-white text-black py-20" id="contact">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left Section */}
          <div>
            <p className="text-sm font-mono mb-2">Contact</p>
            <h2 className="text-5xl font-medium tracking-tighter mb-8">Let's get to work</h2>
            <div className="flex space-x-4">
              <a href="mailto:darryl.christopher.e@gmail.com" className="flex items-center justify-center px-6 py-3 border border-black rounded-full text-black hover:bg-gray-100 transition-colors duration-300 text-lg">
                <span className="mr-3 h-10 w-10 rounded-full bg-lime-300 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </span>
                Get in touch
              </a>
              <a href="/newResume.pdf" download className="flex items-center justify-center px-8 py-3 bg-yellow-300 rounded-full text-black hover:bg-yellow-400 transition-colors duration-300 text-lg">
                CV
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 ml-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className="grid grid-cols-2 gap-8 pt-8 md:pt-4 md:pl-16">
            <div>
              <ul className="space-y-4 text-lg">
                <li><a href="#home" className="hover:underline">Home</a></li>
                <li><a href="#about" className="hover:underline">About</a></li>
                <li><a href="#projects" className="hover:underline">Projects</a></li>
                <li><a href="#ventures" className="hover:underline">Ventures</a></li>
              </ul>
            </div>
            <div>
              <ul className="space-y-4 text-lg">
                <li><a href="https://www.instagram.com/darryl_christopher_e/" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center"><span className="font-mono text-xs mr-2">[1]</span>Instagram</a></li>
                <li><a href="https://www.linkedin.com/in/darryl-christopher-effendi/" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center"><span className="font-mono text-xs mr-2">[2]</span>Linkedin</a></li>
                <li><a href="https://github.com/darryl-effendi" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center"><span className="font-mono text-xs mr-2">[3]</span>Github</a></li>
                <li><a href="https://www.youtube.com/@darryleffendi" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center"><span className="font-mono text-xs mr-2">[4]</span>Youtube</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-24 border-t border-gray-200 pt-8 text-center">
          <p className="text-sm text-gray-500">&copy; 2024 portfolio by Darryl Christopher Effendi</p>
        </div>
      </div>
    </footer>
  );
};