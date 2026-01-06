import React from 'react';
import { Banknote, Clock } from 'lucide-react';

const pricingTiers = [
  {
    title: "Data Pipeline Development",
    price: "$20K - $50K",
    time: "4-10 weeks",
    scope: "5-10 data sources, batch or streaming, warehouse setup"
  },
  {
    title: "Analytics Dashboard Suite",
    price: "$15K - $40K",
    time: "4-8 weeks",
    scope: "10-20 dashboards, self-service analytics, mobile access"
  },
  {
    title: "Complete Data Platform",
    price: "$60K - $150K",
    time: "12-24 weeks",
    scope: "End-to-end solution (sources + warehouse + analytics + ML)"
  },
  {
    title: "Managed Data Engineering",
    price: "$2K - $10K/month",
    time: "Ongoing",
    scope: "Pipeline maintenance, new source integration, optimization",
    isRecurring: true
  }
];

export const DataEngPricing: React.FC = () => {
  return (
    <section className="py-20 bg-background-light dark:bg-background-dark relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-16 uppercase tracking-wider text-gray-900 dark:text-white">
          Pricing
        </h2>

        <div className="bg-white dark:bg-[#111827]/80 backdrop-blur border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-2xl">
          {pricingTiers.map((tier, index) => (
            <div 
              key={index}
              className="p-8 border-b border-gray-200 dark:border-gray-700 grid md:grid-cols-4 gap-6 items-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors last:border-0"
            >
              <div className="md:col-span-1">
                <h3 className="text-lg font-bold text-primary">{tier.title}:</h3>
                {tier.isRecurring && <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full mt-1 inline-block">Subscription</span>}
              </div>
              
              <div className="md:col-span-3 grid md:grid-cols-2 gap-4">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Banknote className="w-5 h-5 mr-2 text-gray-400" />
                  <span className="font-semibold">{tier.price}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Clock className="w-5 h-5 mr-2 text-gray-400" />
                  <span>Timeline: {tier.time}</span>
                </div>
                <div className="md:col-span-2 text-sm text-gray-500 dark:text-gray-400 italic">
                  Scope: {tier.scope}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};