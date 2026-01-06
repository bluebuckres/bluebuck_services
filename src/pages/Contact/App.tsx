import React from 'react';
import { ContactPageHero } from './components/ContactPageHero';
import { ContactPageForm } from './components/ContactPageForm';

// Theme logic moved to MainLayout
// Navbar and Footer moved to MainLayout

function App() {
  return (
    <div className="relative overflow-hidden w-full">
      {/* Background Orbs - Kept for visual flair, might need adjustment if Layout has them too, but Layout is clean */}
      <div className="fixed top-0 right-0 -z-10 w-[600px] h-[600px] bg-orange-500/10 dark:bg-orange-500/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-blue-600/10 dark:bg-blue-600/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12 pt-32">
        {/* Added pt-32 to account for fixed Header overlay */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <ContactPageHero />
          <ContactPageForm />
        </div>
      </div>
    </div>
  );
}

export default App;