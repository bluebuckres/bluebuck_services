import React from 'react';
import { Link } from 'react-router-dom';

const BlogFooter: React.FC = () => {
    return (
        <footer className="bg-slate-100 dark:bg-black/40 border-t border-border-light dark:border-border-dark pt-16 pb-12 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 justify-between">
                    <div className="lg:w-1/3">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Ready to Build Intelligence That Scales?</h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">
                            Whether you need AI-powered automation, enterprise cloud migration, or a complete platform from scratch—we've architected it before.
                        </p>
                        <div className="flex items-center gap-2 mb-8">
                            <span className="material-symbols-outlined text-4xl text-slate-900 dark:text-white">ac_unit</span>
                            <div className="flex flex-col leading-none">
                                <span className="text-xl font-bold tracking-widest uppercase text-slate-900 dark:text-white">BLUEBUCK</span>
                                <span className="text-xs font-medium tracking-widest uppercase text-slate-500 dark:text-slate-400">RESEARCH SERVICES</span>
                            </div>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 space-y-2">
                            <p>Email: hello@bluebuckresearch.com</p>
                            <p>Phone: +91-33-XXXX-XXXX</p>
                            <p className="mt-2">Address: BlueBuck Research Services<br />Sector V, Salt Lake Kolkata 700091,<br />West Bengal, India</p>
                            <p className="mt-2">Hours: Mon-Fri 9AM-7PM IST<br />(24/7 for critical support)</p>
                        </div>
                    </div>
                    <div className="lg:w-1/3 flex gap-12 text-sm">
                        <div className="space-y-3 flex flex-col">
                            <Link className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" to="/services/ai-ml">Services</Link>
                            <Link className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" to="/about">About Us</Link>
                            <Link className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" to="/case-studies">Case Studies</Link>
                            <Link className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" to="/blog">Blog</Link>
                            <Link className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" to="/careers">Careers</Link>
                            <Link className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" to="/contact">Contact</Link>
                        </div>
                        <div className="space-y-3 flex flex-col">
                            <a className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" href="#">Cookie Policy</a>
                            <a className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" href="#">Privacy Policy</a>
                            <a className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition" href="#">Terms of Services</a>
                        </div>
                    </div>
                    <div className="lg:w-1/3">
                        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1" htmlFor="name">Name:</label>
                                <input className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded p-2 text-sm text-slate-900 dark:text-white focus:ring-primary focus:border-primary outline-none transition" id="name" type="text" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1" htmlFor="email">Email:</label>
                                <input className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded p-2 text-sm text-slate-900 dark:text-white focus:ring-primary focus:border-primary outline-none transition" id="email" type="email" />
                            </div>
                            <div className="flex items-start gap-2">
                                <input className="mt-1 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-primary focus:ring-primary rounded" id="consent" type="checkbox" />
                                <label className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight" htmlFor="consent">By checking the box, I agree to and accept the Privacy Policy and Terms of Service.</label>
                            </div>
                            <button className="w-full bg-white dark:bg-white text-slate-900 font-bold py-2 rounded text-sm hover:bg-gray-100 transition-colors shadow-sm" type="submit">Get Latest updates</button>
                        </form>
                        <div className="flex gap-3 mt-8">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="w-8 h-8 bg-slate-300 dark:bg-slate-700 rounded hover:bg-primary transition cursor-pointer"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default BlogFooter;