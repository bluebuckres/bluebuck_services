import { JobOpening, TeamMember } from '@/types';

export const JOB_OPENINGS: JobOpening[] = [
    {
        id: 'job-1',
        title: 'Senior Machine Learning Engineer',
        department: 'AI/ML',
        location: 'Remote / San Francisco',
        type: 'Full-time',
        experience: '5+ years',
        description: 'Lead the design and implementation of production ML systems for enterprise clients.',
        requirements: [
            'Strong experience with PyTorch or TensorFlow',
            'Production ML deployment experience',
            'Experience with MLOps tools (MLflow, Kubeflow)',
            'Background in NLP or Computer Vision preferred'
        ]
    },
    {
        id: 'job-2',
        title: 'Data Engineer',
        department: 'Data Engineering',
        location: 'Remote / New York',
        type: 'Full-time',
        experience: '3+ years',
        description: 'Build and maintain scalable data pipelines for healthcare and fintech clients.',
        requirements: [
            'Strong Python and SQL skills',
            'Experience with Apache Spark, Airflow',
            'Cloud platform experience (AWS/GCP/Azure)',
            'Knowledge of data modeling best practices'
        ]
    },
    {
        id: 'job-3',
        title: 'Full Stack Developer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        experience: '4+ years',
        description: 'Build beautiful, performant web applications for our diverse client portfolio.',
        requirements: [
            'Expert in React/Next.js',
            'Strong backend skills (Node.js, Python)',
            'Database design experience',
            'Eye for design and UX'
        ]
    },
    {
        id: 'job-4',
        title: 'Cloud Solutions Architect',
        department: 'Cloud',
        location: 'Remote / Seattle',
        type: 'Full-time',
        experience: '6+ years',
        description: 'Design and implement cloud-native architectures for enterprise clients.',
        requirements: [
            'AWS/GCP/Azure certifications',
            'Infrastructure as Code expertise',
            'Security and compliance knowledge',
            'Client-facing experience'
        ]
    },
    {
        id: 'job-5',
        title: 'Technical Project Manager',
        department: 'Operations',
        location: 'Remote',
        type: 'Full-time',
        experience: '5+ years',
        description: 'Lead cross-functional teams delivering complex technical projects on time and budget.',
        requirements: [
            'Technical background in software development',
            'Agile/Scrum certification preferred',
            'Excellent communication skills',
            'Experience with enterprise clients'
        ]
    }
];

export const TEAM_MEMBERS: TeamMember[] = [
    {
        name: 'Sarah Chen',
        role: 'CEO & Co-Founder',
        bio: 'Former Principal at McKinsey. 15+ years building enterprise tech companies.',
        imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
        linkedin: '#'
    },
    {
        name: 'Marcus Johnson',
        role: 'CTO & Co-Founder',
        bio: 'Ex-Google ML Lead. PhD in Machine Learning from Stanford.',
        imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=60',
        linkedin: '#'
    },
    {
        name: 'Priya Patel',
        role: 'VP of Engineering',
        bio: 'Former Engineering Director at Meta. Expert in scalable systems.',
        imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=60',
        linkedin: '#'
    },
    {
        name: 'David Kim',
        role: 'Head of AI Research',
        bio: 'Published 20+ papers in NeurIPS/ICML. Former research scientist at OpenAI.',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60',
        linkedin: '#'
    }
];

export const CAREER_BENEFITS = [
    {
        title: 'Remote-First Culture',
        description: 'Work from anywhere in the world. We believe great talent isn\'t bound by geography.',
        icon: 'Globe'
    },
    {
        title: 'Competitive Compensation',
        description: 'Top-of-market salaries plus equity. We share our success with those who build it.',
        icon: 'DollarSign'
    },
    {
        title: 'Learning Budget',
        description: '$5,000 annual budget for courses, conferences, and professional development.',
        icon: 'GraduationCap'
    },
    {
        title: 'Health & Wellness',
        description: 'Comprehensive health, dental, and vision insurance. Plus mental health support.',
        icon: 'Heart'
    },
    {
        title: 'Unlimited PTO',
        description: 'We trust you to manage your time. Take what you need to stay refreshed.',
        icon: 'Calendar'
    },
    {
        title: 'Latest Tech',
        description: 'MacBook Pro, standing desk, and any tools you need to do your best work.',
        icon: 'Laptop'
    }
];

export const CAREER_VALUES = [
    {
        title: 'Client Obsession',
        description: 'We measure success by the value we create for our clients, not the hours we bill.'
    },
    {
        title: 'Technical Excellence',
        description: 'We never ship code we\'re not proud of. Quality is non-negotiable.'
    },
    {
        title: 'Continuous Learning',
        description: 'Technology evolves fast. We dedicate time to stay ahead of the curve.'
    },
    {
        title: 'Transparent Communication',
        description: 'No surprises. We share context openly and communicate proactively.'
    }
];

export const CAREER_FAQ = [
    {
        question: 'What\'s the interview process like?',
        answer: 'Our process typically includes: 1) Initial phone screen (30 min), 2) Technical interview (60 min), 3) System design discussion (60 min), 4) Culture fit conversation with leadership (45 min). We aim to complete the process within 2 weeks.'
    },
    {
        question: 'Do you sponsor visas?',
        answer: 'Yes, we sponsor H-1B visas for exceptional candidates. We also support green card applications for eligible employees.'
    },
    {
        question: 'What\'s the company culture like?',
        answer: 'We\'re a remote-first team that values autonomy, transparency, and continuous learning. We have weekly all-hands, monthly team socials, and annual off-sites.'
    },
    {
        question: 'What projects will I work on?',
        answer: 'You\'ll work on diverse projects across healthcare, fintech, and enterprise tech. Most engagements are 3-6 months, giving you exposure to different industries and challenges.'
    }
];
