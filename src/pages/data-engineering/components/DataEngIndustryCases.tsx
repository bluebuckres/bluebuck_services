import React, { useState } from 'react';

const industries = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    title: 'Patient 360 View',
    points: [
      "Aggregate data from EHR, lab systems, billing, pharmacy",
      "Create unified patient timeline",
      "Enable clinicians to see complete history instantly",
      "Reduce redundant tests by 30%"
    ],
    gradient: "from-blue-900 to-blue-950"
  },
  {
    id: 'fintech',
    name: 'Fintech',
    title: 'Real-time Fraud Detection',
    points: [
      "Process 10,000+ transactions per second",
      "ML model integration for anomaly detection",
      "Sub-second latency for approval/rejection",
      "Regulatory reporting automation"
    ],
    gradient: "from-emerald-900 to-emerald-950"
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    title: 'Personalized Recommendation Engine',
    points: [
      "Clickstream data ingestion",
      "User behavior profile building",
      "Inventory sync across channels",
      "Dynamic pricing based on demand"
    ],
    gradient: "from-purple-900 to-purple-950"
  },
  {
    id: 'saas',
    name: 'SaaS',
    title: 'Usage Analytics & Churn Prediction',
    points: [
      "Multi-tenant data architecture",
      "Feature usage tracking",
      "Customer health scoring",
      "Automated upsell triggers"
    ],
    gradient: "from-orange-900 to-orange-950"
  }
];

export const DataEngIndustryCases: React.FC = () => {
  const [activeTab, setActiveTab] = useState(industries[0]);

  return (
    <section className="py-20 bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Description */}
          <div className="lg:w-1/3">
            <h2 className="text-3xl font-bold mb-6 uppercase tracking-wider text-gray-900 dark:text-white">
              Use Cases <br /> By Industry
            </h2>
            <div className="w-20 h-20 bg-gray-300 dark:bg-gray-800 rounded mb-4 animate-pulse"></div>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              We tailor our architecture to the specific data challenges of your industry. Whether it's HIPAA compliance in healthcare or microsecond latency in fintech, we've built it before.
            </p>
          </div>

          {/* Right Interactive Area */}
          <div className="lg:w-2/3 flex bg-white dark:bg-[#1a2333] rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 min-h-[350px]">
            {/* Active Content */}
            <div className={`flex-1 p-10 bg-gradient-to-br ${activeTab.gradient} text-white relative transition-all duration-500`}>
              <span className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2 block animate-fade-in">
                {activeTab.name}
              </span>
              <h3 className="text-2xl font-bold mb-6 animate-slide-in-right">
                {activeTab.title}
              </h3>
              <ul className="space-y-4 text-sm text-blue-50/80">
                {activeTab.points.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="mr-3 text-lg leading-none opacity-50">-</span>
                    {point}
                  </li>
                ))}
              </ul>
              {/* Decor */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-tl-full"></div>
            </div>

            {/* Tabs */}
            <div className="w-16 flex flex-col bg-gray-100 dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700">
              {industries.map((industry) => (
                <button
                  key={industry.id}
                  onClick={() => setActiveTab(industry)}
                  className={`
                    flex-1 text-center py-4 writing-vertical-rl transform rotate-180 text-xs font-bold uppercase tracking-widest transition-all duration-300
                    border-b border-gray-200 dark:border-gray-700 last:border-0
                    ${activeTab.id === industry.id 
                      ? 'bg-white dark:bg-[#1a2333] text-primary shadow-[inset_4px_0_0_0_#3B82F6]' 
                      : 'text-gray-400 hover:text-primary hover:bg-gray-200 dark:hover:bg-gray-700'
                    }
                  `}
                >
                  {industry.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-16 flex flex-col sm:flex-row justify-center gap-6">
          <button className="px-8 py-3 rounded-full border border-gray-300 dark:border-gray-600 text-sm font-semibold hover:border-primary hover:text-white hover:bg-primary transition-all duration-300">
            Let's Build Your AI System
          </button>
          <button className="px-8 py-3 rounded-full border border-gray-300 dark:border-gray-600 text-sm font-semibold text-blue-500 hover:text-blue-400 hover:border-blue-400 transition-colors">
            Download Architecture Use Cases PDF
          </button>
        </div>
      </div>
    </section>
  );
};