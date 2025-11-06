import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 sm:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-xl sm:text-2xl font-bold text-gray-800">
            <img src="/coding.png" alt="PixelLab" className="w-6 h-6 sm:w-8 sm:h-8 mr-2" />
            PixelLab
          </div>
          
          <button 
            className="md:hidden text-gray-600 hover:text-gray-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
          
          <ul className="hidden md:flex space-x-8">
            <li><a href="#home" className="text-gray-600 hover:text-gray-800 font-medium">Home</a></li>
            <li><a href="#services" className="text-gray-600 hover:text-gray-800 font-medium">Services</a></li>
            <li><a href="#team" className="text-gray-600 hover:text-gray-800 font-medium">Team</a></li>
            <li><a href="#projects" className="text-gray-600 hover:text-gray-800 font-medium">Projects</a></li>
            <li><a href="#testimonials" className="text-gray-600 hover:text-gray-800 font-medium">Testimonials</a></li>
            <li><a href="#contact" className="text-gray-600 hover:text-gray-800 font-medium">Contact</a></li>
          </ul>
        </div>
        
        {isOpen && (
          <ul className="md:hidden mt-4 space-y-2 pb-4">
            <li><a href="#home" className="block text-gray-600 hover:text-gray-800 font-medium py-2" onClick={() => setIsOpen(false)}>Home</a></li>
            <li><a href="#services" className="block text-gray-600 hover:text-gray-800 font-medium py-2" onClick={() => setIsOpen(false)}>Services</a></li>
            <li><a href="#team" className="block text-gray-600 hover:text-gray-800 font-medium py-2" onClick={() => setIsOpen(false)}>Team</a></li>
            <li><a href="#projects" className="block text-gray-600 hover:text-gray-800 font-medium py-2" onClick={() => setIsOpen(false)}>Projects</a></li>
            <li><a href="#testimonials" className="block text-gray-600 hover:text-gray-800 font-medium py-2" onClick={() => setIsOpen(false)}>Testimonials</a></li>
            <li><a href="#contact" className="block text-gray-600 hover:text-gray-800 font-medium py-2" onClick={() => setIsOpen(false)}>Contact</a></li>
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Header;