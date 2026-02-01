'use client';
import { Sparkles, Briefcase, MapPin, Clock, ArrowRight, Heart, Zap, Users, Globe } from 'lucide-react';
import Link from 'next/link';

const JOBS = [
    { title: 'Senior Full-Stack Engineer', team: 'Engineering', location: 'Remote', type: 'Full-time' },
    { title: 'Product Designer', team: 'Design', location: 'San Francisco', type: 'Full-time' },
    { title: 'DevOps Engineer', team: 'Infrastructure', location: 'Remote', type: 'Full-time' },
    { title: 'Customer Success Manager', team: 'Customer Success', location: 'New York', type: 'Full-time' },
    { title: 'Marketing Lead', team: 'Marketing', location: 'Remote', type: 'Full-time' },
];

const PERKS = [
    { icon: Heart, title: 'Health & Wellness', desc: 'Premium health, dental, and vision coverage' },
    { icon: Zap, title: 'Equity', desc: 'Competitive equity packages for all employees' },
    { icon: Globe, title: 'Remote First', desc: 'Work from anywhere in the world' },
    { icon: Users, title: 'Team Retreats', desc: 'Annual team gatherings in amazing locations' },
];

export default function CareersPage() {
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
                    <Briefcase className="w-4 h-4 text-blue-400" />
                    <span className="text-blue-400 text-sm">We're Hiring!</span>
                </span>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Nordic Sphere Solution</span></h1>
                <p className="text-white/60 text-xl max-w-2xl mx-auto">Help us build the future of Technology Consulting</p>
            </section>

            <section className="max-w-4xl mx-auto px-4 pb-12">
                <h2 className="text-2xl font-bold text-white mb-6">Why Join Us?</h2>
                <div className="grid md:grid-cols-4 gap-4">
                    {PERKS.map(perk => (
                        <div key={perk.title} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                            <perk.icon className="w-10 h-10 text-blue-400 mx-auto mb-3" />
                            <h3 className="font-bold text-white mb-1">{perk.title}</h3>
                            <p className="text-white/60 text-sm">{perk.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-4 pb-20">
                <h2 className="text-2xl font-bold text-white mb-6">Open Positions</h2>
                <div className="space-y-4">
                    {JOBS.map(job => (
                        <div key={job.title} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-blue-500/50 transition-all group flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{job.title}</h3>
                                <div className="flex items-center gap-4 text-sm text-white/60 mt-2">
                                    <span>{job.team}</span>
                                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{job.type}</span>
                                </div>
                            </div>
                            <Link href="#" className="px-6 py-2 bg-blue-500/20 text-blue-400 rounded-lg font-medium hover:bg-blue-500 hover:text-white transition-all flex items-center gap-2">
                                Apply <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}