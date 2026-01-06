import React from 'react';
import { CareerBenefit } from '../types';

const CareerBenefits: React.FC = () => {
    const benefits: CareerBenefit[] = [
        {
            title: 'Compensation',
            items: [
                'Competitive, reliable salary',
                'Annual performance-based raises',
                'Profit sharing (after 2 years)',
                'Hybrid-remote',
                '100% paid insurance (US)'
            ],
            highlight: true
        },
        {
            title: 'Health & Wellness',
            items: [
                'Comprehensive health insurance (employee + family)',
                'Mental health support (therapy stipends included)',
                'Annual wellness checkup',
                'Gym membership reimbursement ($100/month)'
            ]
        },
        {
            title: 'Learning & Growth',
            items: [
                '$5k / year learning budget',
                'Conferences, workshops, courses, books covered',
                'Paid sabbatical after 5 years',
                'Weekly internal lightning sessions'
            ]
        },
        {
            title: 'Work-Life Balance',
            items: [
                'Flexible working hours / Asynchronous work',
                '25 days paid leave (plus public holidays)',
                'Parental leave (16 weeks primary, 6 weeks secondary)',
                'No expectation to reply after hours'
            ]
        },
        {
            title: 'Equipment & Setup',
            items: [
                'MacBook Pro or equivalent (your choice)',
                'WFH stipend ($1.5k joining bonus)',
                'Ergonomic chair provided',
                'Co-working space budget (if desired)'
            ]
        },
        {
            title: 'Team Culture',
            items: [
                'Bi-annual team retreats',
                'Summer company trip',
                'Monthly virtual events & games',
                'Open communication & flat structure'
            ]
        },
    ];

    return (
        <section className="py-20 bg-white dark:bg-[#0B1120]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-16 uppercase tracking-wider">Benefits & Perks</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((benefit, index) => (
                        <div 
                            key={index} 
                            className={`${benefit.highlight ? 'bg-blue-500 dark:bg-blue-600 text-white' : 'bg-gray-50 dark:bg-card-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'} p-8 rounded-lg`}
                        >
                            <h3 className={`text-lg font-bold mb-4 uppercase ${benefit.highlight ? '' : 'text-primary'}`}>{benefit.title}</h3>
                            <ul className={`space-y-2 text-sm ${benefit.highlight ? 'text-blue-50' : ''}`}>
                                {benefit.items.map((item, i) => (
                                    <li key={i}>• {item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CareerBenefits;