import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { NAV_LINKS, HOME_PATH } from '@/utils/navigation';

interface ContactPageNavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const ContactPageNavbar: React.FC<ContactPageNavbarProps> = ({ isDarkMode, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full px-6 py-6 md:px-12 lg:px-20 flex justify-between items-center z-50 relative">
      <Link to={HOME_PATH} className="flex items-center gap-3">
        <svg className="w-10 h-10 text-gray-900 dark:text-white" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 4L28.5 18H44L31.5 27L36 42L24 33L12 42L16.5 27L4 18H19.5L24 4Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path>
          <path d="M24 14V33" stroke="currentColor" strokeWidth="2"></path>
          <path d="M14 24H34" stroke="currentColor" strokeWidth="2"></path>
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-lg font-bold tracking-widest text-gray-900 dark:text-white">BLUEBUCK</span>
          <span className="text-xs tracking-wider text-gray-600 dark:text-gray-400">RESEARCH SERVICES</span>
        </div>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-300">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            to={link.path}
            className={`hover:text-blue-600 dark:hover:text-white transition ${
              link.path === '/contact' ? 'text-blue-600 dark:text-white font-bold' : ''
            }`}
          >
            {link.label}
          </Link>
        ))}
        
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <div className="md:hidden flex items-center gap-4">
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        >
           {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-900 dark:text-white"
        >
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 p-6 flex flex-col gap-4 shadow-lg md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium ${
                link.path === '/contact'
                  ? 'font-bold text-blue-600 dark:text-white'
                  : 'text-gray-800 dark:text-gray-200'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};