import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp, Play, CheckCircle } from 'lucide-react';
import { AIML_SERVICES_DATA, AIML_USE_CASES_DATA, AIML_TECH_STACK_DATA, AIML_PRICING_DATA, AIML_FAQ_DATA } from '@/constants/aimlServices';

/**
 * AI/ML Services Page
 * Detailed page for AI and Machine Learning services
 */
const AIMLServicesPage: React.FC = () => {
    return (
        <div>
            {/* Hero Section */}
            <AIMLHero />

            {/* Services Grid */}
            <AIMLServicesGrid />

            {/* Process Section */}
            <AIMLProcess />

            {/* Tech Stack */}
            <AIMLTechStack />

            {/* Use Cases */}
            <AIMLUseCases />

            {/* Pricing */}
            <AIMLPricing />

            {/* FAQ */}
            <AIMLFAQ />

            {/* CTA */}
            <AIMLCTA />
        </div>
    );
};

// ========================================
// Hero Section
// ========================================
const AIMLHero: React.FC = () => (
    <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

        <div className="container-custom relative z-10">
            <div className="max-w-3xl">
                <span className="badge mb-4">AI & Machine Learning</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                    AI That <span className="gradient-text">Delivers Value</span>,
                    <br />Not Just Demos
                </h1>
                <p className="text-xl text-gray-400 mb-8">
                    We build machine learning systems that move from prototype to production.
                    Measurable ROI, not just impressive PowerPoints.
                </p>
                <div className="flex flex-wrap gap-4">
                    <Link to="/contact" className="btn-primary gap-2">
                        Discuss Your AI Project
                        <ArrowRight size={18} />
                    </Link>
                    <Link to="/case-studies" className="btn-secondary gap-2">
                        <Play size={18} />
                        See Case Studies
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

// ========================================
// Services Grid
// ========================================
const AIMLServicesGrid: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Our AI/ML Capabilities
                </h2>
                <p className="text-gray-400">
                    From predictive analytics to generative AI—we cover the full spectrum of machine learning.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {AIML_SERVICES_DATA.map((service, idx) => (
                    <div key={idx} className="card-hover p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">{service.title}</h3>
                        <ul className="space-y-2">
                            {service.items.map((item, iidx) => (
                                <li key={iidx} className="flex items-start gap-2 text-sm text-gray-400">
                                    <CheckCircle size={14} className="text-primary mt-0.5 flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// ========================================
// Process Section
// ========================================
const AIMLProcess: React.FC = () => {
    const steps = [
        {
            number: "01",
            title: "Problem Definition",
            duration: "Week 1",
            description: "Deep dive into your business problem. We identify what success looks like and whether ML is the right solution."
        },
        {
            number: "02",
            title: "Data Assessment",
            duration: "Week 2",
            description: "Evaluate your data landscape. We determine what's needed for training, validation, and deployment."
        },
        {
            number: "03",
            title: "POC Development",
            duration: "Weeks 3-6",
            description: "Build a working prototype with your real data. Validate that the approach delivers the expected value."
        },
        {
            number: "04",
            title: "Production Deployment",
            duration: "Weeks 7-12+",
            description: "Scale the solution with proper infrastructure, monitoring, and integration with your systems."
        }
    ];

    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Our AI Development Process
                    </h2>
                    <p className="text-gray-400">
                        A structured approach that minimizes risk and delivers value quickly.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, idx) => (
                        <div key={idx} className="card p-6 relative">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-4xl font-bold text-primary/30">{step.number}</span>
                                <span className="badge">{step.duration}</span>
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                            <p className="text-gray-400 text-sm">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ========================================
// Tech Stack
// ========================================
const AIMLTechStack: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Technology Stack
                </h2>
                <p className="text-gray-400">
                    We use battle-tested tools that scale from prototype to production.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {AIML_TECH_STACK_DATA.map((category, idx) => (
                    <div key={idx} className="card p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">{category.title}</h3>
                        <div className="flex flex-wrap gap-2">
                            {category.items.map((item, iidx) => (
                                <span key={iidx} className="px-3 py-1.5 bg-white/5 rounded-lg text-sm text-gray-300">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// ========================================
// Use Cases
// ========================================
const AIMLUseCases: React.FC = () => {
    const [activeCase, setActiveCase] = useState(0);

    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Real-World Use Cases
                    </h2>
                    <p className="text-gray-400">
                        How we've applied AI to solve complex business problems.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Case Tabs */}
                    <div className="space-y-2">
                        {AIML_USE_CASES_DATA.map((useCase, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveCase(idx)}
                                className={`w-full text-left p-4 rounded-xl transition-all ${activeCase === idx
                                        ? 'bg-primary text-white'
                                        : 'bg-surface-dark hover:bg-white/5 text-gray-400 hover:text-white'
                                    }`}
                            >
                                <div className="font-semibold mb-1">{useCase.title}</div>
                                <div className="text-sm opacity-80">{useCase.industry}</div>
                            </button>
                        ))}
                    </div>

                    {/* Case Details */}
                    <div className="lg:col-span-2 card p-8">
                        <div className="badge mb-4">{AIML_USE_CASES_DATA[activeCase].industry}</div>
                        <h3 className="text-2xl font-bold text-white mb-6">
                            {AIML_USE_CASES_DATA[activeCase].title}
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Challenge</h4>
                                <p className="text-gray-300">{AIML_USE_CASES_DATA[activeCase].challenge}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Solution</h4>
                                <p className="text-gray-300">{AIML_USE_CASES_DATA[activeCase].solution}</p>
                            </div>
                            <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                                <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Result</h4>
                                <p className="text-white font-medium">{AIML_USE_CASES_DATA[activeCase].result}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// ========================================
// Pricing
// ========================================
const AIMLPricing: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Transparent Pricing
                </h2>
                <p className="text-gray-400">
                    No hidden fees. Fixed-price projects with clear deliverables.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {AIML_PRICING_DATA.map((item, idx) => (
                    <div key={idx} className="card-hover p-6 flex flex-col">
                        <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                        <div className="text-3xl font-bold text-primary mb-2">{item.price}</div>
                        {item.timeline && (
                            <div className="text-sm text-gray-500 mb-4">{item.timeline}</div>
                        )}
                        <p className="text-gray-400 text-sm mt-auto">{item.deliverable}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// ========================================
// FAQ
// ========================================
const AIMLFAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="section">
            <div className="container-custom">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {AIML_FAQ_DATA.map((faq, idx) => (
                            <div key={idx} className="card overflow-hidden">
                                <button
                                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                    className="w-full p-6 flex items-center justify-between text-left"
                                >
                                    <span className="font-semibold text-white pr-4">{faq.question}</span>
                                    {openIndex === idx ? (
                                        <ChevronUp size={20} className="text-primary flex-shrink-0" />
                                    ) : (
                                        <ChevronDown size={20} className="text-gray-500 flex-shrink-0" />
                                    )}
                                </button>
                                {openIndex === idx && (
                                    <div className="px-6 pb-6 text-gray-400 animate-fadeIn">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// ========================================
// CTA
// ========================================
const AIMLCTA: React.FC = () => (
    <section className="section bg-gradient-to-r from-primary/20 to-indigo-900/20">
        <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Explore AI for Your Business?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                Let's start with a free discovery call. No sales pressure—just an honest
                conversation about whether AI is right for your use case.
            </p>
            <Link to="/contact" className="btn-primary gap-2">
                Schedule a Free AI Consultation
                <ArrowRight size={18} />
            </Link>
        </div>
    </section>
);

export default AIMLServicesPage;
