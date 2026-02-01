'use client';

import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export default function Button({ 
    variant = 'primary', 
    size = 'md', 
    children, 
    className = '',
    ...props 
}: ButtonProps) {
    const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200';
    
    const variantClasses = {
        primary: 'bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] text-white hover:opacity-90 shadow-lg hover:shadow-xl',
        secondary: 'bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 border border-[#8b5cf6]/30',
        outline: 'bg-transparent border-2 border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6] hover:text-white',
        ghost: 'bg-transparent text-white/80 hover:bg-white/10 hover:text-white',
    };
    
    const sizeClasses = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };
    
    return (
        <button
            className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
