import React from 'react';
import { Link } from 'react-router-dom';
import { STATS_DATA } from '../constants';

const CaseStudiesStats: React.FC = () => {
    return (
        <section className="py-20 px-6 bg-background-dark text-text-dark">
            <div className="container mx-auto max-w-6xl">
                <h2 className="text-4xl font-display font-bold text-center mb-16 text-white">Impact By The Numbers</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {STATS_DATA.map((stat, idx) => (
                        <div key={idx} className="bg-gray-800/50 backdrop-blur rounded-xl p-8 text-center border border-gray-700 hover:scale-105 transition-transform duration-300 shadow-lg hover:border-primary/50 group">
                            <div className="text-5xl font-bold mb-2 text-accent-blue group-hover:text-white transition-colors">{stat.value}</div>
                            <div className="text-sm font-body font-medium text-gray-300">{stat.label}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <h3 className="text-3xl font-display font-bold text-white mb-6">Ready to Become Our Next Success Story?</h3>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <Link to="/contact" className="w-full sm:w-auto bg-transparent border border-gray-400 hover:border-primary text-gray-300 hover:text-primary dark:hover:text-primary font-semibold py-3 px-8 rounded-full transition-all duration-300 text-center inline-block">
                            Start A Project
                        </Link>
                        <a className="w-full sm:w-auto text-center text-primary hover:underline text-sm font-medium border border-gray-700 bg-gray-800 hover:bg-gray-700 py-3 px-8 rounded-full transition-colors duration-300" href="#">
                            Download Capabilities Deck PDF
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CaseStudiesStats;