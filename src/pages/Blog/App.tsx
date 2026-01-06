import React from 'react';
import BlogHero from './components/BlogHero';
import BlogFeaturedPost from './components/BlogFeaturedPost';
import BlogRecentPosts from './components/BlogRecentPosts';
import BlogSuggestedPosts from './components/BlogSuggestedPosts';

// Navbar, Footer and Theme handled by MainLayout

const App: React.FC = () => {
    return (
        <div className="min-h-screen pt-20">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <BlogHero />
                <BlogFeaturedPost />
                <BlogRecentPosts />
                <BlogSuggestedPosts />
            </main>
        </div>
    );
};

export default App;