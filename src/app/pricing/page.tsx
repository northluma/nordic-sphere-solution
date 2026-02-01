'use client';
import { Check, Sparkles, ArrowRight, Zap, Shield, Users } from 'lucide-react';
import Link from 'next/link';

const PLANS = [
    { name: 'Starter', price: 29, desc: 'For individuals and small teams', features: ['Up to 5 users', '10GB storage', 'Basic analytics', 'Email support', 'API access'], popular: false },
    { name: 'Pro', price: 99, desc: 'Best for growing businesses', features: ['Unlimited users', '100GB storage', 'Advanced analytics', 'Priority support', 'Custom integrations', 'SSO'], popular: true },
    { name: 'Enterprise', price: 'Custom', desc: 'For large organizations', features: ['Everything in Pro', 'Dedicated account manager', 'Custom SLA', 'On-premise option', 'Advanced security', 'Custom training'], popular: false },
];

export default function PricingPage() {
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
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Simple, transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">pricing</span></h1>
                <p className="text-white/60 text-xl max-w-2xl mx-auto">Choose the plan that works for your team</p>
            </section>

            <section className="max-w-5xl mx-auto px-4 pb-20">
                <div className="grid md:grid-cols-3 gap-8">
                    {PLANS.map(plan => (
                        <div key={plan.name} className={`relative bg-white/5 backdrop-blur-xl border rounded-2xl p-8 ${plan.popular ? 'border-blue-500 scale-105' : 'border-white/10'}`}>
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full text-white text-sm font-medium">
                                    Most Popular
                                </div>
                            )}
                            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                            <p className="text-white/60 text-sm mb-4">{plan.desc}</p>
                            <div className="mb-6">
                                {typeof plan.price === 'number' ? (
                                    <><span className="text-4xl font-bold text-white">${plan.price}</span><span className="text-white/40 text-sm">/month</span></>
                                ) : (
                                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                                )}
                            </div>
                            <ul className="space-y-3 mb-8">
                                {plan.features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                                        <Check className="w-4 h-4 text-blue-400" />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <button className={`w-full py-3 rounded-xl font-semibold transition-all ${plan.popular ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                                {typeof plan.price === 'number' ? 'Start Free Trial' : 'Contact Sales'}
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}