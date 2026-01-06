import React from "react";

const AIML_ServiceProcess: React.FC = () => {
  return (
    <section id="process" className="relative z-10 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-text-light dark:text-text-dark mb-2">
            OUR PROCESS
          </h2>
          <p className="text-sm tracking-widest uppercase text-slate-500 dark:text-slate-400">
            The Bluebuck ML Lifecycle
          </p>
        </div>

        <div className="bg-slate-100 dark:bg-surface-dark border border-subtle-grey-light dark:border-soft-navy rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500">
          <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col justify-center">
              <div className="inline-block self-start mb-6">
                <span className="bg-slate-200 dark:bg-soft-navy text-text-light dark:text-text-dark text-xs font-bold px-3 py-1 rounded uppercase tracking-wider border border-subtle-grey-light dark:border-soft-navy">
                  Phase 1
                </span>
              </div>
              <h3 className="text-2xl font-bold text-text-light dark:text-text-dark mb-1">
                PROBLEM DEFINITION
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 italic mb-6">
                (Week 1)
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 font-medium">
                We start by asking:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs text-slate-600 dark:text-slate-400 mb-8">
                <li>What business metric will this impact?</li>
                <li>What data do we actually have?</li>
                <li>What accuracy do we need? (Is 80% enough?)</li>
                <li>What happens when the model is wrong?</li>
                <li>How will humans interact with predictions?</li>
              </ul>
              <div className="bg-primary/10 border border-primary/30 p-4 rounded backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <span className="text-xs font-bold text-primary uppercase mt-1">
                    Deliverable:
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    Problem statement + Success metrics + Data assessment
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-200 dark:bg-soft-navy rounded-lg min-h-[300px] flex items-center justify-center relative overflow-hidden group">
              <img
                alt="Process Meeting"
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply dark:mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
                src="https://picsum.photos/600/600?random=1"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-color"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIML_ServiceProcess;
