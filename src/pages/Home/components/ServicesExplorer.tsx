import React, { useState } from 'react';
import { ArrowRight, Cpu, Database, Cloud, AppWindow, Search, Code2 } from 'lucide-react';
import { ServiceDetail } from '../types';

const servicesData: ServiceDetail[] = [
  {
    id: 'ai',
    title: 'AI & Machine Learning Engineering',
    description: "From concept to production-grade intelligence in 12 weeks. We don't just fine-tune pretrained models. We architect custom AI systems that learn from your unique data, adapt to your business logic, and scale with your user base. Our ML engineers build deployed solutions, powering 10k+ predictions daily.",
    subFeatures: [
      { title: 'Custom Model Development', tags: ['TensorFlow', 'PyTorch'] },
      { title: 'MLOps Infrastructure', tags: ['MLFlow', 'Kubeflow', 'W&B'] },
      { title: 'Real-time Inference APIs', tags: ['FastAPI', 'TF Serving'] },
      { title: 'Vector Databases', tags: ['Pinecone', 'Milvus', 'Weaviate'] }
    ],
    quote: "Deployed fraud detection model that reduced false positives by 77% while catching 99.2% of actual fraud — saving client $2.3M annually.",
    techTags: ['PyTorch', 'PySpark', 'AWS SageMaker', 'TensorFlow', 'HuggingFace', 'OpenAI', 'LangChain']
  },
  {
    id: 'data',
    title: 'Data Engineering & Analytics',
    description: "Transform raw chaos into structured assets. We build resilient data pipelines that can ingest terabytes of data, process it in real-time, and serve it to your stakeholders with sub-second latency.",
    subFeatures: [
      { title: 'ETL/ELT Pipelines', tags: ['Airflow', 'dbt'] },
      { title: 'Data Warehousing', tags: ['Snowflake', 'BigQuery'] },
      { title: 'Real-time Streaming', tags: ['Kafka', 'Kinesis'] }
    ],
    quote: "Reduced data processing time from 14 hours to 45 minutes for a major logistics provider.",
    techTags: ['Python', 'SQL', 'Apache Beam', 'Spark', 'Databricks']
  },
  {
    id: 'cloud',
    title: 'Cloud Architecture',
    description: "Cloud-native by design. We help you migrate, modernize, and manage your infrastructure with Terraform and Kubernetes, ensuring high availability and cost optimization.",
    subFeatures: [
      { title: 'Infrastructure as Code', tags: ['Terraform', 'Pulumi'] },
      { title: 'Container Orchestration', tags: ['Kubernetes', 'EKS', 'GKE'] },
      { title: 'Serverless', tags: ['Lambda', 'Cloud Functions'] }
    ],
    quote: "Optimized cloud spend by 40% while improving system uptime to 99.99%.",
    techTags: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes']
  },
  {
    id: 'app',
    title: 'Enterprise App Development',
    description: "Scalable, secure, and user-centric applications. We build full-stack solutions that integrate seamlessly with your existing ecosystem.",
    subFeatures: [
      { title: 'Frontend Architecture', tags: ['React', 'Next.js'] },
      { title: 'Backend Microservices', tags: ['Node.js', 'Go', 'Rust'] }
    ],
    quote: "Built a HIPAA-compliant telemedicine platform serving 50k+ patients.",
    techTags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis']
  },
  {
    id: 'scraping',
    title: 'Web Scraping & Extraction',
    description: "Ethical and robust data acquisition at scale. We navigate complex anti-bot measures to deliver clean, structured data for your market intelligence.",
    subFeatures: [
      { title: 'Headless Browsers', tags: ['Puppeteer', 'Playwright'] },
      { title: 'Proxy Management', tags: ['Residential IPs'] }
    ],
    quote: "Aggregated pricing data from 200+ retail sources daily with 99.8% success rate.",
    techTags: ['Python', 'Scrapy', 'Selenium', 'BeautifulSoup']
  },
  {
    id: 'devops',
    title: 'DevOps & Automation',
    description: "Streamline your delivery pipeline. We implement CI/CD best practices to accelerate deployment cycles and improve code quality.",
    subFeatures: [
      { title: 'CI/CD Pipelines', tags: ['GitHub Actions', 'GitLab CI'] },
      { title: 'Monitoring & Alerting', tags: ['Prometheus', 'Grafana'] }
    ],
    quote: "Reduced deployment lead time from days to minutes.",
    techTags: ['Jenkins', 'Ansible', 'Argocd', 'Datadog']
  }
];

export const ServicesExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState(servicesData[0].id);

  const activeService = servicesData.find(s => s.id === activeTab) || servicesData[0];

  return (
    <section className="py-24 bg-[#050a14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white">Full-Stack Intelligence.<br/>Zero Compromises.</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Navigation */}
          <div className="lg:w-1/3 flex flex-col space-y-3">
            {servicesData.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`flex justify-between items-center w-full px-6 py-4 rounded-lg font-medium text-left transition-all duration-300 ${
                  activeTab === service.id
                    ? 'bg-primary/10 border border-primary/40 text-primary shadow-[0_0_15px_rgba(99,102,241,0.15)]'
                    : 'bg-slate-900/50 border border-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <span>{service.title.split(' &')[0]}</span>
                <ArrowRight 
                  size={16} 
                  className={`transition-opacity duration-300 ${activeTab === service.id ? 'opacity-100' : 'opacity-0'}`} 
                />
              </button>
            ))}
          </div>

          {/* Content Panel */}
          <div className="lg:w-2/3">
            <div className="bg-slate-900/50 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-slate-800 h-full">
              <h3 className="text-2xl font-bold text-white mb-4 animate-fadeIn">
                {activeService.title}
              </h3>
              <p className="text-slate-300 mb-8 leading-relaxed text-lg">
                {activeService.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {activeService.subFeatures.map((feature, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors">
                    <h4 className="font-semibold text-white text-sm mb-2">{feature.title}</h4>
                    <div className="flex flex-wrap gap-2">
                      {feature.tags.map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 bg-gradient-to-r from-slate-900 to-slate-800 rounded-lg border border-slate-700 mb-8 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                <p className="text-sm text-slate-300 italic relative z-10">
                  "{activeService.quote}"
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeService.techTags.map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};