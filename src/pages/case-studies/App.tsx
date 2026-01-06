import React, { useState } from 'react';
import CaseStudiesHero from './components/CaseStudiesHero';
import CaseStudiesList from './components/CaseStudiesList';
import CaseStudiesStats from './components/CaseStudiesStats';
import { CASE_STUDIES_DATA } from './constants';
import { Category, CaseStudy } from './types';

// Navbar, Footer and Theme Logic handled by MainLayout

const App: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<Category>('All');
    // Dark mode logic removed, MainLayout handles it

    const filteredStudies: CaseStudy[] = selectedCategory === 'All'
        ? CASE_STUDIES_DATA
        : CASE_STUDIES_DATA.filter(study =>
            study.category === selectedCategory || study.industry === selectedCategory
        );

    return (
        <div className="min-h-screen flex flex-col font-body bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-300 pt-20">
            <main className="flex-grow">
                <CaseStudiesHero
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                />
                <CaseStudiesList studies={filteredStudies} />
                <CaseStudiesStats />
            </main>
        </div>
    );
};

export default App;