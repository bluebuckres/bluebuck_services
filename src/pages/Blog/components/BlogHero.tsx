import React from 'react';
import { BLOG_CATEGORIES } from '../constants';

const BlogHero: React.FC = () => {
    return (
        <div className="text-center mb-16 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
            <h1 className="relative text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white tracking-tight">
                Insights from the Engineering Floor
            </h1>
            <p className="relative max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                Deep dives into AI, data engineering, cloud architecture, and the hard problems we solve for healthcare and fintech. Written by engineers who actually build these systems.
            </p>
            <div className="relative flex flex-wrap justify-center gap-3">
                {BLOG_CATEGORIES.map((category, index) => (
                    <button
                        key={index}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                            index === 0
                                ? "bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
                                : "bg-white dark:bg-card-dark border border-border-light dark:border-border-dark text-slate-600 dark:text-slate-300 hover:border-primary dark:hover:border-primary hover:text-primary dark:hover:text-primary"
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default BlogHero;