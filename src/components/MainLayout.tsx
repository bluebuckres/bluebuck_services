import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/pages/Home/components/Header';
import { ContactPageFooter } from '@/pages/Contact/components/ContactPageFooter';

export const MainLayout: React.FC = () => {
    // Theme management lifted from Contact page
    const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
        if (typeof window !== 'undefined') {
            return (
                localStorage.theme === 'dark' ||
                (!('theme' in localStorage) &&
                    window.matchMedia('(prefers-color-scheme: dark)').matches)
            );
        }
        return true; // Default to dark preference
    });

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
            localStorage.theme = 'dark';
        } else {
            root.classList.remove('dark');
            localStorage.theme = 'light';
        }
    }, [isDarkMode]);

    const toggleTheme = () => setIsDarkMode(!isDarkMode);

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-200 font-sans selection:bg-primary selection:text-white flex flex-col">
            <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

            {/* 
        Header is fixed, so this container needs to handle layout.
        Individual pages often have Hero sections that account for the header.
        If a page lacks a hero, it might need extra top padding.
      */}
            <main className="flex-grow">
                <Outlet />
            </main>

            <ContactPageFooter />
        </div>
    );
};
