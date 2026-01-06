import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Server, Shield, Globe, Cpu, ArrowRight, CheckCircle, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { CLOUD_SERVICES_DATA, CLOUD_USE_CASES_DATA, CLOUD_TECH_STACK_DATA, CLOUD_PRICING_DATA, CLOUD_FAQ_DATA } from '@/constants/cloudServices';

const CloudServicesPage: React.FC = () => {
    return (
        <div>
            <CloudHero />
            <CloudServicesGrid />
            <CloudProcess />
            <CloudTechStack />
            <CloudUseCases />
            <CloudPricing />
            <CloudFAQ />
            <CloudCTA />
        </div>
    );
};

const CloudHero: React.FC = () => (
    <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-500/10 to-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />

        <div className="container-custom relative z-10">
            <div className="max-w-3xl">
                <span className="badge mb-4">Cloud Solutions</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                    Scalable. Secure.
                    <br />
                    <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">Cloud-Native.</span>
                </h1>
                <p className="text-xl text-gray-400 mb-8">
                    Modernize your infrastructure with best-practice cloud architecture.
                    From migration to serverless innovation, we help you scale without limits.
                </p>
                <div className="flex flex-wrap gap-4">
                    <Link to="/contact" className="btn-primary gap-2">
                        Get a Cloud Audit
                        <ArrowRight size={18} />
                    </Link>
                    <Link to="/case-studies" className="btn-secondary gap-2">
                        <Play size={18} />
                        View Case Studies
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

const CloudServicesGrid: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Comprehensive Cloud Services
                </h2>
                <p className="text-gray-400">
                    End-to-end capabilities to design, build, and manage your cloud ecosystem.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CLOUD_SERVICES_DATA.map((service, idx) => (
                    <div key={idx} className="card-hover p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">{service.title}</h3>
                        <ul className="space-y-2">
                            {service.items.map((item, iidx) => (
                                <li key={iidx} className="flex items-start gap-2 text-sm text-gray-400">
                                    <CheckCircle size={14} className="text-sky-400 mt-0.5 flex-shrink-0" />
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

const CloudProcess: React.FC = () => {
    const steps = [
        { title: "Assessment", description: "Audit current infrastructure, security, and costs." },
        { title: "Strategy & Design", description: "Architect cloud-native solutions aligned with business goals." },
        { title: "Migration/Build", description: "Execute migration or greenfield development using IaC." },
        { title: "Optimization", description: "Continuous improvements for performance and cost efficiency." }
    ];

    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Cloud Journey</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, idx) => (
                        <div key={idx} className="card p-6 relative">
                            <span className="text-4xl font-bold text-sky-500/20 mb-4 block">0{idx + 1}</span>
                            <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                            <p className="text-gray-400 text-sm">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CloudTechStack: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technology Stack</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CLOUD_TECH_STACK_DATA.map((category, idx) => (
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

const CloudUseCases: React.FC = () => {
    const [activeCase, setActiveCase] = useState(0);
    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Success Stories</h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="space-y-2">
                        {CLOUD_USE_CASES_DATA.map((useCase, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveCase(idx)}
                                className={`w-full text-left p-4 rounded-xl transition-all ${activeCase === idx ? 'bg-sky-600 text-white' : 'bg-surface-dark hover:bg-white/5 text-gray-400'}`}
                            >
                                <div className="font-semibold mb-1">{useCase.title}</div>
                                <div className="text-sm opacity-80">{useCase.industry}</div>
                            </button>
                        ))}
                    </div>
                    <div className="lg:col-span-2 card p-8">
                        <div className="badge mb-4">{CLOUD_USE_CASES_DATA[activeCase].industry}</div>
                        <h3 className="text-2xl font-bold text-white mb-6">{CLOUD_USE_CASES_DATA[activeCase].title}</h3>
                        <div className="space-y-4">
                            <div><strong className="text-sky-400 uppercase text-sm tracking-wider">Challenge:</strong> <p className="text-gray-300">{CLOUD_USE_CASES_DATA[activeCase].challenge}</p></div>
                            <div><strong className="text-sky-400 uppercase text-sm tracking-wider">Solution:</strong> <p className="text-gray-300">{CLOUD_USE_CASES_DATA[activeCase].solution}</p></div>
                            <div className="p-4 bg-sky-500/10 rounded-lg border border-sky-500/20"><strong className="text-sky-400 uppercase text-sm tracking-wider">Result:</strong> <p className="text-white">{CLOUD_USE_CASES_DATA[activeCase].result}</p></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const CloudPricing: React.FC = () => (
    <section className="section bg-surface-dark/50">
        <div className="container-custom">
            <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Transparent Pricing</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {CLOUD_PRICING_DATA.map((item, idx) => (
                    <div key={idx} className="card-hover p-6 flex flex-col">
                        <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                        <div className="text-2xl font-bold text-sky-400 mb-2">{item.price}</div>
                        {item.timeline && <div className="text-sm text-gray-500 mb-4">{item.timeline}</div>}
                        <p className="text-gray-400 text-sm mt-auto">{item.deliverable}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const CloudFAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    return (
        <section className="section">
            <div className="container-custom max-w-3xl">
                <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">FAQ</h2></div>
                <div className="space-y-4">
                    {CLOUD_FAQ_DATA.map((faq, idx) => (
                        <div key={idx} className="card overflow-hidden">
                            <button onClick={() => setOpenIndex(openIndex === idx ? null : idx)} className="w-full p-6 flex items-center justify-between text-left">
                                <span className="font-semibold text-white pr-4">{faq.question}</span>
                                {openIndex === idx ? <ChevronUp size={20} className="text-sky-400" /> : <ChevronDown size={20} className="text-gray-500" />}
                            </button>
                            {openIndex === idx && <div className="px-6 pb-6 text-gray-400 animate-fadeIn">{faq.answer}</div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CloudCTA: React.FC = () => (
    <section className="section bg-gradient-to-r from-sky-600/20 to-indigo-600/20">
        <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to move to the cloud?</h2>
            <Link to="/contact" className="btn-primary gap-2">Start Migration Planning <ArrowRight size={18} /></Link>
        </div>
    </section>
);

export default CloudServicesPage;
