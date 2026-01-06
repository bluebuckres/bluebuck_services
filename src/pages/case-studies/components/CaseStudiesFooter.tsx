import React from 'react';
import { Link } from 'react-router-dom';

const CaseStudiesFooter: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white py-16 px-6 border-t border-gray-800">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-5">
                        <h2 className="text-2xl font-bold mb-4 font-display">Ready to Build Intelligence That Scales?</h2>
                        <p className="text-gray-400 text-sm mb-8">Whether you need AI-powered automation, enterprise cloud migration, or a complete platform from scratch—we've architected it before.</p>
                        <div className="flex items-center space-x-3 mb-8">
                            <div className="text-white">
                                <span className="material-symbols-outlined text-5xl">science</span>
                            </div>
                            <div className="font-bold text-xl leading-tight uppercase tracking-wider">
                                Bluebuck<br />Research<br />Services
                            </div>
                        </div>
                        <div className="space-y-2 text-sm text-gray-400">
                            <p>Email: <a className="text-white hover:text-primary transition-colors" href="mailto:hello@bluebuckresearch.com">hello@bluebuckresearch.com</a></p>
                            <p>Phone: +91-33-XXXX-XXXX</p>
                            <p className="mt-4">Address: Bluebuck Research Services<br />
                                Sector V, Salt Lake Kolkata 700091,<br />
                                West Bengal, India</p>
                            <p className="mt-4">Hours: Mon-Fri 9AM-7PM IST<br />
                                (24/7 for critical support)</p>
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <h3 className="font-bold mb-4 text-gray-200">Company</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link className="text-gray-400 hover:text-white transition-colors" to="/services/ai-ml">Services</Link></li>
                            <li><Link className="text-gray-400 hover:text-white transition-colors" to="/about">About Us</Link></li>
                            <li><Link className="text-gray-400 hover:text-white transition-colors" to="/case-studies">Case Studies</Link></li>
                            <li><Link className="text-gray-400 hover:text-white transition-colors" to="/blog">Blog</Link></li>
                            <li><Link className="text-gray-400 hover:text-white transition-colors" to="/careers">Careers</Link></li>
                            <li><Link className="text-gray-400 hover:text-white transition-colors" to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                    <div className="md:col-span-2">
                        <h3 className="font-bold mb-4 text-gray-200">Legal</h3>
                        <ul className="space-y-3 text-sm">
                            <li><a className="text-gray-400 hover:text-white transition-colors" href="#">Cookie Policy</a></li>
                            <li><a className="text-gray-400 hover:text-white transition-colors" href="#">Privacy Policy</a></li>
                            <li><a className="text-gray-400 hover:text-white transition-colors" href="#">Terms of Services</a></li>
                        </ul>
                    </div>
                    <div className="md:col-span-3">
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1" htmlFor="name">Name:</label>
                                <input className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" id="name" type="text" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1" htmlFor="email">Email:</label>
                                <input className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" id="email" type="email" />
                            </div>
                            <div className="flex items-start">
                                <input className="h-4 w-4 text-primary bg-gray-800 border-gray-700 rounded focus:ring-offset-gray-900 focus:ring-primary mt-1" id="terms" type="checkbox" />
                                <label className="ml-2 text-xs text-gray-500" htmlFor="terms">
                                    By checking the box, I agree to and accept the Privacy Policy and Terms of Service.
                                </label>
                            </div>
                            <button className="w-full bg-white text-gray-900 font-bold py-2 px-4 rounded hover:bg-gray-100 transition-colors" type="submit">
                                Get Latest Updates
                            </button>
                        </form>
                        <div className="flex space-x-4 mt-8">
                            {['share', 'share', 'share', 'share'].map((icon, idx) => (
                                <a key={idx} aria-label="Social Link" className="bg-gray-700 hover:bg-gray-600 w-8 h-8 flex items-center justify-center rounded transition-colors" href="#">
                                    <span className="material-symbols-outlined text-sm">{icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default CaseStudiesFooter;