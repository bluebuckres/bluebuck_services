import React from 'react';
import { CaseStudy } from '../types';

interface CaseStudiesCardProps {
    data: CaseStudy;
}

const CaseStudiesCard: React.FC<CaseStudiesCardProps> = ({ data }) => {
    return (
        <div className="bg-background-light dark:bg-card-dark text-text-light dark:text-text-dark rounded-xl p-8 md:p-12 mb-16 shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 hover:shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between items-start mb-8">
                <div className="md:w-2/3 pr-4">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-gray-900 dark:text-white leading-tight">
                        {data.title}
                    </h2>
                    <div className="text-base space-y-2 text-gray-600 dark:text-gray-300">
                        <p><span className="font-semibold text-gray-900 dark:text-white">Client:</span> {data.client}</p>
                        <p>
                            <span className="font-semibold text-gray-900 dark:text-white">Industry:</span>{' '}
                            <span className="bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent-blue px-2 py-0.5 rounded text-sm font-medium">
                                {data.industry}
                            </span>
                        </p>
                        <p className="text-sm mt-2 text-gray-500 dark:text-gray-400">
                            Timeline: {data.timeline} | Team Size: {data.teamSize} engineers
                        </p>
                    </div>
                </div>
                {/* Abstract visual representation */}
                <div className="mt-6 md:mt-0 md:w-1/3 min-w-[200px]">
                    <div aria-hidden="true" className="bg-gray-200 dark:bg-gray-700 h-36 w-full rounded-lg animate-pulse flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-gray-400 dark:text-gray-600">image</span>
                    </div>
                </div>
            </div>

            <div className="mb-8">
                <h3 className="inline-block px-4 py-1 bg-primary text-white text-xs font-bold rounded uppercase tracking-wide">
                    The Challenge
                </h3>
                <p className="mt-4 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                    {data.challenge}
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h3 className="text-sm font-bold text-primary dark:text-accent-blue uppercase mb-3">Our Solution: Technical Deep Dive</h3>
                    <div className="mb-4">
                        <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Technical Architecture:</h4>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 list-disc list-inside space-y-1">
                            {data.technicalArchitecture.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Core Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                            {data.techStack.map((tech) => (
                                <span key={tech} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-sm rounded text-gray-700 dark:text-gray-200 font-medium">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h3 className="text-sm font-bold text-primary dark:text-accent-blue uppercase mb-3">Key Features & Innovations</h3>
                    <ul className="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-2">
                        {data.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start">
                                <span className="material-symbols-outlined text-green-500 dark:text-green-400 text-base mr-2 flex-shrink-0">check_circle</span>
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="mb-8">
                <h3 className="text-lg font-display font-bold uppercase tracking-wide text-gray-900 dark:text-white mb-4">
                    The Results: Quantifiable Impact & Technical Milestones
                </h3>
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-6 border border-gray-200 dark:border-gray-700">
                    <h4 className="text-base font-bold text-primary dark:text-accent-blue mb-3">Quantifiable Impact:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 text-sm text-gray-600 dark:text-gray-300">
                        {data.results.map((result, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary dark:text-accent-blue text-lg">{result.icon}</span>
                                {result.text}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-gray-900 dark:bg-gray-900 p-4 rounded-lg text-white text-sm grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    {data.highlightStats.map((stat, idx) => (
                        <div key={idx} className={idx > 0 ? "sm:border-l sm:border-gray-700" : ""}>
                            <div className="font-bold text-green-400 text-lg">{stat.value}</div>
                            <div className="text-xs text-gray-400">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-primary/90 dark:bg-accent-blue/80 rounded-lg p-6 text-white mt-auto shadow-lg backdrop-blur-sm">
                <p className="text-base italic mb-4 opacity-90 leading-relaxed">"{data.testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                    <div className="flex text-yellow-300 text-sm">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <span key={star} className="material-symbols-outlined text-base">star</span>
                        ))}
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <div className="text-sm font-bold">{data.testimonial.author}</div>
                            <div className="text-xs opacity-75">{data.testimonial.role}</div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-300 flex items-center justify-center text-gray-500 font-bold">
                             {data.testimonial.author.charAt(0)}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 text-center">
                <button className="bg-white text-primary border border-primary hover:bg-primary hover:text-white dark:bg-transparent dark:text-white dark:border-white dark:hover:bg-white dark:hover:text-primary font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                    Read Full Case Study
                </button>
            </div>
        </div>
    );
};

export default CaseStudiesCard;