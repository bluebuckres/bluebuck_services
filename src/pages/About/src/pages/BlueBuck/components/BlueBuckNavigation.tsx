import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const BlueBuckNavigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full glass-card dark:bg-background-dark/80 bg-background-light/80 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer">
            <span className="material-icons text-primary mr-2 text-3xl">hub</span>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-wider leading-none">BLUEBUCK</span>
              <span className="text-[0.6rem] uppercase tracking-widest text-muted-dark leading-none">Research Services</span>
            </div>
          </Link>
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/services/ai-ml" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Services</Link>
            <Link to="/about" className="text-sm font-medium text-primary cursor-pointer">About Us</Link>
            <Link to="/case-studies" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Case Studies</Link>
            <Link to="/blog" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Blog</Link>
            <Link to="/careers" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Careers</Link>
            <Link to="/contact" className="text-sm font-medium bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition-colors cursor-pointer">Contact</Link>
          </div>
          <div className="md:hidden flex items-center">
            <button
              className="text-gray-300 hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="material-icons">{isMobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-card absolute w-full border-b border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/services/ai-ml" className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-800 transition-colors">Services</Link>
            <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-primary bg-gray-900/50">About Us</Link>
            <Link to="/case-studies" className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-800 transition-colors">Case Studies</Link>
            <Link to="/blog" className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-800 transition-colors">Blog</Link>
            <Link to="/careers" className="block px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-gray-800 transition-colors">Careers</Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-primary hover:text-white hover:bg-gray-800 transition-colors">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
};
