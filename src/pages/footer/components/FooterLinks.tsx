import React from 'react';
import { FooterLinkItem } from '../types';

interface LinkGroupProps {
  title: string;
  links: FooterLinkItem[];
}

const LinkGroup: React.FC<LinkGroupProps> = ({ title, links }) => (
  <div className="flex flex-col space-y-3">
    <h4 className="text-white font-semibold mb-2 text-sm uppercase tracking-wide opacity-80">
      {title}
    </h4>
    {links.map((link) => (
      <a
        key={link.label}
        href={link.href}
        className="text-base text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-200"
      >
        {link.label}
      </a>
    ))}
  </div>
);

export const FooterLinks: React.FC = () => {
  const companyLinks: FooterLinkItem[] = [
    { label: "Services", href: "#" },
    { label: "About Us", href: "#" },
    { label: "Case Studies", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ];

  const legalLinks: FooterLinkItem[] = [
    { label: "Cookie Policy", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Services", href: "#" },
  ];

  return (
    <div className="grid grid-cols-2 gap-8 pt-2">
      <LinkGroup title="Company" links={companyLinks} />
      <LinkGroup title="Legal" links={legalLinks} />
    </div>
  );
};