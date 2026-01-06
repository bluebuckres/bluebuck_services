import React from 'react';
import { FooterLogo } from './FooterLogo';
import { FooterContact } from './FooterContact';
import { FooterLinks } from './FooterLinks';
import { FooterNewsletter } from './FooterNewsletter';
import { FooterSocials } from './FooterSocials';

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-background-dark pt-16 pb-12 overflow-hidden border-t border-gray-800/50">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-80"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent blur-sm"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Ready to Build Intelligence That Scales?
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Whether you need AI-powered automation, enterprise cloud migration, or a
            complete platform from scratch—we've architected it before.
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-16">
          {/* Column 1: Logo & Contact */}
          <div className="lg:col-span-4 flex flex-col">
            <FooterLogo />
            <FooterContact />
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-4">
            <FooterLinks />
          </div>

          {/* Column 3: Newsletter & Socials */}
          <div className="lg:col-span-4 flex flex-col pt-2">
            <FooterNewsletter />
            <FooterSocials />
          </div>
        </div>
      </div>
    </footer>
  );
};