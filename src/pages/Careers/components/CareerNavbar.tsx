import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS, HOME_PATH } from '@/utils/navigation';

const CareerNavbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to={HOME_PATH} className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                        <span className="material-icons text-3xl text-primary">hub</span>
                        <div className="flex flex-col">
                            <span className="font-bold text-lg leading-none tracking-tight text-gray-900 dark:text-white">BLUEBUCK</span>
                            <span className="text-[0.6rem] font-medium tracking-widest text-gray-500 dark:text-gray-400">RESEARCH SERVICES</span>
                        </div>
                    </Link>
                    
                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {NAV_LINKS.map((link) => (
                            <Link 
                                key={link.label}
                                to={link.path}
                                className={`${location.pathname === link.path ? 'text-primary font-bold' : 'text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary'} px-3 py-2 text-sm font-medium transition-colors`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button 
                            className="text-gray-500 dark:text-gray-400 hover:text-primary focus:outline-none" 
                            type="button"
                            onClick={toggleMenu}
                        >
                            <span className="material-icons">{isMenuOpen ? 'close' : 'menu'}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden bg-white dark:bg-[#0B1120] border-t border-gray-200 dark:border-gray-800">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {NAV_LINKS.map((link) => (
                            <Link 
                                key={link.label}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`${location.pathname === link.path ? 'text-primary font-bold bg-blue-50 dark:bg-blue-900/20' : 'text-gray-600 dark:text-gray-300'} block px-3 py-2 rounded-md text-base font-medium hover:text-primary dark:hover:text-primary`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default CareerNavbar;