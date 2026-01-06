import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AppRoutes from '@/routes';

/**
 * App - Root application component
 * Handles global effects and renders the route tree
 */
const App: React.FC = () => {
    const location = useLocation();

    // Scroll to top on route change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    // Set up dark mode
    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    return <AppRoutes />;
};

export default App;
