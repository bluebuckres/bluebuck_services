import React from 'react';
import { Category } from '../types';

interface CaseStudiesHeroProps {
    selectedCategory: Category;
    setSelectedCategory: (category: Category) => void;
}

const categories: Category[] = ['All', 'Healthcare', 'FinTech', 'AI/ML', 'Data Engineering', 'Cloud', 'Web Apps'];

const CaseStudiesHero: React.FC<CaseStudiesHeroProps> = ({ selectedCategory, setSelectedCategory }) => {
    return (
        <section className="relative py-20 px-6 bg-white dark:bg-background-dark transition-colors duration-300">
            <div className="container mx-auto text-center max-w-4xl">
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 text-gray-900 dark:text-white">
                    Intelligence in Action: Pioneering Insights
                </h1>
                <p className="text-xl md:text-2xl font-body text-gray-600 dark:text-gray-300 mb-2">
                    Transformative projects. Tangible results. Strategic ROI.
                </p>
                <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                    Explore our in-depth case studies and discover how we've partnered with industry leaders to navigate complex challenges and unlock unparalleled innovation.
                </p>
            </div>
            <div className="container mx-auto mt-12 overflow-x-auto no-scrollbar">
                <div className="flex justify-center min-w-max px-4">
                    <div className="bg-gray-100 dark:bg-gray-800/80 p-1.5 rounded-full inline-flex space-x-1 border border-gray-200 dark:border-gray-700">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                    selectedCategory === category
                                        ? 'bg-primary text-white shadow-md'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CaseStudiesHero;