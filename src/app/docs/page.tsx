'use client';
import { Sparkles, Book, Code, Zap, Settings, ArrowRight, Search, Terminal, FileText } from 'lucide-react';
import Link from 'next/link';

const DOCS = [
    { icon: Zap, title: 'Getting Started', desc: 'Quick setup guide to get running in minutes', link: '/docs/quickstart' },
    { icon: Code, title: 'API Reference', desc: 'Complete API documentation with examples', link: '/docs/api' },
    { icon: Settings, title: 'Configuration', desc: 'Advanced configuration options', link: '/docs/config' },
    { icon: Terminal, title: 'CLI Guide', desc: 'Command line interface documentation', link: '/docs/cli' },
    { icon: FileText, title: 'Tutorials', desc: 'Step-by-step tutorials for common use cases', link: '/docs/tutorials' },
    { icon: Book, title: 'Best Practices', desc: 'Recommended patterns and architecture', link: '/docs/best-practices' },
];

export default function DocsPage() {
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
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6"><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Documentation</span></h1>
                <p className="text-white/60 text-xl max-w-2xl mx-auto mb-8">Everything you need to build with Nordic Sphere Solution</p>
                <div className="max-w-xl mx-auto relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input type="text" placeholder="Search documentation..." className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500/50" />
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-4 pb-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {DOCS.map(doc => (
                        <Link key={doc.title} href={doc.link} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-blue-500/50 transition-all group">
                            <doc.icon className="w-10 h-10 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-white mb-2">{doc.title}</h3>
                            <p className="text-white/60 text-sm mb-4">{doc.desc}</p>
                            <span className="inline-flex items-center gap-2 text-blue-400 text-sm font-medium group-hover:gap-3 transition-all">
                                Read more <ArrowRight className="w-4 h-4" />
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}