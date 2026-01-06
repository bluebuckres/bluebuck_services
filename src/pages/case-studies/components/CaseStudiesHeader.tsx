import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, HOME_PATH } from '@/utils/navigation';

interface CaseStudiesHeaderProps {
    darkMode: boolean;
    toggleDarkMode: () => void;
}

const CaseStudiesHeader: React.FC<CaseStudiesHeaderProps> = ({ darkMode, toggleDarkMode }) => {
    return (
        <header className="sticky top-0 z-50 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to={HOME_PATH} className="flex items-center space-x-3">
                    <div className="text-primary-logo text-accent-blue dark:text-text-dark">
                        <span className="material-symbols-outlined text-4xl">science</span>
                    </div>
                    <div className="font-bold text-lg leading-tight uppercase tracking-wider text-gray-900 dark:text-white">
                        Bluebuck<br />Research<br />Services
                    </div>
                </Link>
                <nav className="hidden md:flex space-x-8 items-center">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            to={link.path}
                            className={`text-sm font-medium transition-colors ${
                                link.path === '/case-studies'
                                    ? 'text-primary hover:text-primary'
                                    : 'text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    
                    <button 
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
                        aria-label="Toggle Dark Mode"
                    >
                        {darkMode ? (
                            <span className="material-symbols-outlined">light_mode</span>
                        ) : (
                            <span className="material-symbols-outlined">dark_mode</span>
                        )}
                    </button>
                </nav>
                <div className="flex md:hidden items-center gap-4">
                     <button 
                        onClick={toggleDarkMode}
                        className="text-gray-600 dark:text-gray-300"
                    >
                         {darkMode ? (
                            <span className="material-symbols-outlined">light_mode</span>
                        ) : (
                            <span className="material-symbols-outlined">dark_mode</span>
                        )}
                    </button>
                    <button className="text-gray-600 dark:text-gray-300">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default CaseStudiesHeader;