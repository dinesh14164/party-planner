import { type ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: string;
}

export function Card({ children, className = '', title }: CardProps) {
    return (
        <div className={`glass rounded-2xl p-6 ${className}`}>
            {title && (
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{title}</h3>
            )}
            {children}
        </div>
    );
}
