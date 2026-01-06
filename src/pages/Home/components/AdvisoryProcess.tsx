import React from 'react';
import { ProcessStep } from '../types';

const steps: ProcessStep[] = [
  {
    title: "AI OPPORTUNITY AUDIT",
    duration: "~ 2 Weeks",
    items: ["Legacy systems analysis", "Data readiness assessment", "ROI projection modeling", "Competitor benchmarking"],
    gradient: "from-blue-400 to-indigo-500"
  },
  {
    title: "USE CASE PRIORITIZATION",
    duration: "Workshop Sessions",
    items: ["Identify high-impact areas", "Feasibility studies", "Tech stack selection", "Compliance strategy"],
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    title: "PROOF OF CONCEPT",
    duration: "~ 4-6 Weeks",
    items: ["Rapid prototyping", "Real-time data testing", "Performance tuning", "Sandbox deployment"],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "PRODUCTION ROADMAP",
    duration: "Full Deployment Plan",
    items: ["Timeline & Resource Planning", "Detailed architecture diagrams", "Change management", "Post-deployment support"],
    gradient: "from-pink-500 to-red-500"
  }
];

export const AdvisoryProcess: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#02040a]">
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Don't Add AI. Architect With It.</h2>
          <p className="max-w-3xl mx-auto text-slate-400 text-sm md:text-base leading-relaxed">
            Most companies are rushing to "do AI" without asking: What problem are we actually solving? We help you find the 10x opportunities, not just the 10% improvements.
          </p>
        </div>

        <h3 className="text-xl text-white font-semibold mb-8 text-center md:text-left">Our AI Advisory Process:</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, idx) => (
            <div key={idx} className="group border border-slate-800 p-6 rounded-lg bg-slate-900/40 backdrop-blur-sm relative overflow-hidden hover:border-slate-600 transition-all hover:-translate-y-1 duration-300">
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${step.gradient}`}></div>
              <h4 className="text-lg font-bold text-white mb-2 leading-tight">
                {step.title.split(' ').map((word, i) => (
                  <React.Fragment key={i}>{word}<br/></React.Fragment>
                ))}
              </h4>
              <div className="text-xs font-semibold text-primary mb-4 bg-primary/10 inline-block px-2 py-1 rounded">{step.duration}</div>
              <ul className="text-xs text-slate-400 space-y-2 mb-4 list-disc pl-4">
                {step.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-white hover:bg-slate-200 text-slate-900 font-bold py-4 px-10 rounded-full shadow-lg transition-all transform hover:scale-105 border border-slate-200">
            Schedule AI Strategy Session
          </button>
        </div>
      </div>
    </section>
  );
};