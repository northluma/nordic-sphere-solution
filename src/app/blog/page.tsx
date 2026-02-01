'use client';
import { Sparkles, Calendar, Clock, ArrowRight, Tag, User } from 'lucide-react';
import Link from 'next/link';

const POSTS = [
    { title: 'Announcing Nordic Sphere Solution 2.0: Built for Scale', excerpt: 'Today we are thrilled to announce the biggest update in our history.', category: 'Product', date: 'Jan 28, 2024', readTime: '4 min', author: 'Product Team' },
    { title: 'How We Reduced Latency by 90%', excerpt: 'A deep dive into the engineering challenges and solutions.', category: 'Engineering', date: 'Jan 22, 2024', readTime: '8 min', author: 'Engineering' },
    { title: 'Building a Culture of Innovation', excerpt: 'What we have learned from scaling to 100+ employees.', category: 'Company', date: 'Jan 15, 2024', readTime: '5 min', author: 'Leadership' },
    { title: 'The Future of Technology Consulting', excerpt: 'Where we see the industry heading and how we are preparing.', category: 'Industry', date: 'Jan 10, 2024', readTime: '6 min', author: 'Strategy' },
];

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <nav className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-slate-950/50">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-bold text-white">Nordic Sphere Solution</span>
                    </Link>
                </div>
            </nav>

            <section className="pt-24 pb-16 text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6"><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Blog</span></h1>
                <p className="text-white/60 text-xl max-w-2xl mx-auto">News, insights, and updates from the Nordic Sphere Solution team</p>
            </section>

            <section className="max-w-4xl mx-auto px-4 pb-20">
                <div className="space-y-6">
                    {POSTS.map(post => (
                        <article key={post.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 transition-all group">
                            <div className="flex items-center gap-4 text-sm text-white/60 mb-3">
                                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full">{post.category}</span>
                                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{post.date}</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.readTime}</span>
                                <span className="flex items-center gap-1"><User className="w-4 h-4" />{post.author}</span>
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{post.title}</h2>
                            <p className="text-white/60 mb-4">{post.excerpt}</p>
                            <Link href="#" className="inline-flex items-center gap-2 text-blue-400 font-semibold hover:gap-3 transition-all">
                                Read Article <ArrowRight className="w-4 h-4" />
                            </Link>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}