import React from 'react';

const CareerHero: React.FC = () => {
    return (
        <div className="relative bg-background-light dark:bg-background-dark overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl filter opacity-50 dark:opacity-20 animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-indigo-500/20 rounded-full blur-3xl filter opacity-50 dark:opacity-20"></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
                    Build Systems That Matter.<br className="hidden md:block"/> With People Who Care.
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-300">
                    We're not disrupting anything. We're building critical data infrastructure for healthcare and fintech—industries where our work directly impacts human lives. If that sounds more meaningful than optimizing ad clicks, keep reading.
                </p>
            </div>
        </div>
    );
};

export default CareerHero;