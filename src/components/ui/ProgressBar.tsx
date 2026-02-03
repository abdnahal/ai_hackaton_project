import React from 'react';

interface ProgressBarProps {
    value: number; // 0-100
    max?: number;
    label?: string;
    color?: string; // CSS variable or hex
}

export function ProgressBar({ value, max = 100, label, color = 'hsl(var(--primary))' }: ProgressBarProps) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {label && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span>{label}</span>
                    <span style={{ fontWeight: 600 }}>{Math.round(percentage)}%</span>
                </div>
            )}
            <div style={{ height: '8px', width: '100%', backgroundColor: 'hsl(var(--secondary))', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                    style={{
                        height: '100%',
                        width: `${percentage}%`,
                        backgroundColor: color,
                        transition: 'width 1s ease-out',
                        borderRadius: '4px'
                    }}
                />
            </div>
        </div>
    );
}
