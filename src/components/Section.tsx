'use client';

import { ReactNode } from 'react';

interface SectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
    background?: 'transparent' | 'subtle' | 'gradient';
}

export default function Section({ 
    children, 
    className = '', 
    id,
    background = 'transparent' 
}: SectionProps) {
    const backgroundClasses = {
        transparent: '',
        subtle: 'bg-white/5',
        gradient: 'bg-gradient-to-b from-transparent via-white/5 to-transparent',
    };
    
    return (
        <section 
            id={id}
            className={`py-16 md:py-24 px-4 ${backgroundClasses[background]} ${className}`}
        >
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
        </section>
    );
}
