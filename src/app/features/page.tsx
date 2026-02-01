import { Zap, Shield, TrendingUp, Cpu, Globe, Lock, Code, Database } from 'lucide-react';
import Section from '@/components/Section';
import Card from '@/components/Card';
import Grid from '@/components/Grid';
import Button from '@/components/Button';

export default function FeaturesPage() {
    const featureCategories = [
        {
            category: 'Core Platform',
            features: [
                { icon: Zap, name: 'Lightning Performance', desc: 'Optimized for speed with sub-100ms response times' },
                { icon: Shield, name: 'Enterprise Security', desc: 'SOC 2 Type II certified with end-to-end encryption' },
                { icon: TrendingUp, name: 'Auto-Scaling', desc: 'Automatically scales to meet demand without manual intervention' },
                { icon: Cpu, name: 'AI-Powered Insights', desc: 'Machine learning algorithms provide actionable recommendations' },
            ]
        },
        {
            category: 'Integration & API',
            features: [
                { icon: Code, name: 'RESTful API', desc: 'Comprehensive API with detailed documentation and SDKs' },
                { icon: Database, name: 'Data Sync', desc: 'Real-time data synchronization across all platforms' },
                { icon: Globe, name: 'Global CDN', desc: 'Distributed globally for minimal latency worldwide' },
                { icon: Lock, name: 'SSO Integration', desc: 'Single sign-on support for enterprise authentication' },
            ]
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <Section className="pt-32 text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                    Features that <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Empower</span>
                </h1>
                <p className="text-white/60 text-xl max-w-3xl mx-auto">
                    Everything you need to build, scale, and succeed
                </p>
            </Section>

            {featureCategories.map((category, i) => (
                <Section key={i} background={i % 2 === 0 ? 'transparent' : 'subtle'}>
                    <h2 className="text-3xl font-bold text-white mb-8">{category.category}</h2>
                    <Grid cols={2} gap="lg">
                        {category.features.map((feature, j) => (
                            <Card key={j} variant="glass" hover>
                                <feature.icon className="w-12 h-12 text-blue-400 mb-4" />
                                <h3 className="text-2xl font-bold text-white mb-3">{feature.name}</h3>
                                <p className="text-white/60">{feature.desc}</p>
                            </Card>
                        ))}
                    </Grid>
                </Section>
            ))}

            <Section className="text-center">
                <Button variant="primary" size="lg">
                    Get Started Today
                </Button>
            </Section>
        </div>
    );
}
