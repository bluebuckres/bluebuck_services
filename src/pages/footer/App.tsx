import React from 'react';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="dark min-h-screen flex flex-col justify-end bg-background-dark text-text-dark">
      <main className="flex-grow flex items-center justify-center p-8 text-center text-gray-500">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold mb-4 text-white">Content Area</h1>
          <p>Scroll down to view the BlueBuck Research Services footer.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;