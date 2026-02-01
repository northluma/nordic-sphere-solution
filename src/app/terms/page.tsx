import Section from '@/components/Section';
import Container from '@/components/Container';

export default function TermsOfServicePage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <Section className="pt-32 pb-16">
                <Container size="md">
                    <div className="prose prose-invert max-w-none">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Terms of Service</h1>
                        <p className="text-white/60 text-lg mb-8">Last updated: {new Date().toLocaleDateString()}</p>

                        <div className="space-y-8 text-white/80">
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                                <p>
                                    By accessing or using Nordic Sphere Solution's services, you agree to be bound by these Terms of Service. 
                                    If you do not agree, do not use our services.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">2. Description of Service</h2>
                                <p className="mb-3">
                                    Nordic Sphere Solution provides [description of services]. We reserve the right to modify, 
                                    suspend, or discontinue any aspect of our service at any time.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">3. User Account and Registration</h2>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>You must provide accurate and complete information during registration</li>
                                    <li>You are responsible for maintaining the confidentiality of your account</li>
                                    <li>You must be at least 18 years old (or 16 in the EU with parental consent)</li>
                                    <li>One person or entity may not maintain multiple accounts</li>
                                    <li>You are responsible for all activity under your account</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">4. Acceptable Use Policy</h2>
                                <p className="mb-3">You agree NOT to:</p>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>Violate any laws or regulations</li>
                                    <li>Infringe on intellectual property rights</li>
                                    <li>Upload malicious code or conduct security attacks</li>
                                    <li>Engage in spam, harassment, or abusive behavior</li>
                                    <li>Attempt to reverse engineer our services</li>
                                    <li>Use our services for unauthorized commercial purposes</li>
                                    <li>Impersonate others or provide false information</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">5. Payment Terms</h2>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>Fees are charged as described in your subscription plan</li>
                                    <li>All fees are non-refundable unless otherwise stated</li>
                                    <li>We reserve the right to change pricing with 30 days notice</li>
                                    <li>Failure to pay may result in service suspension</li>
                                    <li>Auto-renewal can be cancelled from your account settings</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">6. Intellectual Property</h2>
                                <p className="mb-3">
                                    All content, features, and functionality are owned by Nordic Sphere Solution and are protected by 
                                    international copyright, trademark, and other intellectual property laws.
                                </p>
                                <p>
                                    You retain ownership of content you create using our services. By using our services, you grant 
                                    us a license to host, store, and display your content as necessary to provide the service.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">7. Data and Privacy</h2>
                                <p>
                                    Your use of our services is also governed by our{' '}
                                    <a href="/privacy" className="text-blue-400 hover:text-blue-300">Privacy Policy</a>. 
                                    We collect and process data in accordance with applicable privacy laws including GDPR, CCPA, 
                                    and other regional regulations.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">8. Disclaimers</h2>
                                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6 mb-4">
                                    <p className="font-semibold mb-2">IMPORTANT LEGAL NOTICE:</p>
                                    <p>
                                        OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, 
                                        EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, 
                                        FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                                    </p>
                                </div>
                                <p>
                                    We do not guarantee that our services will be uninterrupted, secure, or error-free. 
                                    You use our services at your own risk.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">9. Limitation of Liability</h2>
                                <p>
                                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, NORDIC SPHERE SOLUTION SHALL NOT BE LIABLE FOR 
                                    ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS 
                                    OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR 
                                    OTHER INTANGIBLE LOSSES.
                                </p>
                                <p className="mt-3">
                                    Our total liability shall not exceed the amount you paid us in the 12 months preceding the claim.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">10. Indemnification</h2>
                                <p>
                                    You agree to indemnify and hold harmless Nordic Sphere Solution from any claims, losses, damages, 
                                    liabilities, and expenses arising from your use of our services or violation of these terms.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">11. Termination</h2>
                                <p className="mb-3">
                                    We may terminate or suspend your account and access to our services immediately, without prior 
                                    notice, for any breach of these Terms.
                                </p>
                                <p>
                                    You may terminate your account at any time through your account settings. Upon termination, 
                                    your right to use our services will immediately cease.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">12. Dispute Resolution</h2>
                                
                                <p>
                                    For disputes not resolved through customer support, we encourage resolution through mediation 
                                    before pursuing arbitration or litigation.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">13. Governing Law</h2>
                                <p>
                                    These terms are governed by the laws of our primary jurisdiction.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">14. Changes to Terms</h2>
                                <p>
                                    We reserve the right to modify these terms at any time. We will provide notice of material changes 
                                    via email or through our service. Continued use after changes constitutes acceptance.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">15. Contact Information</h2>
                                <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                                    <p><strong>Email</strong>: contact@nordic sphere solution.com</p>
                                    
                                    <p className="mt-4 text-sm text-white/60">
                                        For legal notices, please use certified mail to the address above.
                                    </p>
                                </div>
                            </section>
                        </div>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
