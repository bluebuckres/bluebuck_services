import React from 'react';

const CareerFeatures: React.FC = () => {
    return (
        <section className="py-16 bg-white dark:bg-[#0B1120]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">What Makes BlueBuck Different</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-primary rounded-xl p-8 lg:p-12 shadow-lg transform transition hover:scale-[1.02] md:col-span-2">
                        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">Work That Matters</h3>
                        <p className="text-white/90 text-lg">
                            You'll build the systems that help our clients save lives. Everywhere we deploy specialized teams, we solve unique challenges at scale for healthcare and research institutions.
                        </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl p-8 shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Competitive + Transparent</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                            We pay top of the market (90th percentile). Salaries are open, bonuses are formulaic, not discretionary. Everyone knows the budget and how it works. No negotiations needed.
                        </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl p-8 shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Learning Budget: $5k/month</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                            Use it for conferences, books, courses—anything that helps you grow. We take personal development seriously. If you aren't growing, we are failing you.
                        </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl p-8 lg:p-12 shadow-sm md:col-span-2 lg:col-span-2">
                        <h3 className="text-xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4">Real Ownership</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-lg">
                            From architecture decisions to deployment, you own the code. You aren't a small cog in a giant machine. You determine the tech stack and build the solution the right way.
                        </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl p-8 shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Actual Work-Life Balance</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                            40 hours means 40 hours. We don't glorify burnout. We respect your weekends and evenings. Seriously. We believe rested minds write better code and solve harder problems.
                        </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl p-8 shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Small Team = Big Impact</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                            A tight-knit studio that collaborates daily. No silos. No bureaucracy for the sake of it. You get to know everyone and your input shapes company culture.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CareerFeatures;