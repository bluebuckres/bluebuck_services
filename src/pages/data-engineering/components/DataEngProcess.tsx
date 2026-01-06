import React from 'react';
import { CheckCircle, Search } from 'lucide-react';

export const DataEngProcess: React.FC = () => {
  return (
    <section className="py-20 bg-background-light dark:bg-background-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-16 uppercase tracking-wider text-gray-900 dark:text-white">
          Our Data Engineering Process
        </h2>
        
        <div className="bg-white dark:bg-[#1a2333] rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transform hover:scale-[1.01] transition-transform duration-500">
          <div className="flex flex-col md:flex-row">
            {/* Content Side */}
            <div className="p-8 md:p-12 md:w-3/5">
              <div className="inline-block bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase mb-4">
                Phase 1
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                DATA LANDSCAPE AUDIT <span className="text-gray-400 text-lg font-normal">(Week 1)</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-300 italic mb-6 border-l-4 border-primary pl-4">
                We map your data ecosystem to build a foundation for scale.
              </p>
              
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300 mb-8">
                {[
                  "Identify all data sources (Databases, APIs, Files, SaaS tools)",
                  "Document data formats, volumes, update frequencies",
                  "Understand current pain points and bottlenecks",
                  "Define target analytics use cases and KPIs",
                  "Assess compliance requirements (GDPR, HIPAA, SOC2)"
                ].map((item, i) => (
                  <li key={i} className="flex items-start group">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Deliverable:</span>
                <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-200 px-3 py-1.5 rounded text-xs border border-blue-200 dark:border-blue-800 font-medium">
                  Data Source Inventory + Architecture Recommendations + Cost Estimation
                </div>
              </div>
            </div>

            {/* Diagram Side */}
            <div className="md:w-2/5 bg-gray-50 dark:bg-[#111827] flex items-center justify-center p-8 border-l border-gray-200 dark:border-gray-700 relative overflow-hidden group">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#3B82F6_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              <div className="w-full h-64 bg-white dark:bg-gray-800 rounded-lg shadow-inner border border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center gap-4 relative z-10 group-hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center animate-pulse">
                  <Search className="w-8 h-8 text-primary" />
                </div>
                <div className="text-center">
                   <div className="h-2 w-24 bg-gray-200 dark:bg-gray-700 rounded mb-2 mx-auto"></div>
                   <div className="h-2 w-32 bg-gray-200 dark:bg-gray-700 rounded mx-auto"></div>
                </div>
                <span className="text-gray-400 text-xs uppercase tracking-widest text-center mt-4">Audit In Progress</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};