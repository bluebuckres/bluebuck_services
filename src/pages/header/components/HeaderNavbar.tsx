import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeaderLogo } from './HeaderLogo';

const NAV_LINKS = [
  { name: 'Services', href: '/services' },
  { name: 'About Us', href: '/about' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Blog', href: '/blog' },
  { name: 'Careers', href: '/careers' },
];

export const HeaderNavbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <header className="bg-primary w-full shadow-md relative z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-24 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link
          className="group flex items-center gap-4 text-white hover:opacity-90 transition-opacity duration-300"
          to="/"
        >
          <HeaderLogo />
          <div className="flex flex-col items-start">
            <span className="font-display font-semibold text-2xl tracking-wide leading-none">BLUEBUCK</span>
            <span className="font-display font-normal text-sm tracking-widest leading-tight mt-1">RESEARCH</span>
            <span className="font-display font-light text-[10px] tracking-[0.2em] leading-tight text-white mt-0.5">SERVICES</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-white font-sans text-base font-medium hover:text-nav-hover transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
          <Link
            className="text-white font-sans text-base font-medium border border-white/20 hover:border-white px-5 py-2 rounded transition-all duration-200 hover:bg-white hover:text-primary"
            to="/contact"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="lg:hidden text-white hover:text-gray-300 focus:outline-none p-2"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-primary border-t border-gray-700 animate-fadeIn">
          <div className="px-6 py-4 flex flex-col gap-4 pb-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-white text-lg font-medium hover:text-nav-hover transition-colors duration-200 block"
              >
                {link.name}
              </Link>
            ))}
            <Link
              className="text-white text-lg font-medium hover:text-nav-hover transition-colors duration-200 block"
              to="/contact"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};