import React from 'react';

const CareerGallery: React.FC = () => {
    return (
        <section className="py-16 bg-gray-50 dark:bg-[#0f172a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">What It's Really Like</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="aspect-square bg-gray-300 dark:bg-gray-700 rounded-2xl overflow-hidden relative group">
                        <img 
                            alt="Team collaborating in a modern office" 
                            className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition duration-300" 
                            src="https://picsum.photos/600/600?random=1" 
                        />
                    </div>
                    <div className="aspect-square bg-gray-300 dark:bg-gray-700 rounded-2xl overflow-hidden relative group">
                        <img 
                            alt="Company meeting presentation" 
                            className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition duration-300" 
                            src="https://picsum.photos/600/600?random=2" 
                        />
                    </div>
                    <div className="aspect-square bg-gray-300 dark:bg-gray-700 rounded-2xl overflow-hidden relative group">
                        <img 
                            alt="Colleagues discussing project on laptop" 
                            className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition duration-300" 
                            src="https://picsum.photos/600/600?random=3" 
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CareerGallery;