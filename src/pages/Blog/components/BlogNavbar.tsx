import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, HOME_PATH } from '@/utils/navigation';

const BlogNavbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border-light dark:border-border-dark bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link to={HOME_PATH} className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                        <span className="material-symbols-outlined text-4xl text-primary">ac_unit</span>
                        <div className="flex flex-col leading-none">
                            <span className="text-xl font-bold tracking-widest uppercase text-slate-900 dark:text-white">BLUEBUCK</span>
                            <span className="text-xs font-medium tracking-widest uppercase text-slate-500 dark:text-slate-400">RESEARCH SERVICES</span>
                        </div>
                    </Link>
                    <div className="hidden md:flex space-x-8 items-center">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.label}
                                to={link.path}
                                className={`text-sm font-medium transition ${
                                    link.path === '/blog'
                                        ? 'text-primary hover:text-primary-hover'
                                        : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <div className="md:hidden flex items-center">
                        <button 
                            className="text-slate-600 dark:text-slate-300 hover:text-primary focus:outline-none"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.label}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-50 dark:hover:bg-slate-800 ${
                                    link.path === '/blog'
                                        ? 'text-primary'
                                        : 'text-slate-600 dark:text-slate-300 hover:text-primary'
                                }`}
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

export default BlogNavbar;