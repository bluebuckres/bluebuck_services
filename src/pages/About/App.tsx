import React, { useEffect } from 'react';
import { BlueBuckAbout } from './src/pages/BlueBuck/BlueBuckAbout';

const App: React.FC = () => {
  // Force dark mode for this design as it's optimized for it in the example
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      <BlueBuckAbout />
    </div>
  );
};

export default App;
