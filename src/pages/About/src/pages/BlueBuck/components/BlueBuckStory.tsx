import React from 'react';

export const BlueBuckStory: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 gradient-border-bottom pb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Why We Exist</h2>
          <div className="max-w-3xl mx-auto text-muted-dark space-y-6 text-lg leading-relaxed">
            <p>
              BlueBuck Research Services was born from frustration. In 2021, our founders—engineers who'd worked at Goldman Sachs, TCS, and Silicon Valley startups—kept seeing the same problem: Brilliant ideas dying because companies couldn't find tech partners they could trust.
            </p>
            <p>
              Too many agencies overpromised and underdelivered. Too many consultants charged enterprise rates for mediocre work. Too many "AI solutions" were glorified if-then statements with a machine learning sticker. We knew there was a better way.
            </p>
          </div>
        </div>
        
        <div className="text-center mb-12">
          <p className="text-xl font-medium">We founded BlueBuck with three non-negotiables:</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-surface-dark border border-gray-800 p-8 rounded-2xl relative overflow-hidden group hover:border-gray-700 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">Expertise<br />Over<br />Scale</h3>
            <p className="text-sm text-muted-dark leading-relaxed">
              We'd rather have 10 exceptional engineers than 100 mediocre ones. Every person on our team can architect, code, deploy, and debug. No bench warmers.
            </p>
          </div>
          
          <div className="bg-surface-dark border border-gray-800 p-8 rounded-2xl relative overflow-hidden group hover:border-gray-700 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">Domains<br />Over<br />Dabbling</h3>
            <p className="text-sm text-muted-dark leading-relaxed">
              We specialize deeply in healthcare and fintech—industries where mistakes have consequences—rather than claim expertise in everything.
            </p>
          </div>
          
          <div className="bg-surface-dark border border-gray-800 p-8 rounded-2xl relative overflow-hidden group hover:border-gray-700 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">Retention<br />Over<br />Acquisition</h3>
            <p className="text-sm text-muted-dark leading-relaxed">
              If clients don't come back, we failed. Our north star metric isn't new clients won—it's existing clients expanded.
            </p>
          </div>
        </div>
        
        <div className="bg-accent-purple/20 border border-accent-purple/30 rounded-xl p-8 md:p-12 text-center mb-12 backdrop-blur-sm">
          <p className="text-lg md:text-xl font-medium leading-relaxed text-purple-100">
            Three years later, 85% of our clients have returned for additional projects. We've deployed AI models processing millions of predictions daily. We've built data pipelines handling billions of records. We've architected systems that cleared HIPAA audits and passed PCI-DSS certifications.
          </p>
        </div>
        
        <div className="text-center max-w-2xl mx-auto text-muted-dark text-sm italic">
          We're not the biggest. We're not the cheapest. But when your success depends on technology that actually works—that scales without breaking, that handles edge cases gracefully, that your team can maintain—we're the team you call.
        </div>
      </div>
    </section>
  );
};
