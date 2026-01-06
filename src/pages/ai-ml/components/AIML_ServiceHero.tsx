import React from "react";

const AIML_ServiceHero: React.FC = () => {
  return (
    <section className="relative z-10 pt-28 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-light dark:text-text-dark mb-6">
              AI & Machine Learning Engineering
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-lg leading-relaxed mb-8">
              From research notebooks to production-grade intelligence systems
              that process millions of predictions daily.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/25">
                Start a Project
              </button>
              <button className="px-6 py-3 bg-transparent border border-slate-300 dark:border-slate-600 text-text-light dark:text-text-dark font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                View Portfolio
              </button>
            </div>
          </div>
          <div className="relative group perspective-1000 flex justify-center lg:justify-end">
            <div className="w-full max-w-md aspect-video lg:aspect-[4/3] bg-slate-200 dark:bg-soft-navy rounded-xl overflow-hidden shadow-2xl flex items-center justify-center border border-subtle-grey-light dark:border-soft-navy transform transition-transform duration-700 hover:rotate-y-2 hover:scale-[1.02]">
              <img
                alt="Abstract AI Visualization"
                className="w-full h-full object-cover opacity-80 mix-blend-overlay"
                src="https://picsum.photos/800/600?grayscale&blur=2"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background-light/50 to-transparent dark:from-background-dark/50"></div>

              {/* Overlay UI Element Simulation */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-3/4 h-3/4 border border-white/10 rounded-full animate-pulse-slow"></div>
                <div className="absolute w-1/2 h-1/2 border border-white/20 rounded-full animate-spin-slow-reverse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIML_ServiceHero;