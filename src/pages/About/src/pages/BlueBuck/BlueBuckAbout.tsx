import React from 'react';
import { BlueBuckHero } from './components/BlueBuckHero';
import { BlueBuckStory } from './components/BlueBuckStory';
import { BlueBuckMissionVision } from './components/BlueBuckMissionVision';
import { BlueBuckValues } from './components/BlueBuckValues';
import { BlueBuckTeam } from './components/BlueBuckTeam';
import { BlueBuckProcess } from './components/BlueBuckProcess';

// Navigation and Footer handled by MainLayout

export const BlueBuckAbout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      <main className="flex-grow">
        <BlueBuckHero />
        <BlueBuckStory />
        <BlueBuckMissionVision />
        <BlueBuckValues />
        <BlueBuckTeam />
        <BlueBuckProcess />
      </main>
    </div>
  );
};
