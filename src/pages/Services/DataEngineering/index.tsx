import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Database, GitBranch, Gauge, Shield, Cloud, Settings, CheckCircle } from 'lucide-react';

/**
 * Data Engineering Services Page
 */
const DataEngineeringPage: React.FC = () => {
    return (
        <div>
            {/* Hero Section */}
            <DataEngHero />

            {/* Services */}
            <DataEngServices />

            {/* Process */}
            <DataEngProcess />

            {/* Tech Stack */}
            <DataEngTechStack />

            {/* Industry Cases */}
            <DataEngIndustryCases />

            {/* CTA */}
            <DataEngCTA />
        </div>
    );
};

// ========================================
// Hero
// ========================================
const DataEngHero: React.FC = () => (
    <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />

        <div className="container-custom relative z-10">
            <div className="max-w-3xl">
                <span className="badge mb-4">Data Engineering</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                    Data Infrastructure
                    <br />
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">That Scales</span>
                </h1>
                <p className="text-xl text-gray-400 mb-8">
                    Build the data foundation your business needs. Real-time pipelines,
                    modern warehousing, and analytics that power intelligent decisions.
                </p>
                <div className="flex flex-wrap gap-4">
                    <Link to="/contact" className="btn-primary gap-2">
                        Discuss Your Data Needs
                        <ArrowRight size={18} />
                    </Link>
                    <Link to="/case-studies" className="btn-secondary">
                        View Data Case Studies
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

// ========================================
// Services
// ========================================
const DataEngServices: React.FC = () => {
    const services = [
        {
            icon: GitBranch,
            title: "Data Pipeline Development",
            description: "Robust ETL/ELT pipelines that handle your data at scale. Batch or real-time.",
            features: ["Apache Spark", "Apache Airflow", "dbt", "Kafka", "Flink"]
        },
        {
            icon: Database,
            title: "Data Warehouse Design",
            description: "Modern data warehouse architecture optimized for analytics and ML.",
            features: ["Snowflake", "BigQuery", "Redshift", "Databricks", "Delta Lake"]
        },
        {
            icon: Gauge,
            title: "Real-Time Analytics",
            description: "Stream processing for real-time dashboards and instant insights.",
            features: ["Kafka Streams", "Apache Flink", "Druid", "ClickHouse", "Materialize"]
        },
        {
            icon: Shield,
            title: "Data Quality & Governance",
            description: "Ensure data accuracy, lineage tracking, and regulatory compliance.",
            features: ["Great Expectations", "Monte Carlo", "Atlan", "Collibra", "dbt Tests"]
        },
        {
            icon: Cloud,
            title: "Cloud Data Platform",
            description: "Design and implement cloud-native data platforms on AWS, GCP, or Azure.",
            features: ["AWS Glue", "Azure Data Factory", "GCP Dataflow", "Terraform"]
        },
        {
            icon: Settings,
            title: "Data Platform Migration",
            description: "Migrate from legacy systems to modern data infrastructure with zero downtime.",
            features: ["Legacy ETL", "On-prem to Cloud", "Database Migration", "Schema Evolution"]
        }
    ];

    return (
        <section className="section bg-surface-dark/50">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Data Engineering Services
                    </h2>
                    <p className="text-gray-400">
                        End-to-end data infrastructure capabilities from ingestion to insights.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => (
                        <div key={idx} className="card-hover p-6">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                            <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {service.features.map((feature, fidx) => (
                                    <span key={fidx} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400">
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ========================================
// Process
// ========================================
const DataEngProcess: React.FC = () => {
    const steps = [
        { title: "Data Audit", description: "Assess current data sources, quality, and infrastructure." },
        { title: "Architecture Design", description: "Design scalable architecture aligned with your analytics goals." },
        { title: "Pipeline Development", description: "Build robust pipelines with monitoring and error handling." },
        { title: "Quality Assurance", description: "Implement data quality checks and validation frameworks." },
        { title: "Deployment & Monitoring", description: "Deploy with comprehensive monitoring and alerting." }
    ];

    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Process</h2>
                </div>

                <div className="max-w-4xl mx-auto">
                    {steps.map((step, idx) => (
                        <div key={idx} className="flex gap-6 mb-8 last:mb-0">
                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                                    {idx + 1}
                                </div>
                                {idx < steps.length - 1 && (
                                    <div className="w-0.5 flex-grow bg-blue-500/30 my-2" />
                                )}
                            </div>
                            <div className="pb-8">
                                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                                <p className="text-gray-400">{step.description}</p>
                            </div>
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
const DataEngTechStack: React.FC = () => {
    const categories = [
        { title: "Processing", items: ["Apache Spark", "Apache Flink", "dbt", "Apache Beam"] },
        { title: "Orchestration", items: ["Apache Airflow", "Dagster", "Prefect", "Luigi"] },
        { title: "Streaming", items: ["Apache Kafka", "AWS Kinesis", "GCP Pub/Sub", "Flink"] },
        { title: "Warehouses", items: ["Snowflake", "BigQuery", "Redshift", "Databricks"] }
    ];

    return (
        <section className="section bg-surface-dark/50">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technology Stack</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((category, idx) => (
                        <div key={idx} className="card p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">{category.title}</h3>
                            <div className="space-y-2">
                                {category.items.map((item, iidx) => (
                                    <div key={iidx} className="flex items-center gap-2 text-gray-400 text-sm">
                                        <CheckCircle size={14} className="text-blue-400" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ========================================
// Industry Cases
// ========================================
const DataEngIndustryCases: React.FC = () => {
    const cases = [
        { industry: "Healthcare", description: "HIPAA-compliant data lake processing 10M+ patient records daily." },
        { industry: "FinTech", description: "Real-time fraud detection pipeline handling 2M transactions/day." },
        { industry: "E-Commerce", description: "Customer analytics platform powering personalized recommendations." },
        { industry: "Logistics", description: "IoT data pipeline processing 100M+ sensor readings daily." }
    ];

    return (
        <section className="section">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Industry Experience</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {cases.map((item, idx) => (
                        <div key={idx} className="card-hover p-6 flex gap-4">
                            <div className="badge h-fit">{item.industry}</div>
                            <p className="text-gray-400">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ========================================
// CTA
// ========================================
const DataEngCTA: React.FC = () => (
    <section className="section bg-gradient-to-r from-blue-500/20 to-cyan-500/20">
        <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Modernize Your Data Infrastructure?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                Let's discuss your data challenges and design a solution that scales with your business.
            </p>
            <Link to="/contact" className="btn-primary gap-2">
                Get a Free Data Audit
                <ArrowRight size={18} />
            </Link>
        </div>
    </section>
);

export default DataEngineeringPage;
