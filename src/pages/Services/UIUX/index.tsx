import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PenTool, Layout, Users, Eye, ArrowRight, CheckCircle, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { UIUX_SERVICES_DATA, UIUX_USE_CASES_DATA, UIUX_TECH_STACK_DATA, UIUX_PRICING_DATA, UIUX_FAQ_DATA } from '@/constants/uiuxServices';

const UIUXServicesPage: React.FC = () => {
    return (
        <div>
            <UIUXHero />
            <UIUXServicesGrid />
            <UIUXProcess />
            <UIUXTechStack />
            <UIUXUseCases />
            <UIUXPricing />
            <UIUXFAQ />
            <UIUXCTA />
        </div>
    );
};

const UIUXHero: React.FC = () => (
    <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />

        <div className="container-custom relative z-10">
            <div className="max-w-3xl">
                <span className="badge mb-4">UI/UX Design</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                    Design That <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Connects.</span>
                </h1>
                <p className="text-xl text-gray-400 mb-8">
                    We craft intuitive, user-centric digital experiences.
                    From User Research to pixel-perfect UI, we ensure your product actually works for your users.
                </p>
                <div className="flex flex-wrap gap-4">
                    <Link to="/contact" className="btn-primary gap-2">
                        Get a Design Audit
                        <ArrowRight size={18} />
                    </Link>
                    <Link to="/case-studies" className="btn-secondary gap-2">
                        <Play size={18} />
                        View Design Portfolio
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

const UIUXServicesGrid: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Design Expertise</h2>
                <p className="text-gray-400">Holistic design services tailored to your users.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {UIUX_SERVICES_DATA.map((service, idx) => (
                    <div key={idx} className="card-hover p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">{service.title}</h3>
                        <ul className="space-y-2">
                            {service.items.map((item, iidx) => (
                                <li key={iidx} className="flex items-start gap-2 text-sm text-gray-400">
                                    <CheckCircle size={14} className="text-purple-400 mt-0.5 flex-shrink-0" />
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

const UIUXProcess: React.FC = () => {
    const steps = [
        { title: "Empathize", description: "User research, interviews, and persona creation." },
        { title: "Define & Ideate", description: "User journey mapping, wireframing, and concept sketches." },
        { title: "Prototype", description: "High-fidelity clickable prototypes in Figma." },
        { title: "Test & Iterate", description: "Usability testing and refinement based on real feedback." }
    ];

    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Design Thinking Process</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, idx) => (
                        <div key={idx} className="card p-6 relative">
                            <span className="text-4xl font-bold text-purple-500/20 mb-4 block">0{idx + 1}</span>
                            <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                            <p className="text-gray-400 text-sm">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const UIUXTechStack: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Design Tools</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {UIUX_TECH_STACK_DATA.map((category, idx) => (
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

const UIUXUseCases: React.FC = () => {
    const [activeCase, setActiveCase] = useState(0);
    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Design Impact</h2></div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="space-y-2">
                        {UIUX_USE_CASES_DATA.map((useCase, idx) => (
                            <button key={idx} onClick={() => setActiveCase(idx)} className={`w-full text-left p-4 rounded-xl transition-all ${activeCase === idx ? 'bg-purple-600 text-white' : 'bg-surface-dark hover:bg-white/5 text-gray-400'}`}>
                                <div className="font-semibold mb-1">{useCase.title}</div>
                                <div className="text-sm opacity-80">{useCase.industry}</div>
                            </button>
                        ))}
                    </div>
                    <div className="lg:col-span-2 card p-8">
                        <div className="badge mb-4">{UIUX_USE_CASES_DATA[activeCase].industry}</div>
                        <h3 className="text-2xl font-bold text-white mb-6">{UIUX_USE_CASES_DATA[activeCase].title}</h3>
                        <div className="space-y-4">
                            <div><strong className="text-purple-400 uppercase text-sm tracking-wider">Challenge:</strong> <p className="text-gray-300">{UIUX_USE_CASES_DATA[activeCase].challenge}</p></div>
                            <div><strong className="text-purple-400 uppercase text-sm tracking-wider">Solution:</strong> <p className="text-gray-300">{UIUX_USE_CASES_DATA[activeCase].solution}</p></div>
                            <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20"><strong className="text-purple-400 uppercase text-sm tracking-wider">Result:</strong> <p className="text-white">{UIUX_USE_CASES_DATA[activeCase].result}</p></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const UIUXPricing: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Design Packages</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {UIUX_PRICING_DATA.map((item, idx) => (
                    <div key={idx} className="card-hover p-6 flex flex-col">
                        <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                        <div className="text-2xl font-bold text-purple-400 mb-2">{item.price}</div>
                        {item.timeline && <div className="text-sm text-gray-500 mb-4">{item.timeline}</div>}
                        <p className="text-gray-400 text-sm mt-auto">{item.deliverable}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const UIUXFAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    return (
        <section className="section">
            <div className="container-custom max-w-3xl">
                <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">FAQ</h2></div>
                <div className="space-y-4">
                    {UIUX_FAQ_DATA.map((faq, idx) => (
                        <div key={idx} className="card overflow-hidden">
                            <button onClick={() => setOpenIndex(openIndex === idx ? null : idx)} className="w-full p-6 flex items-center justify-between text-left">
                                <span className="font-semibold text-white pr-4">{faq.question}</span>
                                {openIndex === idx ? <ChevronUp size={20} className="text-purple-400" /> : <ChevronDown size={20} className="text-gray-500" />}
                            </button>
                            {openIndex === idx && <div className="px-6 pb-6 text-gray-400 animate-fadeIn">{faq.answer}</div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const UIUXCTA: React.FC = () => (
    <section className="section bg-gradient-to-r from-purple-600/20 to-pink-600/20">
        <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Elevate Your Product Experience</h2>
            <Link to="/contact" className="btn-primary gap-2">Start a Design Project <ArrowRight size={18} /></Link>
        </div>
    </section>
);

export default UIUXServicesPage;
