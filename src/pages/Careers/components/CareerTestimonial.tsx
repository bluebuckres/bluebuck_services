import React from 'react';

const CareerTestimonial: React.FC = () => {
    return (
        <section className="py-16 bg-white dark:bg-[#0B1120]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Employee Testimonials</h2>
                <div className="bg-gray-800 rounded-2xl p-8 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 text-white text-9xl font-serif">"</div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6">
                        <div className="w-16 h-16 rounded-full bg-gray-400 flex-shrink-0 overflow-hidden">
                            <img 
                                alt="Employee portrait" 
                                className="w-full h-full object-cover" 
                                src="https://picsum.photos/200/200?random=4" 
                            />
                        </div>
                        <div>
                            <p className="text-lg md:text-xl text-gray-200 italic mb-4">
                                "I joined as a junior engineer at BlueBuck ago. Today I'm leading a critical healthcare infrastructure project. This kind of growth doesn't happen at big companies."
                            </p>
                            <div className="text-right md:text-left">
                                <p className="text-white font-bold">Aditya, Systems Engineer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CareerTestimonial;