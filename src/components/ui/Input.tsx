import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
            {label && (
                <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'hsl(var(--foreground))' }}>
                    {label}
                </label>
            )}
            <input
                style={{
                    height: '2.5rem',
                    width: '100%',
                    borderRadius: 'var(--radius)',
                    border: '1px solid hsl(var(--input))',
                    backgroundColor: 'transparent',
                    padding: '0 0.75rem',
                    fontSize: '0.875rem',
                    color: 'hsl(var(--foreground))',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                }}
                onFocus={(e) => e.target.style.borderColor = 'hsl(var(--primary))'}
                onBlur={(e) => e.target.style.borderColor = 'hsl(var(--input))'}
                className={className}
                {...props}
            />
        </div>
    );
}
