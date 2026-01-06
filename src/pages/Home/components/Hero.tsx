import React from 'react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-indigo-900/20 to-transparent pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-2/3 h-[600px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none z-0" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 max-w-5xl mx-auto leading-tight">
          Building Intelligence That Scales <br className="hidden md:block"/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            With Your Ambition
          </span>
        </h1>
        
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-400 leading-relaxed">
          We architect enterprise-grade AI, data, and cloud solutions for health and fintech leaders who refuse to compromise on security, speed, or innovation. Based in Jakarta, trusted globally.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { value: "30+", label: "Projects Delivered", sub: "Since 2022" },
            { value: "85%+", label: "Client Retention", sub: "They come back for more" },
            { value: "12", label: "Expert Engineers", sub: "Deep tech specialists" }
          ].map((stat, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl text-center hover:bg-white/10 transition-colors duration-300">
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs uppercase tracking-wider text-slate-400">
                {stat.label}<br/>
                <span className="text-slate-500 normal-case">{stat.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link to="/contact" className="inline-block bg-primary hover:bg-primary-hover text-white font-semibold py-4 px-10 rounded-full shadow-lg shadow-primary/25 transition-all transform hover:scale-105 hover:shadow-primary/40">
            Start Your Transformation
          </Link>
        </div>
      </div>
    </section>
  );
};