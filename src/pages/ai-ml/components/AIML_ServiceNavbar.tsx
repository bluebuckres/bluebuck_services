import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { NAV_LINKS, HOME_PATH } from "@/utils/navigation";

const AIML_ServiceNavbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle Theme Toggle
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${isScrolled
          ? "bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md shadow-lg border-subtle-grey-light dark:border-soft-navy"
          : "bg-transparent border-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to={HOME_PATH} className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <span className="material-icons text-4xl text-text-light dark:text-text-dark">
              hub
            </span>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none tracking-widest uppercase text-text-light dark:text-text-dark">
                Bluebuck
              </span>
              <span className="text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
                Research Services
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="text-sm font-medium text-text-light dark:text-text-dark hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-soft-navy text-text-light dark:text-text-dark transition-colors"
              title="Toggle Theme"
            >
              <span className="material-icons text-xl">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>

            <Link
              to="/contact"
              className="px-4 py-2 text-sm font-medium bg-primary text-white rounded hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-soft-navy text-text-light dark:text-text-dark transition-colors"
            >
              <span className="material-icons text-xl">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-text-light focus:outline-none"
            >
              <span className="material-icons">{isOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background-light dark:bg-background-dark border-t border-subtle-grey-light dark:border-soft-navy absolute w-full">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-medium text-text-light dark:text-text-dark hover:bg-slate-200 dark:hover:bg-soft-navy hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 mt-4 text-center rounded-md text-base font-medium bg-primary text-white hover:bg-blue-600 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default AIML_ServiceNavbar;
