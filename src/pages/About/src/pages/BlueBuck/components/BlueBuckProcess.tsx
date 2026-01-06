import React from 'react';

export const BlueBuckProcess: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight sticky top-24">
              How<br />We<br />Work
            </h2>
          </div>
          <div className="lg:col-span-9 space-y-12">
            <div className="bg-surface-dark border border-gray-800 p-8 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-icons text-8xl">school</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Learning Budget</h3>
              <p className="text-muted-dark mb-6">Every engineer gets $5K annually for courses, conferences, books, certifications. We pay for curiosity.</p>
              <div className="w-full bg-gray-800 rounded-full h-1.5 mb-2">
                <div className="bg-primary h-1.5 rounded-full w-3/4"></div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-6 text-center lg:text-left">What Sets Us Apart</h3>
              <div className="flex flex-col md:flex-row gap-6 relative">
                <button className="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gray-600 items-center justify-center hover:border-primary text-gray-400 hover:text-white transition-colors">
                  <span className="material-icons text-sm">arrow_back</span>
                </button>
                
                <div className="flex-1 bg-gradient-to-br from-primary/80 to-primary/40 p-8 rounded-xl text-white relative overflow-hidden group">
                  <h4 className="text-xl font-bold mb-4">We've Seen<br />Your Problems Before</h4>
                  <p className="text-sm opacity-90 leading-relaxed">
                    Our projects reuse proven architectural patterns. Multi-stage errors, API retries, data integrity checks, distributed queues. We know where the skeletons lie.
                  </p>
                </div>
                
                <div className="flex-1 bg-gradient-to-br from-blue-600/80 to-blue-500/40 p-8 rounded-xl text-white relative overflow-hidden group">
                  <h4 className="text-xl font-bold mb-4">We Transfer Knowledge,<br />Not Dependency</h4>
                  <p className="text-sm opacity-90 leading-relaxed">
                    Comprehensive documentation. Code walk-throughs. Recorded Looms. Training sessions for your team. We want you to maintain what we build.
                  </p>
                </div>
                
                <button className="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gray-600 items-center justify-center hover:border-primary text-gray-400 hover:text-white transition-colors">
                  <span className="material-icons text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
