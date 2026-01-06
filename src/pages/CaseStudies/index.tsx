import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, ChevronRight } from 'lucide-react';
import { CASE_STUDIES_DATA, CASE_STUDY_STATS, CASE_STUDY_CATEGORIES } from '@/constants/caseStudies';
import { CaseStudy } from '@/types';

/**
 * Case Studies Page
 */
const CaseStudiesPage: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

    const filteredStudies = selectedCategory === 'All'
        ? CASE_STUDIES_DATA
        : CASE_STUDIES_DATA.filter(study =>
            study.category === selectedCategory || study.industry === selectedCategory
        );

    return (
        <div>
            {/* Hero Section */}
            <CaseStudiesHero
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
            />

            {/* Case Studies List */}
            <CaseStudiesList
                studies={filteredStudies}
                onSelectStudy={setSelectedStudy}
            />

            {/* Stats Section */}
            <CaseStudiesStats />

            {/* CTA Section */}
            <CaseStudiesCTA />

            {/* Modal */}
            {selectedStudy && (
                <CaseStudyModal
                    study={selectedStudy}
                    onClose={() => setSelectedStudy(null)}
                />
            )}
        </div>
    );
};

// ========================================
// Hero Section
// ========================================
interface HeroProps {
    selectedCategory: string;
    setSelectedCategory: (category: string) => void;
}

const CaseStudiesHero: React.FC<HeroProps> = ({ selectedCategory, setSelectedCategory }) => (
    <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />

        <div className="container-custom relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="badge mb-4">Case Studies</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                    Results That
                    <span className="gradient-text"> Speak Volumes</span>
                </h1>
                <p className="text-xl text-gray-400">
                    Explore how we've helped companies transform their operations
                    with AI, data engineering, and cloud solutions.
                </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2">
                {CASE_STUDY_CATEGORIES.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedCategory === category
                                ? 'bg-primary text-white'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    </section>
);

// ========================================
// Case Studies List
// ========================================
interface ListProps {
    studies: CaseStudy[];
    onSelectStudy: (study: CaseStudy) => void;
}

const CaseStudiesList: React.FC<ListProps> = ({ studies, onSelectStudy }) => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {studies.map((study) => (
                    <div
                        key={study.id}
                        className="card-hover p-6 cursor-pointer group"
                        onClick={() => onSelectStudy(study)}
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                            <span className="badge">{study.industry}</span>
                            <ChevronRight size={18} className="text-gray-600 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors line-clamp-2">
                            {study.title}
                        </h3>

                        {/* Client */}
                        <p className="text-sm text-gray-500 mb-4">{study.client}</p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {study.techStack.slice(0, 3).map((tech, idx) => (
                                <span key={idx} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Results Preview */}
                        <div className="pt-4 border-t border-white/10">
                            <div className="flex items-center gap-2 text-sm text-primary">
                                <span className="material-symbols-outlined text-base">{study.results[0].icon}</span>
                                {study.results[0].text}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {studies.length === 0 && (
                <div className="text-center py-16">
                    <p className="text-gray-400">No case studies found for this category.</p>
                </div>
            )}
        </div>
    </section>
);

// ========================================
// Stats Section
// ========================================
const CaseStudiesStats: React.FC = () => (
    <section className="section">
        <div className="container-custom">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white">Our Track Record</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {CASE_STUDY_STATS.slice(0, 8).map((stat, idx) => (
                    <div key={idx} className="card p-6 text-center">
                        <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                        <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// ========================================
// CTA Section
// ========================================
const CaseStudiesCTA: React.FC = () => (
    <section className="section bg-gradient-to-r from-primary/20 to-indigo-900/20">
        <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Want Results Like These?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                Let's discuss how we can apply our expertise to your unique challenges.
            </p>
            <Link to="/contact" className="btn-primary gap-2">
                Start Your Project
                <ArrowRight size={18} />
            </Link>
        </div>
    </section>
);

// ========================================
// Case Study Modal
// ========================================
interface ModalProps {
    study: CaseStudy;
    onClose: () => void;
}

const CaseStudyModal: React.FC<ModalProps> = ({ study, onClose }) => (
    <div
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
        onClick={onClose}
    >
        <div
            className="bg-surface-dark border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
        >
            {/* Header */}
            <div className="p-6 border-b border-white/10">
                <div className="flex items-start justify-between">
                    <div>
                        <span className="badge mb-2">{study.industry}</span>
                        <h2 className="text-2xl font-bold text-white">{study.title}</h2>
                        <p className="text-gray-400 mt-1">{study.client}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white p-2"
                    >
                        ✕
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-white/5 rounded-xl">
                    <div className="text-center">
                        <div className="text-sm text-gray-400">Timeline</div>
                        <div className="text-lg font-semibold text-white">{study.timeline}</div>
                    </div>
                    <div className="text-center">
                        <div className="text-sm text-gray-400">Team Size</div>
                        <div className="text-lg font-semibold text-white">{study.teamSize} people</div>
                    </div>
                    <div className="text-center">
                        <div className="text-sm text-gray-400">Industry</div>
                        <div className="text-lg font-semibold text-white">{study.industry}</div>
                    </div>
                </div>

                {/* Challenge */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-2">The Challenge</h3>
                    <p className="text-gray-400">{study.challenge}</p>
                </div>

                {/* Technical Architecture */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Technical Architecture</h3>
                    <ul className="space-y-2">
                        {study.technicalArchitecture.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-400">
                                <span className="text-primary mt-1">•</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Results */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Results</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {study.results.map((result, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg">
                                <span className="material-symbols-outlined text-primary">{result.icon}</span>
                                <span className="text-white text-sm">{result.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Testimonial */}
                <div className="p-6 bg-gradient-to-r from-primary/10 to-indigo-900/10 rounded-xl border border-primary/20">
                    <p className="text-white italic mb-4">"{study.testimonial.quote}"</p>
                    <div>
                        <div className="font-semibold text-white">{study.testimonial.author}</div>
                        <div className="text-sm text-gray-400">{study.testimonial.role}</div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/10">
                <Link to="/contact" className="btn-primary w-full justify-center gap-2">
                    Discuss a Similar Project
                    <ArrowRight size={18} />
                </Link>
            </div>
        </div>
    </div>
);

export default CaseStudiesPage;
