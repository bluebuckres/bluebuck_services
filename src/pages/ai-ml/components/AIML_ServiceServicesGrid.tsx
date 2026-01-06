import React from "react";
import { AIML_Service_SERVICES_DATA } from "../constants";

const AIML_ServiceServicesGrid: React.FC = () => {
  return (
    <section id="services" className="relative z-10 py-20 bg-slate-100 dark:bg-surface-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Section Title */}
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold uppercase tracking-wide text-text-light dark:text-text-dark mb-4 sticky top-24">
              What<br />
              We<br />
              Build
            </h2>
            <div className="h-1 w-20 bg-primary rounded sticky top-60"></div>
          </div>

          {/* Grid Cards */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AIML_Service_SERVICES_DATA.map((service, index) => (
                <div
                  key={index}
                  className="bg-surface-light dark:bg-surface-dark border border-subtle-grey-light dark:border-soft-navy p-6 rounded-lg hover:border-primary transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl"
                >
                  <h3 className="text-sm font-bold uppercase tracking-wider text-text-light dark:text-text-dark mb-4 border-b border-subtle-grey-light dark:border-soft-navy pb-2 group-hover:border-primary transition-colors">
                    {service.title}
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    {service.items.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2 text-primary">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIML_ServiceServicesGrid;
