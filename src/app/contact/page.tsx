import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Section from '@/components/Section';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <Section className="pt-32 text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                    Get in Touch
                </h1>
                <p className="text-white/60 text-xl max-w-3xl mx-auto">
                    Have questions? We'd love to hear from you.
                </p>
            </Section>

            <Section>
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <Card variant="glass">
                        <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-white/70 text-sm mb-2">Name</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50"
                                    placeholder="Your name"
                                />
                            </div>
                            <div>
                                <label className="block text-white/70 text-sm mb-2">Email</label>
                                <input 
                                    type="email" 
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-white/70 text-sm mb-2">Message</label>
                                <textarea 
                                    rows={6}
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 resize-none"
                                    placeholder="How can we help?"
                                />
                            </div>
                            <Button variant="primary" size="lg" className="w-full">
                                <Send className="w-5 h-5 mr-2" />
                                Send Message
                            </Button>
                        </form>
                    </Card>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <Card variant="bordered">
                            <Mail className="w-10 h-10 text-blue-400 mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                            <p className="text-white/60">contact@nordic sphere solution.com</p>
                        </Card>
                        <Card variant="bordered">
                            <Phone className="w-10 h-10 text-blue-400 mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                            <p className="text-white/60">+1 (555) 123-4567</p>
                        </Card>
                        <Card variant="bordered">
                            <MapPin className="w-10 h-10 text-blue-400 mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">Office</h3>
                            <p className="text-white/60">123 Tech Street<br />San Francisco, CA 94105</p>
                        </Card>
                    </div>
                </div>
            </Section>
        </div>
    );
}
