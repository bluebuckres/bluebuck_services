import { ServiceItem, UseCase, TechCategory, PricingItem, FAQItem } from '@/types';

export const SOFTWARE_SERVICES_DATA: ServiceItem[] = [
    {
        title: "Custom Web Application",
        items: [
            "SaaS platform development",
            "Enterprise dashboards",
            "Real-time collaboration tools",
            "Progressive Web Apps (PWA)",
            "Single Page Applications (SPA)",
        ],
    },
    {
        title: "Mobile App Development",
        items: [
            "React Native (iOS & Android)",
            "Cross-platform solutions",
            "App Store submission management",
            "Offline-first architecture",
            "Push notification systems",
        ],
    },
    {
        title: "Progressive Web Apps (PWA)",
        items: [
            "Offline functionality",
            "Installable web apps",
            "Native-like performance",
            "Service worker implementation",
            "App-shell architecture",
        ],
    },
    {
        title: "Backend & API Development",
        items: [
            "RESTful & GraphQL APIs",
            "Microservices architecture",
            "Database design (SQL/NoSQL)",
            "High-concurrency systems",
            "Third-party integrations",
        ],
    },
    {
        title: "Enterprise Software",
        items: [
            "ERP & CRM customization",
            "Workflow automation tools",
            "Legacy software modernization",
            "Internal tooling & admin panels",
            "Data visualization dashboards",
        ],
    },
    {
        title: "Technical Consulting",
        items: [
            "System architecture design",
            "Code audit & optimization",
            "Tech stack selection",
            "Scalability planning",
            "Security assessment",
        ],
    },
];

export const SOFTWARE_USE_CASES_DATA: UseCase[] = [
    {
        id: "logistics_pwa",
        industry: "Logistics",
        title: "Offline-First Field App",
        challenge: "Delivery drivers operational in areas with poor internet needed to track packages.",
        solution: "Built a robust PWA with background sync and local database caching.",
        result: "100% data integrity, drivers can work offline for 8+ hours.",
    },
    {
        id: "saas_platform",
        industry: "HR Tech",
        title: "Enterprise HR SaaS",
        challenge: "Needed a scalable platform to handle payroll for 50k+ employees.",
        solution: "Microservices-based architecture using Node.js and React.",
        result: "Scaled to 100k users, reduced payroll processing time by 60%.",
    },
    {
        id: "ecommerce_mobile",
        industry: "Retail",
        title: "Omnichannel Mobile App",
        challenge: "Retailer wanted a unified shopping experience across web and mobile.",
        solution: "React Native app sharing 90% code with the web platform.",
        result: "Launched iOS/Android apps in 3 months, 4.8 star app store rating.",
    },
    {
        id: "booking_system",
        industry: "Travel",
        title: "Real-Time Booking Engine",
        challenge: "Double bookings occurring due to race conditions in legacy code.",
        solution: "Redesigned backend with transactional integrity and WebSocket updates.",
        result: "Zero double bookings, real-time availability for users.",
    },
];

export const SOFTWARE_TECH_STACK_DATA: TechCategory[] = [
    {
        title: "Frontend Development",
        items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux/Zustand"],
    },
    {
        title: "Backend Development",
        items: ["Node.js", "Python (Django/FastAPI)", "Go", "NestJS", "Express"],
    },
    {
        title: "Mobile & PWA",
        items: ["React Native", "Expo", "Workbox", "IndexedDB", "Capacitor"],
    },
    {
        title: "Databases",
        items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Supabase"],
    },
    {
        title: "Testing & QA",
        items: ["Jest", "Cypress", "Playwright", "React Testing Library", "Appium"],
    },
];

export const SOFTWARE_PRICING_DATA: PricingItem[] = [
    {
        title: "MVP Development",
        price: "$15k - $30k",
        timeline: "4-8 weeks",
        deliverable: "Market-ready functional product",
    },
    {
        title: "Custom Web Application",
        price: "$30k - $80k",
        timeline: "3-5 months",
        deliverable: "Full-featured scalable platform",
    },
    {
        title: "Mobile App (Cross-Platform)",
        price: "$25k - $60k",
        timeline: "3-4 months",
        deliverable: "iOS and Android apps",
    },
    {
        title: "Dedicated Team",
        price: "$20k - $50k/month",
        deliverable: "Agile squad (Devs, PM, QA)",
    },
];

export const SOFTWARE_FAQ_DATA: FAQItem[] = [
    {
        question: "Why choose PWA over a native app?",
        answer: "PWAs offer a great balance: they are installable, work offline, and are cheaper to develop and maintain than separate native apps. For many businesses (news, e-commerce, tools), a PWA provides the necessary experience without the friction of app stores.",
    },
    {
        question: "Do you use templates?",
        answer: "No, we build custom software tailored to your specific business logic. While we use established UI libraries (like Tailwind) to speed up development, the architecture and functionality are bespoke to ensure scalability.",
    },
    {
        question: "Who owns the code?",
        answer: "You do. Once the project is paid for, you own 100% of the Intellectual Property. We conduct a full handover, including code repositories, documentation, and credentials.",
    },
    {
        question: "How do you handle post-launch support?",
        answer: "We offer ongoing maintenance packages. This includes security updates, library upgrades, bug fixes, and minor feature additions. We can also train your internal team to take over.",
    },
    {
        question: "What is your development methodology?",
        answer: "We follow Agile Scrum. We work in 2-week sprints with regular demos. This keeps you in the loop and allows us to adapt to feedback quickly, ensuring we build exactly what you need.",
    },
];
