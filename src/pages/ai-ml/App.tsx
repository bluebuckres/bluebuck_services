import React from "react";
// Navbar removed
import AIML_ServiceHero from "./components/AIML_ServiceHero";
import AIML_ServiceServicesGrid from "./components/AIML_ServiceServicesGrid";
import AIML_ServiceProcess from "./components/AIML_ServiceProcess";
import AIML_ServiceTechStack from "./components/AIML_ServiceTechStack";
import AIML_ServiceUseCases from "./components/AIML_ServiceUseCases";
import AIML_ServicePricing from "./components/AIML_ServicePricing";
import AIML_ServiceFAQ from "./components/AIML_ServiceFAQ";
// Footer removed

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-body selection:bg-primary selection:text-white">
      {/* Background Glow Effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] bg-primary rounded-full filter blur-[120px] opacity-10 dark:opacity-20"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-primary rounded-full filter blur-[120px] opacity-10 dark:opacity-20"></div>
      </div>

      <main className="relative z-10 pt-20">
        <AIML_ServiceHero />
        <AIML_ServiceServicesGrid />
        <AIML_ServiceProcess />
        <AIML_ServiceTechStack />
        <AIML_ServiceUseCases />
        <AIML_ServicePricing />
        <AIML_ServiceFAQ />
      </main>
    </div>
  );
};

export default App;
