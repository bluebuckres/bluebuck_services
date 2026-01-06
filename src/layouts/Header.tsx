import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Cpu } from 'lucide-react';
import { NAV_LINKS, SERVICE_LINKS } from '@/constants';

export const Header: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const location = useLocation();

    const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

    const isActive = (path: string) => location.pathname === path;

    return (
        <header className="bg-primary w-full shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
                {/* Brand Logo & Name */}
                <Link
                    to="/"
                    className="group flex items-center gap-3 text-white hover:opacity-90 transition-opacity duration-300"
                >
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
                        <Cpu size={24} className="text-white" />
                    </div>
                    <div className="flex flex-col items-start">
                        <span className="font-display font-bold text-xl tracking-wide leading-none">BLUEBUCK</span>
                        <span className="font-display font-normal text-[10px] tracking-[0.2em] leading-tight mt-0.5 opacity-80">RESEARCH SERVICES</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
                    {/* Services Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsServicesOpen(true)}
                        onMouseLeave={() => setIsServicesOpen(false)}
                    >
                        <button className={`flex items-center gap-1 text-white font-medium hover:text-nav-hover transition-colors duration-200 ${isActive('/services') ? 'text-nav-hover' : ''}`}>
                            Services
                            <ChevronDown size={16} className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isServicesOpen && (
                            <div className="absolute top-full left-0 mt-2 w-72 bg-surface-dark border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
                                <div className="p-2">
                                    {SERVICE_LINKS.map((service) => (
                                        <Link
                                            key={service.name}
                                            to={service.href}
                                            className="block px-4 py-3 rounded-lg hover:bg-white/5 transition-colors"
                                        >
                                            <div className="font-medium text-white">{service.name}</div>
                                            <div className="text-sm text-gray-400 mt-0.5">{service.description}</div>
                                        </Link>
                                    ))}
                                </div>
                                <div className="border-t border-white/10 p-2">
                                    <Link
                                        to="/services"
                                        className="block px-4 py-2 text-primary hover:text-primary-light transition-colors text-sm font-medium"
                                    >
                                        View All Services →
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Other Nav Links */}
                    {NAV_LINKS.filter(link => link.name !== 'Services').map((link) => (
                        <Link
                            key={link.name}
                            to={link.href}
                            className={`text-white font-medium hover:text-nav-hover transition-colors duration-200 ${isActive(link.href) ? 'text-nav-hover' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Contact Button */}
                    <Link
                        to="/contact"
                        className="text-white font-medium border border-white/20 hover:border-white px-5 py-2.5 rounded-lg transition-all duration-200 hover:bg-white hover:text-primary"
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
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-primary border-t border-white/10 animate-fadeIn">
                    <div className="px-6 py-4 flex flex-col gap-1 pb-6">
                        {/* Services Accordion */}
                        <div>
                            <button
                                onClick={() => setIsServicesOpen(!isServicesOpen)}
                                className="w-full flex items-center justify-between text-white text-lg font-medium py-3 hover:text-nav-hover transition-colors"
                            >
                                Services
                                <ChevronDown size={20} className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isServicesOpen && (
                                <div className="pl-4 pb-2 space-y-1">
                                    {SERVICE_LINKS.map((service) => (
                                        <Link
                                            key={service.name}
                                            to={service.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block py-2 text-white/80 hover:text-nav-hover transition-colors"
                                        >
                                            {service.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Other Links */}
                        {NAV_LINKS.filter(link => link.name !== 'Services').map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-white text-lg font-medium py-3 hover:text-nav-hover transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <Link
                            to="/contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="mt-4 text-center bg-white text-primary font-medium py-3 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};
