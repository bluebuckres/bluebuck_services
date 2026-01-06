import React from 'react';

export const HeaderLogo: React.FC = () => {
  return (
    <div className="w-12 h-12 flex-shrink-0 relative text-white">
      <svg className="w-full h-full" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <mask id="logo-mask">
            <rect width="100" height="100" fill="white" />
            <circle cx="50" cy="50" r="3.5" fill="black" />
            <g transform="translate(50,50)">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <path
                  key={angle}
                  d="M0 -11 C6 -22 9 -38 0 -45 C-9 -38 -6 -22 0 -11 Z"
                  fill="black"
                  transform={`rotate(${angle})`}
                />
              ))}
            </g>
          </mask>
        </defs>
        <path
          d="M30 0 L70 0 L100 30 L100 70 L70 100 L30 100 L0 70 L0 30 Z"
          mask="url(#logo-mask)"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};