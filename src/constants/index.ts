import { NavLink, ServiceLink } from '@/types';

// ========================================
// NAVIGATION
// ========================================
export const NAV_LINKS: NavLink[] = [
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
];

export const SERVICE_LINKS: ServiceLink[] = [
    {
        name: 'AI & Machine Learning',
        href: '/services/ai-ml',
        description: 'Custom AI solutions, ML models, and intelligent automation'
    },
    {
        name: 'Data Engineering',
        href: '/services/data-engineering',
        description: 'Scalable data pipelines, warehousing, and analytics'
    },
    {
        name: 'Cloud Solutions',
        href: '/services/cloud',
        description: 'Cloud migration, architecture, and optimization'
    },
    {
        name: 'Software Development',
        href: '/services/software',
        description: 'Custom web and mobile application development'
    },
];

// ========================================
// COMPANY INFO
// ========================================
export const COMPANY_INFO = {
    name: 'BlueBuck Research Services',
    tagline: 'Building Intelligence That Scales With Your Ambition',
    email: 'contact@bluebuckresearch.com',
    phone: '+1 (555) 123-4567',
    address: '123 Innovation Drive, Tech Valley, CA 94025',
    social: {
        linkedin: 'https://linkedin.com/company/bluebuck',
        twitter: 'https://twitter.com/bluebuck',
        github: 'https://github.com/bluebuck',
    },
};

// ========================================
// FOOTER LINKS
// ========================================
export const FOOTER_LINKS = {
    services: [
        { name: 'AI & Machine Learning', href: '/services/ai-ml' },
        { name: 'Data Engineering', href: '/services/data-engineering' },
        { name: 'Cloud Solutions', href: '/services/cloud' },
        { name: 'Software Development', href: '/services/software' },
    ],
    company: [
        { name: 'About Us', href: '/about' },
        { name: 'Case Studies', href: '/case-studies' },
        { name: 'Blog', href: '/blog' },
        { name: 'Careers', href: '/careers' },
        { name: 'Contact', href: '/contact' },
    ],
    resources: [
        { name: 'Documentation', href: '#' },
        { name: 'API Reference', href: '#' },
        { name: 'Support', href: '#' },
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
    ],
};

// ========================================
// HOME PAGE STATS
// ========================================
export const HOME_STATS = [
    { value: '$12M+', label: 'Total ROI Generated' },
    { value: '43%', label: 'Average ROI (Year 1)' },
    { value: '99.7%', label: 'Average Uptime' },
    { value: '30+', label: 'Projects Delivered' },
];

export const TRUST_BADGES = [
    { icon: 'HeartPulse', label: 'Healthcare Innovation' },
    { icon: 'ShieldCheck', label: 'Fintech Security' },
    { icon: 'Building2', label: 'Enterprise Scale' },
    { icon: 'Cpu', label: 'AI-First Architecture' },
];
