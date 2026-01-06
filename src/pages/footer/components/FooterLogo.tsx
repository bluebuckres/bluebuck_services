import React from 'react';

export const FooterLogo: React.FC = () => {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="w-12 h-12 text-white">
        <svg
          className="w-full h-full"
          fill="currentColor"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M50 0L60 30L90 20L70 50L90 80L60 70L50 100L40 70L10 80L30 50L10 20L40 30L50 0Z"></path>
          <circle
            className="text-background-dark"
            cx="50"
            cy="50"
            fill="currentColor"
            r="10"
          ></circle>
        </svg>
      </div>
      <div className="flex flex-col justify-center">
        <h3 className="text-xl font-light text-white leading-none tracking-[0.2em]">
          BLUEBUCK
        </h3>
        <span className="text-[0.65rem] font-bold text-gray-400 tracking-[0.3em] mt-1 uppercase">
          Research Services
        </span>
      </div>
    </div>
  );
};