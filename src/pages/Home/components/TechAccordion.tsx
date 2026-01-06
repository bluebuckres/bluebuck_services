import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const techItems = [
  { title: "AI & Machine Learning", content: "TensorFlow, PyTorch, Keras, OpenAI API, LangChain, HuggingFace Transformers, CUDA, Scikit-learn" },
  { title: "Cloud & Infrastructure", content: "AWS (Lambda, EC2, S3, RDS), Google Cloud Platform, Azure, Terraform, Docker, Kubernetes, Helm" },
  { title: "Backend Engineering", content: "Node.js, Python (FastAPI/Django), Go, Rust, GraphQL, gRPC, Microservices Architecture" },
  { title: "Frontend & Mobile", content: "React, Next.js, TypeScript, Tailwind CSS, React Native, Flutter, Framer Motion" },
  { title: "Data Engineering", content: "Apache Spark, Kafka, Airflow, Snowflake, Databricks, PostgreSQL, MongoDB, Redis, Elasticsearch" },
  { title: "Security & Compliance", content: "OAuth 2.0, JWT, SOC2 Compliance Implementation, GDPR Standards, Penetration Testing, Zero Trust Architecture" }
];

export const TechAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-background-dark border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight sticky top-24">
              Built On <br/>Battle-Tested Tech, Powered <br/>By Emerging Innovation
            </h2>
          </div>
          
          <div className="lg:w-2/3 space-y-4">
            {techItems.map((item, index) => (
              <div 
                key={index} 
                className="group border-b border-slate-800 pb-4"
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-center text-left focus:outline-none py-2"
                >
                  <h3 className={`text-lg font-semibold uppercase tracking-wider transition-colors ${
                    openIndex === index ? 'text-primary' : 'text-slate-500 group-hover:text-slate-300'
                  }`}>
                    {item.title}
                  </h3>
                  <div className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-primary' : 'text-slate-600'}`}>
                    <ChevronDown size={20} />
                  </div>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-slate-400 leading-relaxed text-sm md:text-base font-light">
                    {item.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};