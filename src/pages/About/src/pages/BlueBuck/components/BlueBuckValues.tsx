import React from 'react';

export const BlueBuckValues: React.FC = () => {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center mb-16 uppercase tracking-widest">Values</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-surface-dark border border-gray-800 p-8 rounded-xl flex items-start justify-between gap-4 hover:border-primary/50 transition-colors">
            <div>
              <h3 className="text-xl font-bold mb-3">Excellence<br />Over Speed</h3>
              <p className="text-sm text-muted-dark">We've never missed a deadline. We've also never shipped something we weren't proud of. Quality and velocity aren't trade-offs when you're good at what you do.</p>
            </div>
            <div className="bg-gray-800 w-24 h-24 rounded-lg flex-shrink-0 flex items-center justify-center">
              <span className="material-icons text-4xl text-gray-600">speed</span>
            </div>
          </div>
          
          <div className="bg-surface-dark border border-gray-800 p-8 rounded-xl flex items-start justify-between gap-4 hover:border-primary/50 transition-colors">
            <div>
              <h3 className="text-xl font-bold mb-3">Transparent<br />Intelligence</h3>
              <p className="text-sm text-muted-dark">AI that can't explain itself is AI you can't trust. We build systems where every prediction, every recommendation, every decision can be traced back to its reasoning.</p>
            </div>
            <div className="bg-gray-800 w-24 h-24 rounded-lg flex-shrink-0 flex items-center justify-center">
              <span className="material-icons text-4xl text-gray-600">visibility</span>
            </div>
          </div>
          
          <div className="bg-surface-dark border border-gray-800 p-8 rounded-xl flex items-start justify-between gap-4 md:col-span-2 hover:border-primary/50 transition-colors">
            <div className="max-w-xl">
              <h3 className="text-xl font-bold mb-3">Client Success = Our Success</h3>
              <p className="text-sm text-muted-dark">We don't measure success by project delivered. We measure it by ROI achieved, hours saved, revenue generated, and risks prevented. If you don't win, we didn't do our job.</p>
            </div>
            <div className="bg-gray-800 w-32 h-24 rounded-lg flex-shrink-0 flex items-center justify-center">
              <span className="material-icons text-4xl text-gray-600">trending_up</span>
            </div>
          </div>
          
          <div className="bg-surface-dark border border-gray-800 p-8 rounded-xl flex items-start justify-between gap-4 hover:border-primary/50 transition-colors">
            <div>
              <h3 className="text-xl font-bold mb-3">Continuous<br />Evolution</h3>
              <p className="text-sm text-muted-dark">Technology changes fast. We dedicate 20% of our time to learning, experimenting, and contributing to open source. Stagnation is death in this industry.</p>
            </div>
            <div className="bg-gray-800 w-24 h-24 rounded-lg flex-shrink-0 flex items-center justify-center">
              <span className="material-icons text-4xl text-gray-600">update</span>
            </div>
          </div>
          
          <div className="bg-surface-dark border border-gray-800 p-8 rounded-xl flex items-start justify-between gap-4 hover:border-primary/50 transition-colors">
            <div>
              <h3 className="text-xl font-bold mb-3">Ethical<br />Engineering</h3>
              <p className="text-sm text-muted-dark">We refuse projects that harm people, manipulate behavior, or compromise privacy. Our code lives with us. We make sure we can be proud of it.</p>
            </div>
            <div className="bg-gray-800 w-24 h-24 rounded-lg flex-shrink-0 flex items-center justify-center">
              <span className="material-icons text-4xl text-gray-600">policy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
