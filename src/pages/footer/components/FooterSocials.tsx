import React from 'react';
import { FooterSocialItem } from '../types';

export const FooterSocials: React.FC = () => {
  const socials: FooterSocialItem[] = [
    { iconClass: "fab fa-linkedin-in", href: "#" },
    { iconClass: "fab fa-twitter", href: "#" },
    { iconClass: "fab fa-facebook-f", href: "#" },
    { iconClass: "fab fa-instagram", href: "#" },
    { iconClass: "fab fa-youtube", href: "#" },
  ];

  return (
    <div className="flex gap-4 mt-8">
      {socials.map((item, index) => (
        <a
          key={index}
          className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center hover:bg-primary transition-colors group"
          href={item.href}
          aria-label={`Social link ${index}`}
        >
          <i className={`${item.iconClass} text-gray-400 group-hover:text-white`}></i>
        </a>
      ))}
    </div>
  );
};