import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';

const chartData = [
  { name: 'Before', value: 40, label: '40 hrs', color: '#9CA3AF' },
  { name: 'After', value: 0.5, label: '< 1 hr', color: '#3B82F6' },
];

export const DataEngImpact: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0b1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-16 uppercase tracking-wider text-gray-900 dark:text-white">
          Real-World Impact
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Card 1: Healthcare */}
          <div className="bg-primary text-white rounded-xl p-8 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full transform translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-500"></div>
            
            <h3 className="text-xl font-bold mb-6">Healthcare Network <br /> Data Consolidation</h3>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <span className="text-blue-200 text-xs uppercase font-bold mb-2 block">Before</span>
                <ul className="text-sm space-y-2 opacity-90 list-disc list-inside">
                  <li>Data in 14 different silos</li>
                  <li>Manual reporting: 40 hrs/mo</li>
                  <li>Decisions on 2-week old data</li>
                </ul>
              </div>
              <div>
                <span className="text-blue-200 text-xs uppercase font-bold mb-2 block">After BlueBuck</span>
                <ul className="text-sm space-y-2 opacity-90 list-disc list-inside">
                  <li>Unified data warehouse</li>
                  <li>Automated: 5 min refresh</li>
                  <li>Saved 480 hours of work</li>
                </ul>
              </div>
            </div>

            {/* Mini Chart for Visual Impact */}
            <div className="h-32 w-full bg-blue-600/30 rounded-lg p-2 mb-4">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={chartData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={50} tick={{fill: 'white', fontSize: 12}} axisLine={false} tickLine={false}/>
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '4px', color: '#fff'}} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 1 ? '#60A5FA' : '#9CA3AF'} />
                      ))}
                    </Bar>
                 </BarChart>
               </ResponsiveContainer>
               <p className="text-center text-xs text-blue-200 mt-1">Manual Reporting Time (Hours)</p>
            </div>
            
            <div className="bg-white/20 p-3 rounded text-sm font-semibold text-center backdrop-blur-sm">
              ROI: 400% in first year
            </div>
          </div>

          {/* Card 2: Fintech */}
          <div className="bg-white dark:bg-[#1f2937] text-gray-900 dark:text-gray-100 rounded-xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors duration-300">
            <h3 className="text-xl font-bold mb-4">FinTech Transaction Analytics</h3>
            <p className="text-sm mb-4">
              <span className="font-bold text-primary">Challenge:</span> Processing 2M transactions/day, delays in fraud monitoring.
            </p>
            
            <div className="mb-4">
              <span className="font-bold text-sm block mb-1">Solution:</span>
              <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside pl-2">
                <li>Kafka streaming pipeline</li>
                <li>Spark structured streaming for aggregation</li>
                <li>BigQuery for analytics</li>
              </ul>
            </div>
            
            <div className="mb-6">
              <span className="font-bold text-sm block mb-1">Result:</span>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Fraud detection latency reduced from <span className="text-red-500 font-bold line-through">4 hours</span> to <span className="text-green-500 font-bold">&lt; 5 seconds</span>. Processed $50M in fraud threats.
              </p>
            </div>
            
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-sm font-semibold text-center text-gray-700 dark:text-gray-300">
              Eliminated 98% of manual processing
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};