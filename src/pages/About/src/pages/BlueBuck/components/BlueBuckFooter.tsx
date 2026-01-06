import React from 'react';

export const BlueBuckFooter: React.FC = () => {
  return (
    <footer className="border-t border-gray-800 py-12 bg-surface-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <span className="material-icons text-primary mr-2 text-2xl">hub</span>
            <span className="font-bold text-lg tracking-wider">BLUEBUCK</span>
          </div>
          <div className="text-sm text-muted-dark">
            © {new Date().getFullYear()} BlueBuck Research Services. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
