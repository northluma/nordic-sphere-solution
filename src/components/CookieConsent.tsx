'use client';

import { useState, useEffect } from 'react';
import { X, Shield } from 'lucide-react';
import Button from './Button';

export default function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            setShowBanner(true);
        }
    }, []);

    const acceptAll = () => {
        localStorage.setItem('cookieConsent', JSON.stringify({
            essential: true,
            analytics: true,
            marketing: true,
        }));
        setShowBanner(false);
    };

    const acceptEssential = () => {
        localStorage.setItem('cookieConsent', JSON.stringify({
            essential: true,
            analytics: false,
            marketing: false,
        }));
        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
            <div className="max-w-6xl mx-auto bg-slate-900/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl">
                <div className="p-6 md:p-8">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                <Shield className="w-6 h-6 text-blue-400" />
                            </div>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-white mb-2">
                                We value your privacy
                            </h3>
                            <p className="text-white/70 text-sm mb-4">
                                We use cookies to enhance your browsing experience, serve personalized content, 
                                and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                            </p>
                            
                            {showDetails && (
                                <div className="bg-black/30 rounded-lg p-4 mb-4 space-y-3 text-sm">
                                    <div>
                                        <p className="text-white font-semibold">Essential Cookies (Always Active)</p>
                                        <p className="text-white/60">Required for the website to function properly.</p>
                                    </div>
                                    <div>
                                        <p className="text-white font-semibold">Analytics Cookies</p>
                                        <p className="text-white/60">Help us understand how visitors use our website.</p>
                                    </div>
                                    <div>
                                        <p className="text-white font-semibold">Marketing Cookies</p>
                                        <p className="text-white/60">Used to deliver relevant advertisements.</p>
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button 
                                    variant="primary" 
                                    size="md"
                                    onClick={acceptAll}
                                >
                                    Accept All
                                </Button>
                                <Button 
                                    variant="secondary" 
                                    size="md"
                                    onClick={acceptEssential}
                                >
                                    Essential Only
                                </Button>
                                <button
                                    onClick={() => setShowDetails(!showDetails)}
                                    className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
                                >
                                    {showDetails ? 'Hide Details' : 'Show Details'}
                                </button>
                                <a 
                                    href="/cookies" 
                                    className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
                                >
                                    Cookie Policy
                                </a>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowBanner(false)}
                            className="flex-shrink-0 text-white/50 hover:text-white transition-colors"
                            aria-label="Close"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
