import React from "react";
import { AIML_Service_TECH_STACK_DATA } from "../constants";

const AIML_ServiceTechStack: React.FC = () => {
  return (
    <section id="stack" className="relative z-10 py-20 bg-slate-100 dark:bg-surface-dark/50 overflow-hidden">
      {/* Decorative Circle */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] rounded-full border border-primary/10 pointer-events-none hidden lg:block animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold text-text-light dark:text-text-dark mb-12">
          TECHNOLOGY STACK
        </h2>
        <div className="space-y-10 max-w-4xl">
          {AIML_Service_TECH_STACK_DATA.map((category, idx) => (
            <div key={idx}>
              <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase mb-4">
                {category.title}:
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-4 py-2 rounded-full text-xs font-medium bg-surface-light dark:bg-soft-navy border border-subtle-grey-light dark:border-soft-navy text-slate-700 dark:text-slate-300 shadow-sm hover:border-primary hover:text-primary dark:hover:text-primary transition-colors cursor-default"
                  >
                    {tech}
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

export default AIML_ServiceTechStack;
