import React from 'react';
import { Link } from 'react-router-dom';

export const ContactPageFooter: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#03060b] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Ready to Build Intelligence That Scales?</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm max-w-2xl">Whether you need AI-powered automation, enterprise cloud migration, or a complete platform from scratch—we've architected it before.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8 text-gray-900 dark:text-white" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L28.5 18H44L31.5 27L36 42L24 33L12 42L16.5 27L4 18H19.5L24 4Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-widest text-gray-900 dark:text-white">BLUEBUCK</span>
                <span className="text-[10px] tracking-wider text-gray-600 dark:text-gray-400">RESEARCH SERVICES</span>
              </div>
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
              <p>Email: hello@bluebuckresearch.com</p>
              <p>Phone: +91-33-XXXX-XXXX</p>
              <p className="mt-2">Address: BlueBuck Research Services<br />Sector V, Salt Lake Kolkata 700091,<br />West Bengal, India</p>
              <p className="mt-2">Hours: Mon-Fri 9AM-7PM IST<br />(24/7 for critical support)</p>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="text-sm space-y-2 flex flex-col">
            <Link to="/services/ai-ml" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">Services</Link>
            <Link to="/about" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">About Us</Link>
            <Link to="/case-studies" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">Case Studies</Link>
            <Link to="/blog" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">Blog</Link>
            <Link to="/careers" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">Careers</Link>
            <Link to="/contact" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">Contact</Link>
          </div>

          {/* Links Column 2 */}
          <div className="text-sm space-y-2 flex flex-col">
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">Cookie Policy</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">Privacy Policy</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition">Terms of Services</a>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs text-gray-600 dark:text-gray-400">Name:</label>
              <input type="text" className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded text-sm px-3 py-1.5 dark:text-white focus:ring-1 focus:ring-blue-500 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-gray-600 dark:text-gray-400">Email:</label>
              <input type="email" className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded text-sm px-3 py-1.5 dark:text-white focus:ring-1 focus:ring-blue-500 outline-none" />
            </div>
            <div className="flex items-start gap-2">
              <input type="checkbox" className="mt-0.5 w-3 h-3 rounded border-gray-500 bg-transparent text-blue-600" />
              <p className="text-[10px] text-gray-500 leading-tight">By checking the box, I agree to and accept the Privacy Policy and Terms of Service.</p>
            </div>
            <button className="w-full bg-blue-600 dark:bg-white text-white dark:text-black text-xs font-bold py-2 rounded shadow hover:opacity-90 transition">
              Get Latest updates
            </button>
            <div className="flex gap-2 mt-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded flex items-center justify-center hover:bg-blue-600 dark:hover:bg-white transition cursor-pointer"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};