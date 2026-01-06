import React, { useState } from "react";
import { AIML_Service_USE_CASES_DATA } from "../constants";

const AIML_ServiceUseCases: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="cases" className="relative z-10 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Description */}
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-bold uppercase text-text-light dark:text-text-dark mb-6">
              Real-World<br />
              Use Cases
            </h2>
            <div className="w-full aspect-video md:aspect-[2/1] lg:aspect-video bg-slate-200 dark:bg-soft-navy rounded-lg overflow-hidden relative shadow-md">
              <img
                src={`https://picsum.photos/600/400?random=${activeTab + 10}`}
                alt="Case Study"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <span className="text-white text-4xl font-bold opacity-20">0{activeTab + 1}</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Area */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="bg-primary rounded-xl overflow-hidden shadow-xl text-white flex min-h-[400px]">

              {/* Content Area */}
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-center relative">
                {/* Animated transition container could go here, simple state switch for now */}
                <span className="block text-xs font-bold tracking-widest opacity-80 uppercase mb-4 animate-fade-in">
                  {AIML_Service_USE_CASES_DATA[activeTab].industry}
                </span>
                <h3 className="text-2xl font-bold mb-8 animate-fade-in">
                  {AIML_Service_USE_CASES_DATA[activeTab].title}
                </h3>
                <div className="space-y-6">
                  <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
                    <span className="font-bold border-b border-white/30 pb-1 mb-2 inline-block">
                      Challenge:
                    </span>
                    <p className="text-sm opacity-90">
                      {AIML_Service_USE_CASES_DATA[activeTab].challenge}
                    </p>
                  </div>
                  <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
                    <span className="font-bold border-b border-white/30 pb-1 mb-2 inline-block">
                      Solution:
                    </span>
                    <p className="text-sm opacity-90">
                      {AIML_Service_USE_CASES_DATA[activeTab].solution}
                    </p>
                  </div>
                  <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
                    <span className="font-bold border-b border-white/30 pb-1 mb-2 inline-block text-accent-blue bg-white/10 px-2 py-1 rounded">
                      Result:
                    </span>
                    <p className="text-sm opacity-90">
                      {AIML_Service_USE_CASES_DATA[activeTab].result}
                    </p>
                  </div>
                </div>
              </div>

              {/* Vertical Navigation Tabs */}
              <div className="w-12 md:w-16 border-l border-white/20 flex flex-col">
                {AIML_Service_USE_CASES_DATA.map((useCase, index) => {
                  const isActive = index === activeTab;
                  return (
                    <div
                      key={useCase.id}
                      onClick={() => setActiveTab(index)}
                      className={`flex-1 flex items-center justify-center border-b border-white/20 writing-vertical-lr rotate-180 p-2 text-xs font-medium cursor-pointer transition-all duration-300 ${isActive
                          ? "bg-white/20 text-white shadow-[inset_0_0_20px_rgba(0,0,0,0.2)]"
                          : "hover:bg-white/10 text-white/70"
                        }`}
                    >
                      {useCase.title}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-col md:flex-row gap-4 justify-center">
          <button className="px-8 py-3 rounded-full border border-subtle-grey-light dark:border-soft-navy bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark hover:bg-slate-100 dark:hover:bg-soft-navy transition shadow-sm font-medium">
            Let's Build Your AI System
          </button>
          <button className="px-8 py-3 rounded-full border border-subtle-grey-light dark:border-soft-navy bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark hover:bg-slate-100 dark:hover:bg-soft-navy transition shadow-sm font-medium">
            Download AI Readiness Checklist PDF
          </button>
        </div>
      </div>
    </section>
  );
};

export default AIML_ServiceUseCases;