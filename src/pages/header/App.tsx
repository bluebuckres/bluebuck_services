import React from 'react';
import { HeaderNavbar } from './components/HeaderNavbar';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-background-light dark:bg-background-dark">
      <HeaderNavbar />
      
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-12 text-center text-gray-500 dark:text-gray-400">
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-lg h-96 flex flex-col items-center justify-center space-y-4">
          <h1 className="text-3xl font-display font-semibold text-primary dark:text-white">Welcome to Bluebuck</h1>
          <p className="max-w-md">
            This is a demonstration of the Universal Header component. 
            Resize the window to test the responsive mobile navigation.
          </p>
        </div>
      </main>
      
      <footer className="bg-primary text-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm font-light tracking-wider opacity-60">
          © {new Date().getFullYear()} BLUEBUCK RESEARCH SERVICES. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
};

export default App;