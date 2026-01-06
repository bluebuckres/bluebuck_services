export interface CareerJobOpening {
    id: string;
    title: string;
    description?: string;
    location: string;
    type: string;
    salary: string;
    featured?: boolean;
}

export interface CareerBenefit {
    title: string;
    items: string[];
    highlight?: boolean;
}

export interface CareerFAQItem {
    question: string;
    answer?: string; // Not in original HTML but useful for expansion
}

export interface CareerNavLink {
    label: string;
    href: string;
    active?: boolean;
}