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

export type Category = 'All' | 'Healthcare' | 'FinTech' | 'AI/ML' | 'Data Engineering' | 'Cloud' | 'Web Apps';