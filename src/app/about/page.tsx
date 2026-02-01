import { Users, Target, Heart, Award } from 'lucide-react';
import Section from '@/components/Section';
import Card from '@/components/Card';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <Section className="pt-32 text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                    About Nordic Sphere Solution
                </h1>
                <p className="text-white/60 text-xl max-w-3xl mx-auto">
                    Innovative Nordic Tech Solutions
                </p>
            </Section>

            <Section>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
                        <p className="text-white/70 leading-relaxed mb-4">
                            Nordic Sphere Solution was founded with a mission to revolutionize the Technology Consulting industry through innovation and customer-centric solutions.
                        </p>
                        <p className="text-white/70 leading-relaxed">
                            Today, we serve thousands of customers worldwide, helping them achieve their goals with cutting-edge technology and unparalleled support.
                        </p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 aspect-square flex items-center justify-center">
                        <p className="text-white/40 text-center">Company Image Placeholder</p>
                    </div>
                </div>
            </Section>

            <Section background="subtle">
                <h2 className="text-3xl font-bold text-white mb-12 text-center">Our Values</h2>
                <div className="grid md:grid-cols-4 gap-6">
                    {[
                        { icon: Users, title: 'Customer First', desc: 'Your success is our success' },
                        { icon: Target, title: 'Innovation', desc: 'Always pushing boundaries' },
                        { icon: Heart, title: 'Integrity', desc: 'Honest and transparent always' },
                        { icon: Award, title: 'Excellence', desc: 'Committed to quality' },
                    ].map((value, i) => (
                        <Card key={i} variant="glass" className="text-center">
                            <value.icon className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                            <p className="text-white/60 text-sm">{value.desc}</p>
                        </Card>
                    ))}
                </div>
            </Section>
        </div>
    );
}
