import { Sparkles, Zap, Shield, Rocket, Check, ArrowRight, Star, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Section from '@/components/Section';
import Grid from '@/components/Grid';

export default function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            {/* Navigation */}
            <nav className="relative z-50 border-b border-white/5 backdrop-blur-xl bg-slate-950/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">Nordic Sphere Solution</span>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            <Link href="/features" className="text-white/70 hover:text-white transition-colors">Features</Link>
                            <Link href="/pricing" className="text-white/70 hover:text-white transition-colors">Pricing</Link>
                            <Link href="/about" className="text-white/70 hover:text-white transition-colors">About</Link>
                            <Link href="/contact" className="text-white/70 hover:text-white transition-colors">Contact</Link>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="text-white/70 hover:text-white transition-colors">Sign In</button>
                            <Button variant="primary" size="sm">Get Started</Button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <Section className="relative pt-20 pb-32">
                <div className="max-w-6xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full mb-8 animate-fade-in">
                        <Sparkles className="w-4 h-4 text-blue-400" />
                        <span className="text-blue-400 text-sm font-medium">Technology Consulting</span>
                        <span className="text-white/40">•</span>
                        <span className="text-purple-400 text-sm">Powered by AI</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 leading-tight animate-fade-in-up">
                        Nordic Sphere Solution
                    </h1>
                    
                    {/* Subheadline */}
                    <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Innovative Nordic Tech Solutions
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <Button variant="primary" size="lg" className="min-w-[200px]">
                            <Rocket className="w-5 h-5 mr-2" />
                            Start Free Trial
                        </Button>
                        <Button variant="outline" size="lg" className="min-w-[200px]">
                            <Star className="w-5 h-5 mr-2" />
                            Watch Demo
                        </Button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex items-center justify-center gap-8 flex-wrap text-white/50 text-sm animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-green-400" />
                            <span>No credit card required</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-green-400" />
                            <span>14-day free trial</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-green-400" />
                            <span>Cancel anytime</span>
                        </div>
                    </div>
                </div>

                {/* Hero Visual - Glassmorphic Card */}
                <div className="max-w-5xl mx-auto mt-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl" />
                        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                            <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center">
                                <div className="text-center">
                                    <Zap className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                                    <p className="text-white/60">Product Demo Placeholder</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Features Section */}
            <Section background="subtle" id="features">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Powerful Features
                    </h2>
                    <p className="text-white/60 text-lg max-w-2xl mx-auto">
                        Everything you need to innovative nordic tech solutions
                    </p>
                </div>

                <Grid cols={3} gap="lg">
                    {[
                        { icon: Zap, title: 'Lightning Fast', desc: 'Optimized performance for the best user experience' },
                        { icon: Shield, title: 'Enterprise Security', desc: 'Bank-level security to keep your data safe' },
                        { icon: TrendingUp, title: 'Scalable', desc: 'Grows with your business from startup to enterprise' },
                        { icon: Rocket, title: 'Easy Integration', desc: 'Seamlessly integrates with your existing tools' },
                        { icon: Star, title: '24/7 Support', desc: 'Round-the-clock expert support when you need it' },
                        { icon: Sparkles, title: 'AI-Powered', desc: 'Cutting-edge AI technology for smarter decisions' },
                    ].map((feature, i) => (
                        <Card 
                            key={i} 
                            variant="glass" 
                            hover 
                            className="group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/30 group-hover:scale-110 transition-all">
                                <feature.icon className="w-7 h-7 text-blue-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{feature.desc}</p>
                        </Card>
                    ))}
                </Grid>
            </Section>

            
            {/* Services Section */}
            <Section id="services">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Our Services
                    </h2>
                    <p className="text-white/60 text-lg max-w-2xl mx-auto">
                        Comprehensive solutions tailored to your needs
                    </p>
                </div>

                <Grid cols={3} gap="lg">
                    
                    <Card variant="bordered" hover className="group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Check className="w-6 h-6 text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-white mb-2">IT Consulting</h3>
                                <p className="text-white/60 text-sm">Professional it consulting services delivered with excellence and attention to detail</p>
                            </div>
                        </div>
                    </Card>
                    
                    <Card variant="bordered" hover className="group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Check className="w-6 h-6 text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-white mb-2">Software Development</h3>
                                <p className="text-white/60 text-sm">Professional software development services delivered with excellence and attention to detail</p>
                            </div>
                        </div>
                    </Card>
                    
                    <Card variant="bordered" hover className="group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Check className="w-6 h-6 text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-white mb-2">Cloud Solutions</h3>
                                <p className="text-white/60 text-sm">Professional cloud solutions services delivered with excellence and attention to detail</p>
                            </div>
                        </div>
                    </Card>
                    
                </Grid>
            </Section>
            

            {/* Stats Section */}
            <Section background="gradient" className="text-center">
                <div className="grid md:grid-cols-4 gap-8">
                    {[
                        { value: '10K+', label: 'Active Users' },
                        { value: '99.9%', label: 'Uptime' },
                        { value: '50M+', label: 'API Calls/Month' },
                        { value: '24/7', label: 'Support' },
                    ].map((stat, i) => (
                        <div key={i} className="group">
                            <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2 group-hover:scale-110 transition-transform">
                                {stat.value}
                            </div>
                            <div className="text-white/60">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* CTA Section */}
            <Section className="text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Ready to get started?
                    </h2>
                    <p className="text-white/60 text-lg mb-10">
                        Join thousands of companies already using Nordic Sphere Solution
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button variant="primary" size="lg" className="min-w-[250px]">
                            Start Free Trial
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                        <Button variant="secondary" size="lg" className="min-w-[250px]">
                            Contact Sales
                        </Button>
                    </div>
                </div>
            </Section>

            {/* Footer */}
            <footer className="relative border-t border-white/10 bg-slate-950/50 backdrop-blur-xl mt-20">
                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-lg font-bold text-white">Nordic Sphere Solution</span>
                            </div>
                            <p className="text-white/60 text-sm">Innovative Nordic Tech Solutions</p>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Product</h4>
                            <ul className="space-y-2 text-white/60 text-sm">
                                <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
                                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                                <li><Link href="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Company</h4>
                            <ul className="space-y-2 text-white/60 text-sm">
                                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-white/60 text-sm">
                                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                                <li><Link href="/terms" className="hover:text-white transition-colors">Terms</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-white/10 text-center text-white/40 text-sm">
                        © {new Date().getFullYear()} Nordic Sphere Solution. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
