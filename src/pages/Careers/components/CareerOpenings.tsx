import React from 'react';
import { CareerJobOpening } from '../types';

const CareerOpenings: React.FC = () => {
    const jobs: CareerJobOpening[] = [
        {
            id: 'ml-senior',
            title: 'Senior Machine Learning Engineer',
            description: 'Shape the future of AI in critical sectors. Lead end-to-end ML projects from research to deployment, impacting patient outcomes and financial integrity.',
            location: 'Remote (North America)',
            type: 'Full-time',
            salary: '$160k - $210k / year + Equity',
            featured: true,
        },
        {
            id: 'data-lead',
            title: 'Lead Data Engineer',
            location: 'Remote (Europe/UK)',
            type: 'Full-time',
            salary: '$140k - $180k / year + Equity',
        },
        {
            id: 'fullstack-senior',
            title: 'Senior Full-Stack Engineer',
            location: 'Remote (Global)',
            type: 'Full-time',
            salary: '$130k - $170k / year + Equity',
        },
        {
            id: 'devops',
            title: 'DevOps / Cloud Engineer',
            location: 'Remote (USA)',
            type: 'Full-time',
            salary: '$145k - $190k / year + Equity',
        },
        {
            id: 'product-design',
            title: 'Product Designer (UI/UX)',
            location: 'Remote (Europe)',
            type: 'Contract',
            salary: '$80 - $120 / hour',
        },
        {
            id: 'ml-junior',
            title: 'Junior ML Engineer',
            location: 'Remote (Global)',
            type: 'Full-time',
            salary: '$90k - $120k / year + Equity',
        },
    ];

    return (
        <section className="py-16 bg-gray-100 dark:bg-slate-900 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/10 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Current Openings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {jobs.map((job) => (
                        job.featured ? (
                            <div key={job.id} className="bg-gradient-to-br from-blue-700 to-blue-900 dark:from-blue-800/60 dark:to-blue-900/80 border border-blue-600 dark:border-blue-700 rounded-xl p-8 md:p-10 lg:p-12 hover:shadow-xl transition cursor-pointer group md:col-span-2 lg:col-span-3">
                                <div className="flex flex-col justify-between h-full">
                                    <div>
                                        <h3 className="text-3xl md:text-4xl font-extrabold text-white group-hover:text-blue-100 mb-4">{job.title}</h3>
                                        <p className="text-blue-200 text-lg md:text-xl mb-4">
                                            {job.description}
                                        </p>
                                        <div className="flex flex-col md:flex-row items-start md:items-center text-blue-100 text-base space-y-2 md:space-y-0 md:space-x-6 mb-4">
                                            <span><span className="material-icons text-base align-middle mr-1">location_on</span>{job.location}</span>
                                            <span><span className="material-icons text-base align-middle mr-1">schedule</span>{job.type}</span>
                                        </div>
                                        <p className="text-blue-200 text-xl md:text-2xl font-semibold">{job.salary}</p>
                                    </div>
                                    <div className="mt-8 self-end">
                                        <button className="inline-flex items-center text-white font-bold py-3 px-6 rounded-lg bg-blue-500 hover:bg-blue-400 transition transform hover:scale-105">
                                            View Role
                                            <span className="material-icons ml-2">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div key={job.id} className="bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:border-primary dark:hover:border-primary transition cursor-pointer group">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary mb-2">{job.title}</h3>
                                        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm space-x-4">
                                            <span>{job.location}</span>
                                            <span>{job.type}</span>
                                        </div>
                                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">{job.salary}</p>
                                    </div>
                                    <span className="text-gray-400 group-hover:text-primary material-icons">arrow_forward</span>
                                </div>
                            </div>
                        )
                    ))}
                </div>
                <div className="flex flex-col items-center space-y-4">
                    <button className="px-6 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium">
                        View More
                    </button>
                    <button className="px-8 py-4 bg-white dark:bg-white text-black dark:text-black font-bold text-lg rounded shadow hover:bg-gray-100 transition tracking-wide uppercase">
                        See Application Process
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CareerOpenings;