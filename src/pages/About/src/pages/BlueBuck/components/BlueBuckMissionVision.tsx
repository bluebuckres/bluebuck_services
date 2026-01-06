import React from 'react';

export const BlueBuckMissionVision: React.FC = () => {
  return (
    <section className="py-20 bg-surface-dark/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-2">We're BlueBuck.</h2>
          <p className="text-muted-dark">We build intelligence that scales.</p>
        </div>
        <div className="grid gap-8">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent-purple to-primary rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-surface-dark border border-gray-800 rounded-xl p-1 flex flex-col md:flex-row items-stretch">
              <div className="bg-surface-dark md:w-48 flex items-center justify-center p-6 rounded-t-lg md:rounded-l-lg md:rounded-tr-none border-b md:border-b-0 md:border-r border-gray-800">
                <h3 className="text-2xl font-bold text-accent-purple">MISSION</h3>
              </div>
              <div className="p-8 flex items-center">
                <p className="text-gray-300">We architect intelligent systems that amplify human capability in healthcare and fintech—the two industries where technology has the highest stakes and the highest potential impact.</p>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent-blue rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-surface-dark border border-gray-800 rounded-xl p-1 flex flex-col md:flex-row-reverse items-stretch">
              <div className="bg-surface-dark md:w-48 flex items-center justify-center p-6 rounded-t-lg md:rounded-t-none md:rounded-r-lg md:border-l border-b md:border-b-0 border-gray-800">
                <h3 className="text-2xl font-bold text-accent-blue">VISION</h3>
              </div>
              <div className="p-8 flex items-center text-right md:text-left w-full">
                <p className="text-gray-300 w-full">A world where every mid-sized company has access to enterprise-grade AI and data infrastructure—not through massive IT budgets, but through partnership with experts who care about their success.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
