import React from 'react';

export const ContactPageHero: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white animate-fade-in-up">
        Let's Build <br />
        Something <br />
        Extraordinary <br />
        Together
      </h1>
      <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-md leading-relaxed">
        Whether you need AI-powered automation, enterprise data infrastructure, or a complete platform from concept to deployment—we've architected it before. Tell us about your challenge.
      </p>
    </div>
  );
};