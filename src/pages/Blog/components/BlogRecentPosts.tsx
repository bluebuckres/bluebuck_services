import React from 'react';
import { RECENT_POSTS } from '../constants';

const BlogRecentPosts: React.FC = () => {
    return (
        <div className="mb-24">
            <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-10 uppercase tracking-wider">Recent Posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {RECENT_POSTS.map((post, index) => (
                    <article key={index} className="flex flex-col bg-white dark:bg-card-dark border border-border-light dark:border-border-dark rounded-lg p-6 hover:shadow-lg hover:border-primary dark:hover:border-primary transition-all group cursor-pointer h-full">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary">
                            {post.title}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                            {post.excerpt}
                        </p>
                        <div className="w-full h-40 bg-slate-200 dark:bg-slate-700 rounded mb-4 overflow-hidden">
                            <img 
                                src={post.imageUrl} 
                                alt={post.title} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <div className="mt-auto flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-border-light dark:border-slate-700">
                            <span className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary font-medium">
                                {post.category}
                            </span>
                            <span>{post.readTime} | {post.date}</span>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default BlogRecentPosts;