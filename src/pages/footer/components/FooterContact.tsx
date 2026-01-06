import React from 'react';

export const FooterContact: React.FC = () => {
  return (
    <div className="space-y-6 text-sm md:text-base text-gray-300">
      <div>
        <span className="block text-white font-semibold mb-1 text-sm uppercase tracking-wide opacity-80">
          Email
        </span>
        <a
          className="hover:text-primary transition-colors"
          href="mailto:connect@bluebuckservices.com"
        >
          connect@bluebuckservices.com
        </a>
      </div>
      <div>
        <span className="block text-white font-semibold mb-1 text-sm uppercase tracking-wide opacity-80">
          Phone
        </span>
        <a
          className="hover:text-primary transition-colors"
          href="tel:+917908158639"
        >
          +91-7908158639
        </a>
      </div>
      <div>
        <span className="block text-white font-semibold mb-1 text-sm uppercase tracking-wide opacity-80">
          Address
        </span>
        <address className="not-italic leading-relaxed">
          BlueBuck Research Services,
          <br />
          3rd Floor, 4G, KrishtiKunja, Kaikhali Main Rd,
          <br />
          Airport, Kolkata 700052, West Bengal, India
        </address>
      </div>
      <div>
        <span className="block text-white font-semibold mb-1 text-sm uppercase tracking-wide opacity-80">
          Hours
        </span>
        <p className="leading-relaxed">
          Mon-Fri 9AM-7PM IST
          <br />
          <span className="text-primary text-sm font-medium">
            (24/7 for critical support)
          </span>
        </p>
      </div>
    </div>
  );
};