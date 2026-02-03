import React from 'react';

export function Card({ children, className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`glass-panel ${className}`}
            style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ title, description }: { title: string; description?: string }) {
    return (
        <div style={{ marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{title}</h3>
            {description && <p style={{ fontSize: '0.875rem', color: 'hsl(var(--foreground), 0.7)' }}>{description}</p>}
        </div>
    );
}
