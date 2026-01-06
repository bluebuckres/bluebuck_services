import { ServiceItem, UseCase, TechCategory, PricingItem, FAQItem } from '@/types';

export const UIUX_SERVICES_DATA: ServiceItem[] = [
    {
        title: "UX Research & Strategy",
        items: [
            "User persona development",
            "Journey mapping",
            "Competitor analysis",
            "Information architecture",
            "Heuristic evaluation",
        ],
    },
    {
        title: "UI Design",
        items: [
            "High-fidelity mockups",
            "Interactive prototypes",
            "Mobile-first design",
            "Design system creation",
            "Accessibility (WCAG) compliance",
        ],
    },
    {
        title: "Product Design",
        items: [
            "MVP definition",
            "Feature prioritization",
            "Design sprints",
            "Cross-functional collaboration",
            "Product roadmap visualization",
        ],
    },
    {
        title: "Design Systems",
        items: [
            "Component libraries",
            "Style guides (Typography, Color)",
            "Documentation & usage rules",
            "Token-based design",
            "Consistency audit",
        ],
    },
    {
        title: "Usability Testing",
        items: [
            "User interviews",
            "A/B testing",
            "Heatmap analysis",
            "Accessibility audits",
            "Prototype validation",
        ],
    },
    {
        title: "Brand Identity",
        items: [
            "Logo design",
            "Brand guidelines",
            "Visual language development",
            "Marketing assets",
            "Social media kits",
        ],
    },
];

export const UIUX_USE_CASES_DATA: UseCase[] = [
    {
        id: "saas_redesign",
        industry: "SaaS",
        title: "Enterprise Dashboard Overhaul",
        challenge: "Complex analytics tool had high churn due to poor usability.",
        solution: "Simplified navigation and introduced a modular widget system.",
        result: "User session time increased by 40%, churn reduced by 15%.",
    },
    {
        id: "mobile_checkout",
        industry: "E-Commerce",
        title: "Checkout Flow Optimization",
        challenge: "High cart abandonment rate on mobile devices.",
        solution: "Redesigned checkout to be single-page with guest checkout options.",
        result: "Mobile conversion rate increased by 22%.",
    },
    {
        id: "finance_app",
        industry: "FinTech",
        title: "Investment App Gamification",
        challenge: "Users were disengaged and not completing onboarding.",
        solution: "Added gamified milestones and simplified the KYC process.",
        result: "Onboarding completion rate jumped from 45% to 85%.",
    },
    {
        id: "healthcare_portal",
        industry: "Healthcare",
        title: "Patient Portal Accessibility",
        challenge: "Elderly patients struggled to use the appointment booking system.",
        solution: "High-contrast redesign with larger typography and voice commands.",
        result: "Support calls reduced by 50%, accessibility score reached 98/100.",
    },
];

export const UIUX_TECH_STACK_DATA: TechCategory[] = [
    {
        title: "Design Tools",
        items: ["Figma", "Adobe XD", "Sketch", "Framer", "Illustrator"],
    },
    {
        title: "Prototyping",
        items: ["Protopie", "Principle", "Figma Smart Animate", "InVision"],
    },
    {
        title: "Research & Testing",
        items: ["Maze", "Hotjar", "UserTesting.com", "Optimal Workshop", "Google Analytics"],
    },
    {
        title: "Collaboration",
        items: ["Miro", "Notion", "Slack", "Zeplin", "Storybook"],
    },
    {
        title: "Systems",
        items: ["Atomic Design", "Material Design", "Human Interface Guidelines", "Tailwind UI"],
    },
];

export const UIUX_PRICING_DATA: PricingItem[] = [
    {
        title: "UX Audit",
        price: "$3k - $8k",
        timeline: "1-2 weeks",
        deliverable: "Expert review & improvement report",
    },
    {
        title: "App/Web Design",
        price: "$10k - $25k",
        timeline: "4-8 weeks",
        deliverable: "High-fidelity screens & prototype",
    },
    {
        title: "Design System",
        price: "$15k - $30k",
        timeline: "6-10 weeks",
        deliverable: "Reusable component library",
    },
    {
        title: "Product Design Retainer",
        price: "$8k - $15k/month",
        deliverable: "Ongoing design support & iteration",
    },
];

export const UIUX_FAQ_DATA: FAQItem[] = [
    {
        question: "Do you just do 'pretty' designs?",
        answer: "No. Our approach is deeply rooted in User Experience (UX). We design for function and results first. Visual appeal (UI) supports the usability, but functionality and solving user problems are our primary goals.",
    },
    {
        question: "What is the deliverable?",
        answer: "Typically, we deliver a Figma file containing all screens, assets, and a clickable prototype. For development handoff, we provide a detailed design system or style guide to ensure pixel-perfect implementation.",
    },
    {
        question: "Do you copy existing themes?",
        answer: "We create custom designs tailored to your brand identity. While we follow established UX patterns (because they work), the visual language will be unique to your product.",
    },
    {
        question: "How do you handle feedback?",
        answer: "We work collaboratively using Figma or similar tools where you can leave comments directly on the designs. We have scheduled review sessions to walk through design decisions and iterate based on your feedback.",
    },
    {
        question: "Can you help with branding?",
        answer: "Yes. If you don't have a brand guide, we can start with a 'Brand Discovery' phase to define your logo, color palette, typography, and voice before moving into interface design.",
    },
];
