import  { useState } from 'react';
import Section from '@/components/Section';
import Container from '@/components/Container';
import Button from '@/components/Button';

export default function CookiePolicyPage() {
    const [preferences, setPreferences] = useState({
        essential: true, // Always required
        analytics: false,
        marketing: false,
    });

    const saveCookiePreferences = () => {
        localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
        alert('Cookie preferences saved!');
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <Section className="pt-32 pb-16">
                <Container size="md">
                    <div className="prose prose-invert max-w-none">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Cookie Policy</h1>
                        <p className="text-white/60 text-lg mb-8">Last updated: {new Date().toLocaleDateString()}</p>

                        <div className="space-y-8 text-white/80">
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">What Are Cookies?</h2>
                                <p>
                                    Cookies are small text files stored on your device when you visit websites. They help us provide 
                                    you with a better experience by remembering your preferences and understanding how you use our site.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Types of Cookies We Use</h2>
                                
                                <div className="space-y-6">
                                    <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                                        <h3 className="text-xl font-semibold text-white mb-3">Essential Cookies (Required)</h3>
                                        <p className="mb-3">
                                            These cookies are necessary for the website to function and cannot be disabled.
                                        </p>
                                        <ul className="list-disc list-inside space-y-1 text-sm">
                                            <li>Session management and authentication</li>
                                            <li>Security and fraud prevention</li>
                                            <li>Load balancing</li>
                                        </ul>
                                    </div>

                                    <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                                        <h3 className="text-xl font-semibold text-white mb-3">Analytics Cookies (Optional)</h3>
                                        <p className="mb-3">
                                            Help us understand how visitors interact with our website.
                                        </p>
                                        <ul className="list-disc list-inside space-y-1 text-sm">
                                            <li>Google Analytics - Usage statistics</li>
                                            <li>Hotjar - User behavior analysis</li>
                                            <li>Internal analytics - Performance metrics</li>
                                        </ul>
                                    </div>

                                    <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                                        <h3 className="text-xl font-semibold text-white mb-3">Marketing Cookies (Optional)</h3>
                                        <p className="mb-3">
                                            Used to deliver relevant advertisements and measure campaign effectiveness.
                                        </p>
                                        <ul className="list-disc list-inside space-y-1 text-sm">
                                            <li>Google Ads - Advertising personalization</li>
                                            <li>Facebook Pixel - Social media advertising</li>
                                            <li>LinkedIn Insight Tag - B2B marketing</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Manage Your Cookie Preferences</h2>
                                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6 not-prose">
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-semibold text-white">Essential Cookies</p>
                                                <p className="text-sm text-white/60">Required for site functionality</p>
                                            </div>
                                            <div className="text-white/60">Always Active</div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-semibold text-white">Analytics Cookies</p>
                                                <p className="text-sm text-white/60">Help us improve our services</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={preferences.analytics}
                                                    onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                            </label>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-semibold text-white">Marketing Cookies</p>
                                                <p className="text-sm text-white/60">Personalized advertising</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={preferences.marketing}
                                                    onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                            </label>
                                        </div>

                                        <Button variant="primary" onClick={saveCookiePreferences} className="w-full mt-4">
                                            Save Preferences
                                        </Button>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">How to Control Cookies</h2>
                                <p className="mb-3">You can control and manage cookies in several ways:</p>
                                <ul className="list-disc list-inside space-y-2">
                                    <li><strong>Browser Settings</strong>: Most browsers allow you to block or delete cookies</li>
                                    <li><strong>Opt-Out Tools</strong>: Use industry opt-out tools like NAI or DAA</li>
                                    <li><strong>Do Not Track</strong>: Enable "Do Not Track" in your browser</li>
                                    <li><strong>Ad Blockers</strong>: Use browser extensions to block tracking</li>
                                </ul>
                                <p className="mt-4 text-sm">
                                    Note: Blocking certain cookies may impact website functionality.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Third-Party Cookies</h2>
                                <p>
                                    We use services from trusted third parties that may set their own cookies. These include:
                                </p>
                                <ul className="list-disc list-inside space-y-2 mt-3">
                                    <li>Google Analytics (analytics)</li>
                                    <li>Stripe (payment processing)</li>
                                    <li>Cloudflare (security and performance)</li>
                                    <li>Social media platforms (sharing features)</li>
                                </ul>
                                <p className="mt-3">
                                    Please review the privacy policies of these third parties for more information about their cookies.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Updates to This Policy</h2>
                                <p>
                                    We may update this Cookie Policy from time to time. Changes will be posted on this page with 
                                    an updated revision date.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
                                <p>
                                    If you have questions about our use of cookies, please contact us at: {businessEmail}
                                </p>
                            </section>
                        </div>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
