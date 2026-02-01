'use client';
import { Sparkles, Plug, ArrowRight, Check, Zap } from 'lucide-react';
import Link from 'next/link';

const INTEGRATIONS = [
    { name: 'Slack', category: 'Communication', desc: 'Get notifications and updates directly in Slack' },
    { name: 'GitHub', category: 'Developer', desc: 'Sync commits and pull requests automatically' },
    { name: 'Stripe', category: 'Payments', desc: 'Process payments and manage subscriptions' },
    { name: 'Salesforce', category: 'CRM', desc: 'Sync customer data and pipeline information' },
    { name: 'Zapier', category: 'Automation', desc: 'Connect to 3000+ apps with triggers and actions' },
    { name: 'Google Workspace', category: 'Productivity', desc: 'Sync with Gmail, Calendar, and Drive' },
    { name: 'Jira', category: 'Project Management', desc: 'Create and track issues seamlessly' },
    { name: 'HubSpot', category: 'Marketing', desc: 'Sync leads and marketing campaigns' },
];

export default function IntegrationsPage() {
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
                <span className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full mb-6">
                    <Plug className="w-4 h-4 text-blue-400" />
                    <span className="text-blue-400 text-sm">50+ Integrations</span>
                </span>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6"><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Integrations</span></h1>
                <p className="text-white/60 text-xl max-w-2xl mx-auto">Connect Nordic Sphere Solution with your favorite tools</p>
            </section>

            <section className="max-w-5xl mx-auto px-4 pb-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {INTEGRATIONS.map(int => (
                        <div key={int.name} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-blue-500/50 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                                <Zap className="w-6 h-6 text-blue-400" />
                            </div>
                            <span className="text-blue-400 text-xs uppercase tracking-wider">{int.category}</span>
                            <h3 className="text-lg font-bold text-white mb-2">{int.name}</h3>
                            <p className="text-white/60 text-sm">{int.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}