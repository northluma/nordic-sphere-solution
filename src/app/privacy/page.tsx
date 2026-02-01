import Section from '@/components/Section';
import Container from '@/components/Container';

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <Section className="pt-32 pb-16">
                <Container size="md">
                    <div className="prose prose-invert max-w-none">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
                        <p className="text-white/60 text-lg mb-8">Last updated: {new Date().toLocaleDateString()}</p>

                        <div className="space-y-8 text-white/80">
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Introduction</h2>
                                <p>
                                    Nordic Sphere Solution ("we", "our", or "us") is committed to protecting your privacy. 
                                    This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                                    information when you use our services.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
                                <h3 className="text-xl font-semibold text-white mb-3">Personal Information</h3>
                                <ul className="list-disc list-inside space-y-2 mb-4">
                                    <li>Name and contact information (email, phone number)</li>
                                    <li>Account credentials</li>
                                    <li>Payment information (processed securely through third-party processors)</li>
                                    <li>Communication preferences</li>
                                </ul>

                                <h3 className="text-xl font-semibold text-white mb-3">Automatically Collected Information</h3>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>IP address and location data</li>
                                    <li>Browser type and version</li>
                                    <li>Device information</li>
                                    <li>Usage data and analytics</li>
                                    <li>Cookies and similar technologies</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>Provide, maintain, and improve our services</li>
                                    <li>Process transactions and send related information</li>
                                    <li>Send administrative and promotional communications</li>
                                    <li>Respond to inquiries and customer support requests</li>
                                    <li>Monitor and analyze usage patterns</li>
                                    <li>Detect and prevent fraud and security issues</li>
                                    <li>Comply with legal obligations</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Data Sharing and Disclosure</h2>
                                <p className="mb-4">We may share your information with:</p>
                                <ul className="list-disc list-inside space-y-2">
                                    <li><strong>Service Providers</strong>: Third parties who perform services on our behalf</li>
                                    <li><strong>Business Transfers</strong>: In connection with mergers, acquisitions, or asset sales</li>
                                    <li><strong>Legal Requirements</strong>: When required by law or to protect our rights</li>
                                    <li><strong>With Your Consent</strong>: When you explicitly agree to sharing</li>
                                </ul>
                                <p className="mt-4"><strong>We do not sell your personal information to third parties.</strong></p>
                            </section>

                            
                            
## Privacy Rights (US Users)

### California (CCPA/CPRA)
If you are a California resident, you have the right to:
- Know what personal information is collected
- Know if personal information is sold or shared
- Say no to the sale of personal information
- Access your personal information
- Request deletion of personal information
- Equal service and price

**Do Not Sell My Personal Information**: We do not sell personal information.

### Virginia (VCDPA), Colorado (CPA), Connecticut (CTDPA)
Residents of these states have similar rights including:
- Right to access, correct, and delete personal data
- Right to opt-out of targeted advertising
- Right to opt-out of profiling
    
                            
## Privacy Rights (Canadian Users - PIPEDA)

Under Canada's Personal Information Protection and Electronic Documents Act (PIPEDA):
- We obtain consent before collecting personal information
- You can withdraw consent at any time
- You have the right to access and correct your information
- We limit collection to what's necessary
- We retain data only as long as needed

**Privacy Commissioner of Canada**: You may file a complaint with the Office of the Privacy Commissioner if you believe your privacy rights have been violated.
    
                            
## Privacy Rights (Asian Users)

### Singapore (PDPA)
- Right to access and correct personal data
- Right to withdraw consent
- Organizations must appoint a Data Protection Officer

### Japan (APPI)
- Right to disclosure, correction, and deletion
- Restrictions on third-party data provision

### South Korea (PIPA)
- Right to access, correct, and delete personal data
- Must obtain explicit consent before collection
    

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Data Security</h2>
                                <p>
                                    We implement industry-standard security measures including:
                                </p>
                                <ul className="list-disc list-inside space-y-2 mt-3">
                                    <li>Encryption of data in transit and at rest (TLS/SSL, AES-256)</li>
                                    <li>Regular security audits and penetration testing</li>
                                    <li>Access controls and authentication requirements</li>
                                    <li>Employee training on data protection</li>
                                    <li>Incident response procedures</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Data Retention</h2>
                                <p>
                                    We retain your personal information only for as long as necessary to fulfill the purposes 
                                    outlined in this policy, unless a longer retention period is required by law. When data is 
                                    no longer needed, we securely delete or anonymize it.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Cookies and Tracking</h2>
                                <p className="mb-3">We use cookies and similar technologies for:</p>
                                <ul className="list-disc list-inside space-y-2">
                                    <li><strong>Essential Cookies</strong>: Required for site functionality</li>
                                    <li><strong>Analytics Cookies</strong>: Help us understand usage patterns</li>
                                    <li><strong>Preference Cookies</strong>: Remember your settings</li>
                                    <li><strong>Marketing Cookies</strong>: Deliver relevant advertisements (with consent)</li>
                                </ul>
                                <p className="mt-3">
                                    You can control cookies through your browser settings. See our{' '}
                                    <a href="/cookies" className="text-blue-400 hover:text-blue-300">Cookie Policy</a> for details.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">International Data Transfers</h2>
                                <p>
                                    Your information may be transferred to and processed in countries other than your own. 
                                    We ensure appropriate safeguards are in place through:
                                </p>
                                <ul className="list-disc list-inside space-y-2 mt-3">
                                    <li>EU-US Data Privacy Framework compliance</li>
                                    <li>Standard Contractual Clauses</li>
                                    <li>Adequacy decisions by relevant authorities</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Children's Privacy</h2>
                                <p>
                                    Our services are not intended for individuals under 18 (or under 16 in the EU). 
                                    We do not knowingly collect personal information from children. If we discover we have 
                                    collected such information, we will delete it immediately.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Changes to This Policy</h2>
                                <p>
                                    We may update this Privacy Policy from time to time. We will notify you of significant 
                                    changes by email or through a notice on our website. Continued use of our services after 
                                    changes constitutes acceptance of the updated policy.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
                                <p className="mb-3">
                                    If you have questions about this Privacy Policy or wish to exercise your privacy rights, 
                                    please contact us:
                                </p>
                                <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                                    <p><strong>Email</strong>: {businessEmail}</p>
                                    
                                    
                                </div>
                            </section>
                        </div>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
