import React from 'react';
import { Hero } from './components/Hero';
import { ServicesExplorer } from './components/ServicesExplorer';
import { AdvisoryProcess } from './components/AdvisoryProcess';
import { TechAccordion } from './components/TechAccordion';
import { HeartPulse, ShieldCheck, Building2, Cpu, Share2, ArrowLeft, ArrowRight } from 'lucide-react';

const TrustSection: React.FC = () => (
  <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/50">
    <div className="text-center mb-12">
      <h2 className="text-2xl font-semibold text-white">Trusted by Innovators <br className="md:hidden" />Who Demand Excellence</h2>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { icon: HeartPulse, label: "Healthcare Innovation" },
        { icon: ShieldCheck, label: "Fintech Security" },
        { icon: Building2, label: "Enterprise Scale" },
        { icon: Cpu, label: "AI-First Architecture" },
      ].map((item, idx) => (
        <div key={idx} className="group bg-white/5 backdrop-blur-sm border border-white/5 p-8 rounded-xl flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors cursor-default">
          <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform shadow-lg shadow-black/20">
            <item.icon size={20} />
          </div>
          <h3 className="font-medium text-white">{item.label.split(' ')[0]}<br />{item.label.split(' ')[1]}</h3>
        </div>
      ))}
    </div>
  </section>
);

const FeatureHighlight: React.FC = () => (
  <section className="py-20 relative bg-background-light dark:bg-background-dark">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Not Your Average Dev Shop</h2>
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden border border-white/10">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-2/3 pr-8 relative z-10">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4">INTELLIGENCE-FIRST ARCHITECTURE</h3>
            <p className="text-blue-100 text-sm leading-relaxed">
              Every line of code we write is designed to learn, adapt, and improve. We don't bolt AI onto existing systems—we architect solutions where intelligence is the foundation. Our applications don't just execute tasks; they understand context, predict needs, and optimize themselves.
            </p>
          </div>
          <div className="md:w-1/3 flex justify-center mt-8 md:mt-0 relative z-10">
            <div className="text-white text-6xl opacity-80 animate-pulse">
              <Share2 size={80} strokeWidth={1} />
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-4">
          <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white/50">
            <ArrowLeft size={14} />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProcessPhilosophy: React.FC = () => (
  <section className="py-20 bg-[#020617] relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-1/3 h-[500px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-white">Our Build Philosophy:<br />Agile Precision</h2>
      </div>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center">

        {/* Card 1 */}
        <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md h-80 flex flex-col justify-between border-l-4 border-blue-500 relative group overflow-hidden">
          <div>
            <h3 className="text-blue-600 font-bold tracking-widest text-sm mb-4">DEEP DISCOVERY</h3>
            <p className="text-slate-400 text-xs mb-4">Phase 1: Critical requirements & data exploration</p>
            <hr className="border-slate-100 mb-4" />
            <ul className="text-slate-600 text-sm space-y-2">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> System architecture schema</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> Business logic rules defined</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> User behavior analysis</li>
            </ul>
          </div>
          <div className="text-[10px] text-slate-400 mt-4 uppercase tracking-wider font-semibold">Before we write a single line of code...</div>
        </div>

        {/* Arrow */}
        <div className="hidden md:flex text-slate-600">
          <ArrowRight size={32} />
        </div>

        {/* Card 2 */}
        <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md h-80 flex flex-col justify-between border-l-4 border-indigo-500 relative group overflow-hidden">
          <div>
            <h3 className="text-indigo-600 font-bold tracking-widest text-sm mb-4">INTELLIGENT DESIGN</h3>
            <p className="text-slate-400 text-xs mb-4">Phase 2: Scalable application & model algorithms</p>
            <hr className="border-slate-100 mb-4" />
            <ul className="text-slate-600 text-sm space-y-2">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Modular microservices setup</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Zero-trust security implementation</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span> Scalability protocol management</li>
            </ul>
          </div>
          <div className="text-[10px] text-slate-400 mt-4 uppercase tracking-wider font-semibold">Only then do we build the future.</div>
        </div>

      </div>
    </div>
  </section>
);

const App: React.FC = () => {
  return (
    // Removed Header and Footer, MainLayout handles them.
    // Removed fixed background div, let MainLayout handle bg. 
    // BUT we need the dark background because Home Page text is white.
    // MainLayout has bg-light dark:bg-dark.
    // If Home Page is always dark, we should force it or ensure theme toggle works.
    // Since we added theme toggle, we can let user choose, but Home Page design is very "Dark Theme".
    // I will keep the wrapper div but make it transparent or just simple content wrapper.
    <div className="w-full">
      <Hero />
      <TrustSection />
      <ServicesExplorer />
      <FeatureHighlight />
      <ProcessPhilosophy />
      <TechAccordion />
      <AdvisoryProcess />
    </div>
  );
};

export default App;