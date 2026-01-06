import React from "react";
import { Link } from "react-router-dom";

const AIML_ServiceFooter: React.FC = () => {
  return (
    <footer className="bg-background-dark text-white pt-20 pb-10 border-t border-soft-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent-blue to-primary opacity-50"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Ready to Build Intelligence That Scales?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl">
            Whether you need AI-powered automation, enterprise cloud migration,
            or a complete platform from scratch—we've architected it before.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-soft-navy pb-12">
          {/* Brand & Address */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-icons text-4xl text-primary">hub</span>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none tracking-widest uppercase">
                  Bluebuck
                </span>
                <span className="text-xs tracking-wider uppercase text-slate-400">
                  Research Services
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 mb-2">
              Email: hello@bluebuckresearch.com
            </p>
            <p className="text-xs text-slate-400 mb-6">
              Phone: +1 (555) 867-5309
            </p>
            <div className="text-xs text-slate-500">
              <p>Address: Bluebuck Research Services</p>
              <p>Sector 5, Salt Lake Kolkata 700091</p>
              <p>West Bengal, India</p>
              <br />
              <p>Hours: Mon-Fri 9AM-7PM EST</p>
              <p>(24/7 for critical support)</p>
            </div>
          </div>

          {/* Links 1 */}
          <div className="col-span-1">
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/services/ai-ml" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Services</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">About Us</Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Case Studies</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Blog</Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Careers</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Links 2 */}
          <div className="col-span-1">
            <ul className="space-y-2 text-sm text-slate-300">
              {["Cookie Policy", "Privacy Policy", "Terms of Services"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <label className="text-xs text-slate-400">Name:</label>
              <input
                type="text"
                className="bg-soft-navy border-none rounded text-sm p-2 text-text-light focus:ring-1 focus:ring-primary placeholder-slate-500"
                placeholder="John Doe"
              />
              <label className="text-xs text-slate-400 mt-2">Email:</label>
              <input
                type="email"
                className="bg-soft-navy border-none rounded text-sm p-2 text-text-light focus:ring-1 focus:ring-primary placeholder-slate-500"
                placeholder="john@example.com"
              />
              <div className="flex items-start gap-2 mt-2">
                <input
                  type="checkbox"
                  className="mt-1 bg-soft-navy border-slate-600 rounded text-primary focus:ring-0 cursor-pointer"
                />
                <span className="text-[10px] text-slate-500">
                  By checking this box, I agree to receive newsletters and
                  promotional emails from Bluebuck Research Services.
                </span>
              </div>
              <button className="bg-surface-light text-text-dark text-xs font-bold py-2 px-4 rounded mt-4 hover:bg-slate-200 transition shadow-lg hover:shadow-primary/20">
                Get Latest updates
              </button>
            </form>
            <div className="flex gap-2 mt-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 bg-soft-navy rounded-sm hover:bg-primary transition-colors cursor-pointer flex items-center justify-center group">
                  <div className="w-4 h-4 bg-slate-500 group-hover:bg-white rounded-full opacity-50"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 text-center md:text-left text-xs text-slate-600">
          © 2023 Bluebuck Research Services. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default AIML_ServiceFooter;
