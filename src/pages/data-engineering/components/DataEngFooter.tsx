import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export const DataEngFooter: React.FC = () => {
  return (
    <footer className="bg-[#0b1120] text-gray-400 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Ready to Build Intelligence That Scales?</h2>
            <p className="mb-8 max-w-md">Whether you need AI powered automation, enterprise cloud migration or a complete platform from scratch—let us architect your system.</p>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"></path>
                </svg>
              </div>
              <div className="text-lg font-bold text-white uppercase leading-tight">
                Bluebuck <br />
                <span className="text-primary font-light">Research</span> Services
              </div>
            </div>

            <div className="text-sm space-y-3">
              <p className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Mail className="w-4 h-4" /> hello@bluebuckresearch.com
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4" /> +1 (234) 555-1234
              </p>
              <p className="flex items-start gap-2 mt-4">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Bluebuck Research Services<br />Sector 5, Salt Lake, Kolkata 700091,<br />West Bengal, India</span>
              </p>
              <p className="flex items-start gap-2 mt-4">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Mon-Fri, 9AM-7PM IST<br />(24/7 for critical support)</span>
              </p>
            </div>
          </div>

          {/* Links & Newsletter */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <ul className="space-y-3">
                <li><Link to="/services/ai-ml" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3 mb-8">
                {['Cookie Policy', 'Privacy Policy', 'Terms of Services'].map((item) => (
                  <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>

              <div className="mt-8">
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <input
                    className="w-full bg-gray-800 border-none rounded px-4 py-2 text-sm focus:ring-1 focus:ring-primary text-white placeholder-gray-500"
                    placeholder="Name"
                    type="text"
                  />
                  <input
                    className="w-full bg-gray-800 border-none rounded px-4 py-2 text-sm focus:ring-1 focus:ring-primary text-white placeholder-gray-500"
                    placeholder="Email"
                    type="email"
                  />
                  <label className="flex items-start gap-2 text-xs cursor-pointer">
                    <input className="mt-0.5 rounded bg-gray-700 border-none text-primary focus:ring-0" type="checkbox" />
                    <span>By checking this box, I agree to receive the Privacy Policy and Terms of Service.</span>
                  </label>
                  <button className="bg-white text-black text-sm font-bold px-4 py-2 rounded hover:bg-gray-200 transition-colors w-full mt-2">
                    Get Latest Updates
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-end gap-4">
          {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
            <div key={idx} className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer text-gray-400">
              <Icon className="w-4 h-4" />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};