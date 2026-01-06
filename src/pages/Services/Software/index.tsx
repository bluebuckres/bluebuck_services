import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, Smartphone, Layout, Server, ArrowRight, CheckCircle, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { SOFTWARE_SERVICES_DATA, SOFTWARE_USE_CASES_DATA, SOFTWARE_TECH_STACK_DATA, SOFTWARE_PRICING_DATA, SOFTWARE_FAQ_DATA } from '@/constants/softwareServices';

const SoftwareServicesPage: React.FC = () => {
    return (
        <div>
            <SoftwareHero />
            <SoftwareServicesGrid />
            <SoftwareProcess />
            <SoftwareTechStack />
            <SoftwareUseCases />
            <SoftwarePricing />
            <SoftwareFAQ />
            <SoftwareCTA />
        </div>
    );
};

const SoftwareHero: React.FC = () => (
    <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 to-transparent" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />

        <div className="container-custom relative z-10">
            <div className="max-w-3xl">
                <span className="badge mb-4">Software Development</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                    Web & Mobile Apps
                    <br />
                    <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Built to Perform.</span>
                </h1>
                <p className="text-xl text-gray-400 mb-8">
                    Custom software that drives your business forward. We build scalable Web Applications,
                    Progressive Web Apps (PWA), and Cross-Platform Mobile solutions.
                </p>
                <div className="flex flex-wrap gap-4">
                    <Link to="/contact" className="btn-primary gap-2">
                        Start Your Project
                        <ArrowRight size={18} />
                    </Link>
                    <Link to="/case-studies" className="btn-secondary gap-2">
                        <Play size={18} />
                        Our Portfolio
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

const SoftwareServicesGrid: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What We Build</h2>
                <p className="text-gray-400">From MVP to Enterprise-grade platforms.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SOFTWARE_SERVICES_DATA.map((service, idx) => (
                    <div key={idx} className="card-hover p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">{service.title}</h3>
                        <ul className="space-y-2">
                            {service.items.map((item, iidx) => (
                                <li key={iidx} className="flex items-start gap-2 text-sm text-gray-400">
                                    <CheckCircle size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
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

const SoftwareProcess: React.FC = () => {
    const steps = [
        { title: "Discovery", description: "Requirement gathering, technical feasibility, and roadmap planning." },
        { title: "Design & Architect", description: "UI/UX prototypes and system architecture design." },
        { title: "Agile Development", description: "Iterative sprints with regular demos and feedback loops." },
        { title: "Launch & Scale", description: "Deployment, monitoring, and post-launch maintenance." }
    ];

    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Development Lifecycle</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, idx) => (
                        <div key={idx} className="card p-6 relative">
                            <span className="text-4xl font-bold text-emerald-500/20 mb-4 block">0{idx + 1}</span>
                            <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                            <p className="text-gray-400 text-sm">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const SoftwareTechStack: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Stack</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SOFTWARE_TECH_STACK_DATA.map((category, idx) => (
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

const SoftwareUseCases: React.FC = () => {
    const [activeCase, setActiveCase] = useState(0);
    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Case Studies</h2></div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="space-y-2">
                        {SOFTWARE_USE_CASES_DATA.map((useCase, idx) => (
                            <button key={idx} onClick={() => setActiveCase(idx)} className={`w-full text-left p-4 rounded-xl transition-all ${activeCase === idx ? 'bg-emerald-600 text-white' : 'bg-surface-dark hover:bg-white/5 text-gray-400'}`}>
                                <div className="font-semibold mb-1">{useCase.title}</div>
                                <div className="text-sm opacity-80">{useCase.industry}</div>
                            </button>
                        ))}
                    </div>
                    <div className="lg:col-span-2 card p-8">
                        <div className="badge mb-4">{SOFTWARE_USE_CASES_DATA[activeCase].industry}</div>
                        <h3 className="text-2xl font-bold text-white mb-6">{SOFTWARE_USE_CASES_DATA[activeCase].title}</h3>
                        <div className="space-y-4">
                            <div><strong className="text-emerald-400 uppercase text-sm tracking-wider">Challenge:</strong> <p className="text-gray-300">{SOFTWARE_USE_CASES_DATA[activeCase].challenge}</p></div>
                            <div><strong className="text-emerald-400 uppercase text-sm tracking-wider">Solution:</strong> <p className="text-gray-300">{SOFTWARE_USE_CASES_DATA[activeCase].solution}</p></div>
                            <div className="p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/20"><strong className="text-emerald-400 uppercase text-sm tracking-wider">Result:</strong> <p className="text-white">{SOFTWARE_USE_CASES_DATA[activeCase].result}</p></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const SoftwarePricing: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Investment</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {SOFTWARE_PRICING_DATA.map((item, idx) => (
                    <div key={idx} className="card-hover p-6 flex flex-col">
                        <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                        <div className="text-2xl font-bold text-emerald-400 mb-2">{item.price}</div>
                        {item.timeline && <div className="text-sm text-gray-500 mb-4">{item.timeline}</div>}
                        <p className="text-gray-400 text-sm mt-auto">{item.deliverable}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const SoftwareFAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    return (
        <section className="section">
            <div className="container-custom max-w-3xl">
                <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">FAQ</h2></div>
                <div className="space-y-4">
                    {SOFTWARE_FAQ_DATA.map((faq, idx) => (
                        <div key={idx} className="card overflow-hidden">
                            <button onClick={() => setOpenIndex(openIndex === idx ? null : idx)} className="w-full p-6 flex items-center justify-between text-left">
                                <span className="font-semibold text-white pr-4">{faq.question}</span>
                                {openIndex === idx ? <ChevronUp size={20} className="text-emerald-400" /> : <ChevronDown size={20} className="text-gray-500" />}
                            </button>
                            {openIndex === idx && <div className="px-6 pb-6 text-gray-400 animate-fadeIn">{faq.answer}</div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const SoftwareCTA: React.FC = () => (
    <section className="section bg-gradient-to-r from-emerald-600/20 to-teal-600/20">
        <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Let's Build Something Great</h2>
            <Link to="/contact" className="btn-primary gap-2">Schedule a Free Demo <ArrowRight size={18} /></Link>
        </div>
    </section>
);

export default SoftwareServicesPage;
