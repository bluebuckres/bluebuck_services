import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

/**
 * 404 Not Found Page
 */
const NotFoundPage: React.FC = () => {
    return (
        <section className="min-h-[70vh] flex items-center justify-center">
            <div className="container-custom text-center">
                <div className="max-w-lg mx-auto">
                    {/* 404 Text */}
                    <div className="text-9xl font-bold text-primary/20 mb-4">404</div>

                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Page Not Found
                    </h1>

                    <p className="text-gray-400 mb-8">
                        Oops! The page you're looking for doesn't exist or has been moved.
                        Let's get you back on track.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/" className="btn-primary gap-2">
                            <Home size={18} />
                            Go Home
                        </Link>
                        <button
                            onClick={() => window.history.back()}
                            className="btn-secondary gap-2"
                        >
                            <ArrowLeft size={18} />
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NotFoundPage;
