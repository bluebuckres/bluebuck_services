import React from 'react';
import CareerNavbar from './components/CareerNavbar';
import CareerHero from './components/CareerHero';
import CareerFeatures from './components/CareerFeatures';
import CareerOpenings from './components/CareerOpenings';
import CareerBenefits from './components/CareerBenefits';
import CareerGallery from './components/CareerGallery';
import CareerTestimonial from './components/CareerTestimonial';
import CareerFAQ from './components/CareerFAQ';
import CareerCTA from './components/CareerCTA';
import CareerFooter from './components/CareerFooter';

const CareerApp: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <CareerNavbar />
            <main className="flex-grow">
                <CareerHero />
                <CareerFeatures />
                <CareerOpenings />
                <CareerBenefits />
                <CareerGallery />
                <CareerTestimonial />
                <CareerFAQ />
                <CareerCTA />
            </main>
            <CareerFooter />
        </div>
    );
};

export default CareerApp;