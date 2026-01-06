import React, { useState } from 'react';
import { CareerFAQItem } from '../types';

const CareerFAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const questions: CareerFAQItem[] = [
        { question: "Do you sponsor work visas?", answer: "Yes, we sponsor work visas for qualified candidates." },
        { question: "Is relocation assistance provided?", answer: "We provide relocation packages for roles requiring onsite presence." },
        { question: "Do you hire fresh graduates?", answer: "We have specific programs for fresh graduates and interns." },
        { question: "What's the typical career path?", answer: "We have a defined career ladder with dual tracks for individual contributors and management." },
        { question: "Can I work remotely full-time?", answer: "Yes, many of our roles are remote-first." },
        { question: "Do you offer equity/stock options?", answer: "Yes, all full-time employees receive equity grants." },
        { question: "What if I don't have healthcare/fintech experience?", answer: "While preferred, we value strong engineering fundamentals and domain expertise can be learned." },
    ];

    return (
        <section className="py-16 bg-white dark:bg-[#0B1120]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center mb-12">
                    <span className="bg-white dark:bg-white text-black font-bold px-6 py-2 rounded shadow uppercase tracking-wider">FAQ</span>
                </div>
                <div className="space-y-4">
                    {questions.map((item, index) => (
                        <div key={index} className="bg-blue-900/10 dark:bg-gray-800/50 border border-blue-900/20 dark:border-gray-700 rounded-lg overflow-hidden">
                            <button 
                                className="w-full px-6 py-4 text-left flex justify-between items-center text-gray-900 dark:text-white font-medium hover:bg-blue-50 dark:hover:bg-gray-800 transition"
                                onClick={() => toggleFAQ(index)}
                            >
                                <span>{item.question}</span>
                                <span className="material-icons transform transition-transform duration-200" style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)' }}>add</span>
                            </button>
                            {openIndex === index && (
                                <div className="px-6 pb-4 text-gray-600 dark:text-gray-300 text-sm animate-fadeIn">
                                    {item.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CareerFAQ;