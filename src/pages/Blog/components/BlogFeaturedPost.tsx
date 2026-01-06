import React from 'react';
import { Link } from 'react-router-dom';

const BlogFeaturedPost: React.FC = () => {
    return (
        <div className="relative bg-white dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl overflow-hidden shadow-xl mb-20 hover:border-primary/50 dark:hover:border-primary/50 transition-colors group cursor-pointer">
            <div className="p-8 md:p-10">
                <div className="w-full h-64 md:h-96 bg-slate-200 dark:bg-slate-700 rounded-lg mb-8 overflow-hidden relative">
                    <img
                        src="https://picsum.photos/1200/600?random=featured"
                        alt="Featured Post"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                        Why Your AI Model is Failing in Production (And How to Fix It)
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                        We analyzed 30 failed AI deployments and found 7 common patterns. None of them were about model accuracy. Here's what actually causes AI projects to die after launch...
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 pt-2">
                        <span>By Priya Malhotra</span>
                        <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
                        <span>12 min read</span>
                        <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
                        <span>March 15, 2024</span>
                        <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
                        <span>347 views</span>
                        <Link className="ml-auto flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all" to="/blog/why-your-ai-is-failing">
                            Read Full Article <span className="material-symbols-outlined text-lg">arrow_right_alt</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogFeaturedPost;