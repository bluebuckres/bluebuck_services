import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

/**
 * MainLayout - The primary layout wrapper for all pages
 * Provides consistent header, footer, and page structure
 */
export const MainLayout: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col bg-background-dark text-text-dark">
            {/* Fixed Header */}
            <Header />

            {/* Main Content Area */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default MainLayout;
