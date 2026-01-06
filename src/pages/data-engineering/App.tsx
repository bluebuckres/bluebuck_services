import React from 'react';
import { DataEngHero } from './components/DataEngHero';
import { DataEngServices } from './components/DataEngServices';
import { DataEngProcess } from './components/DataEngProcess';
import { DataEngTechStack } from './components/DataEngTechStack';
import { DataEngIndustryCases } from './components/DataEngIndustryCases';
import { DataEngImpact } from './components/DataEngImpact';
import { DataEngPricing } from './components/DataEngPricing';

// Navbar and Footer removed

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 selection:bg-primary selection:text-white pt-20">
      <main>
        <DataEngHero />
        <DataEngServices />
        <DataEngProcess />
        <DataEngTechStack />
        <DataEngIndustryCases />
        <DataEngImpact />
        <DataEngPricing />
      </main>
    </div>
  );
};

export default App;