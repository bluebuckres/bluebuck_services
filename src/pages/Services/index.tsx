import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Database, Cloud, Code, ArrowRight, CheckCircle, ChevronRight, PenTool } from 'lucide-react';
import { SERVICE_LINKS } from '@/constants';

/**
 * ServicesPage - Main services overview page
 * Lists all service offerings with detailed descriptions
 */
const ServicesPage: React.FC = () => {
    return (
        <div>
            {/* Hero Section */}
            <ServicesHero />

            {/* Services Grid */}
            <ServicesGrid />

            {/* How We Work */}
            <HowWeWork />

            {/* CTA Section */}
            <ServicesCTA />
        </div>
    );
};

// ========================================
// Hero Section
// ========================================
const ServicesHero: React.FC = () => (
    <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />

        <div className="container-custom relative z-10 text-center">
            <span className="badge mb-4">Our Services</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Engineering Solutions
                <br />
                <span className="gradient-text">That Scale</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                From AI and machine learning to cloud infrastructure—we deliver
                end-to-end technical solutions for ambitious businesses.
            </p>
        </div>
    </section>
);

// ========================================
// Services Grid
// ========================================
const ServicesGrid: React.FC = () => {
    const services = [
        {
            icon: Brain,
            title: "AI & Machine Learning",
            description: "Transform your business with custom AI solutions. From predictive analytics to generative AI, we build ML systems that deliver measurable ROI.",
            link: "/services/ai-ml",
            features: [
                "Custom ML model development",
                "Natural Language Processing",
                "Computer Vision solutions",
                "Generative AI & LLMs",
                "MLOps & model deployment",
                "AI strategy consulting"
            ],
            stats: { value: "97%", label: "Model accuracy avg." }
        },
        {
            icon: Database,
            title: "Data Engineering",
            description: "Build the data foundation your business needs. Scalable pipelines, modern warehousing, and real-time analytics that power intelligent decisions.",
            link: "/services/data-engineering",
            features: [
                "Data pipeline development",
                "Data warehouse design",
                "Real-time streaming analytics",
                "Data quality & governance",
                "ETL/ELT optimization",
                "Data platform migration"
            ],
            stats: { value: "10B+", label: "Records processed" }
        },
        {
            icon: Cloud,
            title: "Cloud Solutions",
            description: "Modernize your infrastructure with cloud-native architecture. We specialize in AWS, GCP, and Azure—from migration to optimization.",
            link: "/services/cloud",
            features: [
                "Cloud architecture design",
                "Migration & modernization",
                "Serverless development",
                "Kubernetes & containers",
                "Cost optimization",
                "Security & compliance"
            ],
            stats: { value: "45%", label: "Avg. cost savings" }
        },
        {
            icon: Code,
            title: "Software Development",
            description: "Full-stack development for web and mobile. Modern technologies, best practices, and beautiful user experiences.",
            link: "/services/software",
            features: [
                "Web application development",
                "Mobile app development",
                "API design & development",
                "System integration",
                "UI/UX design",
                "Technical architecture"
            ],
            stats: { value: "30+", label: "Projects delivered" }
        },
        {
            icon: PenTool,
            title: "UI/UX Design",
            description: "User-centric design that drives engagement. We create intuitive interfaces, robust design systems, and delightful experiences.",
            link: "/services/ui-ux",
            features: [
                "User Research & Discovery",
                "Wireframing & Prototyping",
                "UI System Design",
                "Usability Testing",
                "Accessibility Compliance",
                "Mobile-First Design"
            ],
            stats: { value: "40%", label: "Avg. engagement uplift" }
        }
    ];

    return (
        <section className="section bg-surface-dark/50">
            <div className="container-custom">
                <div className="space-y-8">
                    {services.map((service, idx) => (
                        <div
                            key={idx}
                            className="card-hover p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
                        >
                            {/* Left: Icon & Title */}
                            <div className="lg:col-span-4">
                                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                                    <service.icon size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                                <p className="text-gray-400 mb-6">{service.description}</p>

                                <div className="flex items-center gap-4 mb-6">
                                    <div className="text-3xl font-bold text-primary">{service.stats.value}</div>
                                    <div className="text-sm text-gray-500">{service.stats.label}</div>
                                </div>

                                <Link
                                    to={service.link}
                                    className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-medium"
                                >
                                    Learn More <ChevronRight size={18} />
                                </Link>
                            </div>

                            {/* Right: Features */}
                            <div className="lg:col-span-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {service.features.map((feature, fidx) => (
                                        <div key={fidx} className="flex items-center gap-3">
                                            <CheckCircle size={18} className="text-primary flex-shrink-0" />
                                            <span className="text-gray-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ========================================
// How We Work
// ========================================
const HowWeWork: React.FC = () => {
    const steps = [
        {
            number: "01",
            title: "Discovery",
            description: "We start with a deep dive into your business challenges, technical landscape, and goals."
        },
        {
            number: "02",
            title: "Solution Design",
            description: "Our architects design a scalable solution with clear milestones and fixed pricing."
        },
        {
            number: "03",
            title: "Development",
            description: "Agile sprints with weekly demos. You're never in the dark about progress."
        },
        {
            number: "04",
            title: "Deployment",
            description: "Production deployment with monitoring, documentation, and knowledge transfer."
        }
    ];

    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How We Deliver</h2>
                    <p className="text-gray-400">
                        A proven methodology that minimizes risk and maximizes value.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, idx) => (
                        <div key={idx} className="card p-6 text-center">
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold mx-auto mb-4">
                                {step.number}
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
// CTA Section
// ========================================
const ServicesCTA: React.FC = () => (
    <section className="section bg-gradient-to-r from-primary/20 to-indigo-900/20">
        <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Not Sure Which Service You Need?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                Let's talk. We'll help you identify the right approach for your specific challenges and goals.
            </p>
            <Link to="/contact" className="btn-primary gap-2">
                Schedule a Free Consultation
                <ArrowRight size={18} />
            </Link>
        </div>
    </section>
);

export default ServicesPage;
