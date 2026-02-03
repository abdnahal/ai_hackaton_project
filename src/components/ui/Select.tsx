import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: { label: string; value: string }[];
}

export function Select({ label, options, className = '', ...props }: SelectProps) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
            {label && (
                <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'hsl(var(--foreground))' }}>
                    {label}
                </label>
            )}
            <div style={{ position: 'relative' }}>
                <select
                    style={{
                        height: '2.5rem',
                        width: '100%',
                        borderRadius: 'var(--radius)',
                        border: '1px solid hsl(var(--input))',
                        backgroundColor: 'transparent',
                        padding: '0 0.75rem',
                        fontSize: '0.875rem',
                        color: 'hsl(var(--foreground))',
                        appearance: 'none',
                        outline: 'none',
                        cursor: 'pointer'
                    }}
                    className={className}
                    {...props}
                >
                    {options.map((option) => (
                        <option key={option.value} value={option.value} style={{ background: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <div style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none',
                    color: 'hsl(var(--foreground), 0.5)'
                }}>
                    ▼
                </div>
            </div>
        </div>
    );
}
