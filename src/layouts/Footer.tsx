import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Mail, Phone, MapPin, Linkedin, Twitter, Github, Send } from 'lucide-react';
import { FOOTER_LINKS, COMPANY_INFO } from '@/constants';

export const Footer: React.FC = () => {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            setEmail('');
            setTimeout(() => setIsSubscribed(false), 3000);
        }
    };

    return (
        <footer className="relative w-full bg-background-dark pt-16 pb-8 overflow-hidden border-t border-gray-800/50">
            {/* Decorative Gradient Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />

            <div className="container-custom relative z-10">
                {/* CTA Section */}
                <div className="mb-16 max-w-3xl">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                        Ready to Build Intelligence That Scales?
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        Whether you need AI-powered automation, enterprise cloud migration, or a
                        complete platform from scratch—we've architected it before.
                    </p>
                    <Link
                        to="/contact"
                        className="btn-primary inline-flex"
                    >
                        Start a Conversation
                    </Link>
                </div>

                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-12">
                    {/* Column 1: Logo & Contact */}
                    <div className="lg:col-span-4">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                                <Cpu size={24} className="text-primary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-display font-bold text-lg text-white">BLUEBUCK</span>
                                <span className="text-[10px] tracking-[0.2em] text-gray-400">RESEARCH SERVICES</span>
                            </div>
                        </Link>

                        {/* Contact Info */}
                        <div className="space-y-3 text-sm">
                            <a
                                href={`mailto:${COMPANY_INFO.email}`}
                                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                            >
                                <Mail size={16} className="text-primary" />
                                {COMPANY_INFO.email}
                            </a>
                            <a
                                href={`tel:${COMPANY_INFO.phone}`}
                                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                            >
                                <Phone size={16} className="text-primary" />
                                {COMPANY_INFO.phone}
                            </a>
                            <div className="flex items-start gap-3 text-gray-400">
                                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                                {COMPANY_INFO.address}
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Services */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-semibold mb-4">Services</h3>
                        <ul className="space-y-2">
                            {FOOTER_LINKS.services.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-gray-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            {FOOTER_LINKS.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-gray-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div className="lg:col-span-4">
                        <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
                        <p className="text-gray-400 text-sm mb-4">
                            Join 5,000+ tech leaders getting our weekly insights on AI, engineering, and innovation.
                        </p>

                        <form onSubmit={handleSubscribe} className="flex gap-2">
                            <div className="relative flex-grow">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="input pr-4 text-sm"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn-primary px-4"
                                aria-label="Subscribe"
                            >
                                <Send size={18} />
                            </button>
                        </form>

                        {isSubscribed && (
                            <p className="text-green-400 text-sm mt-2 animate-fadeIn">
                                ✓ Thanks for subscribing!
                            </p>
                        )}

                        {/* Social Links */}
                        <div className="flex gap-4 mt-6">
                            <a
                                href={COMPANY_INFO.social.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href={COMPANY_INFO.social.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all"
                                aria-label="Twitter"
                            >
                                <Twitter size={18} />
                            </a>
                            <a
                                href={COMPANY_INFO.social.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all"
                                aria-label="GitHub"
                            >
                                <Github size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} BlueBuck Research Services. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link to="#" className="hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
