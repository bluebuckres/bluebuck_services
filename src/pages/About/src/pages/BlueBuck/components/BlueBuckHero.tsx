import React from 'react';

export const BlueBuckHero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-glow-gradient pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
          Intelligence Engineered in Kolkata.<br />Trusted Globally.
        </h1>
        <p className="text-lg md:text-xl text-muted-dark max-w-2xl mx-auto mb-16 leading-relaxed">
          Since 2022, we've been proving that world-class technology doesn't require Silicon Valley zip codes. Just exceptional engineers, obsessive quality standards, and clients who demand both.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-6 rounded-xl hover:bg-surface-dark transition-all duration-300 group cursor-default">
            <div className="text-primary font-bold text-xl mb-1 group-hover:scale-105 transition-transform">SINCE 2022</div>
            <div className="text-xs text-muted-dark uppercase tracking-wider">Building Futures</div>
          </div>
          <div className="glass-card p-6 rounded-xl hover:bg-surface-dark transition-all duration-300 group cursor-default">
            <div className="text-primary font-bold text-xl mb-1 group-hover:scale-105 transition-transform">30+ PROJECTS</div>
            <div className="text-xs text-muted-dark uppercase tracking-wider">Delivered Successfully</div>
          </div>
          <div className="glass-card p-6 rounded-xl hover:bg-surface-dark transition-all duration-300 group cursor-default">
            <div className="text-primary font-bold text-xl mb-1 group-hover:scale-105 transition-transform">85%+ RETENTION</div>
            <div className="text-xs text-muted-dark uppercase tracking-wider">They come back</div>
          </div>
          <div className="glass-card p-6 rounded-xl hover:bg-surface-dark transition-all duration-300 group cursor-default">
            <div className="text-primary font-bold text-xl mb-1 group-hover:scale-105 transition-transform">12 EXPERTS</div>
            <div className="text-xs text-muted-dark uppercase tracking-wider">Deep Specialists</div>
          </div>
        </div>
      </div>
    </section>
  );
};
