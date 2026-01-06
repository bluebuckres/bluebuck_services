// ========================================
// CASE STUDIES TYPES
// ========================================
export interface CaseStudyResult {
    icon: string;
    text: string;
}

export interface CaseStudyStat {
    value: string;
    label: string;
    subLabel?: string;
}

export interface CaseStudy {
    id: string;
    title: string;
    client: string;
    industry: string;
    timeline: string;
    teamSize: number;
    challenge: string;
    techStack: string[];
    technicalArchitecture: string[];
    features: string[];
    results: CaseStudyResult[];
    highlightStats: CaseStudyStat[];
    testimonial: {
        quote: string;
        author: string;
        role: string;
    };
    category: string;
}

export type CaseStudyCategory = 'All' | 'Healthcare' | 'FinTech' | 'AI/ML' | 'Data Engineering' | 'Cloud' | 'Web Apps';

// ========================================
// GENERIC SERVICE TYPES
// ========================================
export interface ServiceItem {
    title: string;
    items: string[];
}

export interface UseCase {
    id: string;
    industry: string;
    title: string;
    challenge: string;
    solution: string;
    result: string;
}

export interface TechCategory {
    title: string;
    items: string[];
}

export interface PricingItem {
    title: string;
    price: string;
    timeline?: string;
    deliverable: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}

// ========================================
// AI/ML SERVICE TYPES
// ========================================
export interface AIML_ServiceItem {
    title: string;
    items: string[];
}

export interface AIML_UseCase {
    id: string;
    industry: string;
    title: string;
    challenge: string;
    solution: string;
    result: string;
}

export interface AIML_TechCategory {
    title: string;
    items: string[];
}

export interface AIML_PricingItem {
    title: string;
    price: string;
    timeline?: string;
    deliverable: string;
}

export interface AIML_FAQItem {
    question: string;
    answer: string;
}

// ========================================
// BLOG TYPES
// ========================================
export interface BlogPost {
    id?: string;
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    date: string;
    imageUrl: string;
    author?: string;
}

export interface BlogCategory {
    name: string;
    count?: number;
}

export interface SuggestedGroup {
    title: string;
    links: string[];
}

// ========================================
// CAREER TYPES
// ========================================
export interface JobOpening {
    id: string;
    title: string;
    department: string;
    location: string;
    type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
    experience: string;
    description: string;
    requirements: string[];
}

export interface TeamMember {
    name: string;
    role: string;
    bio: string;
    imageUrl: string;
    linkedin?: string;
}

// ========================================
// CONTACT TYPES
// ========================================
export interface ContactFormData {
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    phone?: string;
    projectType: string;
    budget?: string;
    message: string;
    file?: File;
}

// ========================================
// NAVIGATION TYPES
// ========================================
export interface NavLink {
    name: string;
    href: string;
    isExternal?: boolean;
}

export interface ServiceLink {
    name: string;
    href: string;
    description: string;
    icon?: string;
}

// ========================================
// GENERAL TYPES
// ========================================
export interface Testimonial {
    quote: string;
    author: string;
    role: string;
    company?: string;
    imageUrl?: string;
}

export interface Feature {
    title: string;
    description: string;
    icon?: React.ReactNode;
}

export interface Stat {
    value: string;
    label: string;
}

export interface ProcessStep {
    number: number;
    title: string;
    description: string;
    icon?: string;
}
