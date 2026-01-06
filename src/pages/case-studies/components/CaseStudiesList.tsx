import React from 'react';
import { CaseStudy } from '../types';
import CaseStudiesCard from './CaseStudiesCard';

interface CaseStudiesListProps {
    studies: CaseStudy[];
}

const CaseStudiesList: React.FC<CaseStudiesListProps> = ({ studies }) => {
    return (
        <section className="py-12 px-6 bg-white dark:bg-background-dark min-h-screen transition-colors duration-300">
            <div className="mx-auto max-w-5xl">
                {studies.length > 0 ? (
                    studies.map((study) => (
                        <CaseStudiesCard key={study.id} data={study} />
                    ))
                ) : (
                    <div className="text-center py-20">
                        <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-600 mb-4">search_off</span>
                        <h3 className="text-2xl font-bold text-gray-600 dark:text-gray-400">No case studies found for this category.</h3>
                        <p className="text-gray-500 dark:text-gray-500">Try selecting "All" to see our full portfolio.</p>
                    </div>
                )}
                
                <div className="mt-16 text-center">
                    <button className="bg-white text-gray-900 hover:bg-gray-100 border border-gray-300 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 font-bold py-3 px-8 rounded-full shadow-lg transition-colors duration-300">
                        Start A Project
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CaseStudiesList;