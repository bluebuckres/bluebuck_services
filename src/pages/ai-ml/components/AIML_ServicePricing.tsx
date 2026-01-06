import React from "react";
import { AIML_Service_PRICING_DATA } from "../constants";

const AIML_ServicePricing: React.FC = () => {
  return (
    <section id="pricing" className="relative z-10 py-20 bg-slate-100 dark:bg-surface-dark/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-text-light dark:text-text-dark mb-12">
          PRICING
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {AIML_Service_PRICING_DATA.map((item, index) => (
            <div
              key={index}
              className="bg-surface-light dark:bg-surface-dark p-6 rounded-lg border border-subtle-grey-light dark:border-soft-navy flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-primary transition duration-300 hover:shadow-lg group"
            >
              <div className="md:w-1/3">
                <h3 className="text-lg font-bold text-primary dark:text-accent-blue group-hover:translate-x-1 transition-transform">
                  {item.title}:
                </h3>
              </div>
              <div className="md:w-2/3 flex flex-col gap-2">
                <div className="flex flex-col sm:flex-row gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <span className="material-icons text-sm">payments</span> {item.price}
                  </span>
                  {item.timeline && (
                    <span className="flex items-center gap-1">
                      <span className="material-icons text-sm">schedule</span> Timeline: {item.timeline}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {item.deliverable}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIML_ServicePricing;
