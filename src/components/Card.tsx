'use client';

import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    variant?: 'elevated' | 'bordered' | 'glass';
    className?: string;
    hover?: boolean;
}

export default function Card({ 
    children, 
    variant = 'bordered', 
    className = '',
    hover = false 
}: CardProps) {
    const baseClasses = 'rounded-2xl p-6 transition-all duration-300';
    
    const variantClasses = {
        elevated: 'bg-[#0f172a] shadow-xl hover:shadow-2xl',
        bordered: 'bg-[#0f172a]/50 border border-[#3b82f6]/20 backdrop-blur-sm',
        glass: 'bg-white/5 backdrop-blur-xl border border-white/10',
    };
    
    const hoverClasses = hover ? 'hover:scale-[1.02] hover:border-[#3b82f6]/40 cursor-pointer' : '';
    
    return (
        <div className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`}>
            {children}
        </div>
    );
}
