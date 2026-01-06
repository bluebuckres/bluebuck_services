import React from 'react';

const CareerCTA: React.FC = () => {
    return (
        <section className="py-16 bg-white dark:bg-white text-center border-t border-gray-200">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-primary font-bold mb-4 uppercase text-sm tracking-wider">Not Hiring Your Role?</h3>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">We're always looking for exceptional talent.</h2>
                <p className="text-gray-600 mb-8">
                    If you're an ambitious engineer, designer, or product strategist, send us your details. We'll keep you in mind for future roles.
                    <br/>Be the first to know when we are hiring.
                </p>
            </div>
        </section>
    );
};

export default CareerCTA;