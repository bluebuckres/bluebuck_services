import React from 'react';
import { Link } from 'react-router-dom';

const CareerFooter: React.FC = () => {
    return (
        <footer className="bg-gray-900 dark:bg-[#050914] text-white py-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-xl font-bold mb-4">Ready to Build Intelligence That Scales?</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            Whether you need a custom algorithm, a secure cloud infrastructure, or data infrastructure, we can help.
                        </p>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="material-icons text-2xl text-white">hub</span>
                            <div className="flex flex-col">
                                <span className="font-bold text-sm leading-none tracking-tight">BLUEBUCK</span>
                                <span className="text-[0.5rem] font-medium tracking-widest text-gray-400">RESEARCH SERVICES</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-1 md:col-span-1">
                        <div className="text-sm space-y-2 text-gray-400">
                            <p className="text-white font-medium mb-2">London (HQ)</p>
                            <p>BlueBuck Research Services</p>
                            <p>Level 18, 40 Bank Street, Canary Wharf</p>
                            <p>London, E14 5NR</p>
                        </div>
                        <div className="text-sm space-y-2 text-gray-400 mt-4">
                            <p>hello@bluebuckresearch.com</p>
                            <p>+44 20 7946 0000 (UK)</p>
                        </div>
                    </div>
                    <div className="col-span-1 md:col-span-1 grid grid-cols-2 gap-4">
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link className="hover:text-white" to="/services/ai-ml">Services</Link></li>
                            <li><Link className="hover:text-white" to="/about">About Us</Link></li>
                            <li><Link className="hover:text-white" to="/case-studies">Case Studies</Link></li>
                            <li><Link className="hover:text-white" to="/blog">Blog</Link></li>
                            <li><Link className="hover:text-white" to="/careers">Careers</Link></li>
                            <li><Link className="hover:text-white" to="/contact">Contact</Link></li>
                        </ul>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a className="hover:text-white" href="#">Cookie Policy</a></li>
                            <li><a className="hover:text-white" href="#">Privacy Policy</a></li>
                            <li><a className="hover:text-white" href="#">Terms of Service</a></li>
                        </ul>
                    </div>
                    <div className="col-span-1 md:col-span-1">
                        <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <label className="text-xs text-gray-400 uppercase font-bold">Name</label>
                            <input className="bg-gray-800 border-none rounded p-2 text-white text-sm focus:ring-1 focus:ring-primary" placeholder="" type="text" />
                            <label className="text-xs text-gray-400 uppercase font-bold">Email</label>
                            <input className="bg-gray-800 border-none rounded p-2 text-white text-sm focus:ring-1 focus:ring-primary" placeholder="" type="email" />
                            <div className="flex items-start gap-2 mt-2">
                                <input className="mt-1 bg-gray-800 border-gray-600 rounded text-primary focus:ring-offset-gray-900" type="checkbox" />
                                <span className="text-xs text-gray-500">By checking this box, I agree to receive marketing communications.</span>
                            </div>
                            <button className="bg-white text-black font-bold py-2 px-4 rounded hover:bg-gray-200 transition text-sm uppercase mt-2" type="submit">
                                Get In Touch
                            </button>
                        </form>
                        <div className="flex space-x-4 mt-6">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center cursor-pointer hover:bg-gray-600 transition">
                                    {/* Placeholder for social icons */}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>© 2024 BlueBuck Research Services.</p>
                    <p>Designed by You.</p>
                </div>
            </div>
        </footer>
    );
};

export default CareerFooter;