import React from 'react';
import { Link } from 'react-router-dom';
import { SUGGESTED_GROUPS } from '../constants';

const BlogSuggestedPosts: React.FC = () => {
    return (
        <div>
            <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-10 uppercase tracking-wider">Suggested Blog Post</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SUGGESTED_GROUPS.map((group, index) => (
                    <div key={index} className="bg-white dark:bg-card-dark border border-border-light dark:border-border-dark rounded-lg p-6 hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
                        <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 border-b border-border-light dark:border-slate-700 pb-2">
                            {group.title}
                        </h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            {group.links.map((link, linkIndex) => (
                                <li key={linkIndex}>
                                    <Link className="block hover:text-primary transition-colors cursor-pointer" to={`/blog/${link.toLowerCase().replace(/ /g, '-')}`}>
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BlogSuggestedPosts;