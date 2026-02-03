'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { addXP } from '@/lib/gamification';

interface RoadmapItem {
    id: string;
    title: string;
    description: string;
    resources: { title: string; url: string; type: 'article' | 'video' | 'documentation' }[];
    completed: boolean;
}

import { supabase } from '@/lib/supabaseClient';

export default function RoadmapPage() {
    const [items, setItems] = useState<RoadmapItem[]>([]);
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRoadmap = async () => {
            setLoading(true);
            try {
                const storedProfile = localStorage.getItem('userProfile');
                if (!storedProfile) return;

                const profile = JSON.parse(storedProfile);
                if (!profile.id) return;

                const { data, error } = await supabase
                    .from('profiles')
                    .select('roadmap_data')
                    .eq('id', profile.id)
                    .single();

                if (data && data.roadmap_data && data.roadmap_data.steps) {
                    const newItems = data.roadmap_data.steps.map((step: any, index: number) => ({
                        id: `ai-${index}`,
                        title: step.title,
                        description: `${step.description} (${step.weeks})`,
                        resources: step.resources || [],
                        completed: false
                    }));
                    setItems(newItems);
                    if (newItems.length > 0) setExpandedId(newItems[0].id);
                }
            } catch (err) {
                console.error("Failed to fetch roadmap", err);
            } finally {
                setLoading(false);
            }
        };

        fetchRoadmap();
    }, []);

    const toggleComplete = (event: React.MouseEvent, id: string, currentlyCompleted: boolean) => {
        event.stopPropagation();
        setItems(items.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));

        if (!currentlyCompleted) {
            addXP(150);
        }
    };

    const progress = items.length > 0 ? (items.filter(i => i.completed).length / items.length) * 100 : 0;

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <div className="animate-pulse">Loading your personalized roadmap...</div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '4rem' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{
                    fontSize: '3rem',
                    fontWeight: 900,
                    marginBottom: '0.75rem',
                    background: 'linear-gradient(to right, var(--gradient-start), var(--gradient-end))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-1px'
                }}>
                    Your Career Path
                </h1>
                <p style={{ color: 'hsl(var(--foreground), 0.7)', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: 500 }}>
                    A personalized step-by-step roadmap tailored for your profile.
                </p>
                <Card style={{
                    padding: '2rem',
                    border: '1px solid hsla(var(--primary), 0.2)',
                    backgroundColor: 'hsla(var(--primary), 0.05)',
                    boxShadow: '0 10px 30px -10px hsla(var(--primary), 0.2)'
                }}>
                    <ProgressBar value={progress} label="Roadmap Progress" />
                    <div style={{ marginTop: '0.75rem', fontSize: '1rem', textAlign: 'right', color: 'hsl(var(--primary))', fontWeight: 800 }}>
                        {Math.round(progress)}% Completed
                    </div>
                </Card>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
                {/* Connection Line */}
                <div style={{
                    position: 'absolute',
                    left: '24px',
                    top: '24px',
                    bottom: '24px',
                    width: '3px',
                    background: 'linear-gradient(to bottom, hsl(var(--primary)), hsl(var(--border)))',
                    zIndex: 0,
                    opacity: 0.3
                }} />

                {items.map((item, index) => {
                    const isExpanded = expandedId === item.id;
                    return (
                        <div key={item.id} style={{ display: 'flex', gap: '1.5rem', position: 'relative' }}>
                            {/* Circle Node */}
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                backgroundColor: item.completed ? 'hsl(var(--primary))' : isExpanded ? 'hsl(var(--background))' : 'hsl(var(--background))',
                                border: isExpanded ? '3px solid hsl(var(--primary))' : '2px solid hsl(var(--border))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                color: item.completed ? '#fff' : isExpanded ? 'hsl(var(--primary))' : 'hsl(var(--foreground), 0.5)',
                                fontWeight: 700,
                                zIndex: 1,
                                transition: 'all 0.3s ease',
                                boxShadow: isExpanded ? '0 0 15px hsla(var(--primary), 0.3)' : 'none'
                            }}>
                                {item.completed ? '✓' : index + 1}
                            </div>

                            {/* Card content */}
                            <div
                                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                                style={{
                                    flex: 1,
                                    cursor: 'pointer',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                            >
                                <Card style={{
                                    padding: '1.25rem',
                                    opacity: item.completed ? 0.7 : 1,
                                    transform: isExpanded ? 'scale(1.02)' : 'scale(1)',
                                    border: isExpanded ? '1px solid hsl(var(--primary))' : '1px solid hsl(var(--border))',
                                    boxShadow: isExpanded ? '0 10px 25px -5px rgba(0,0,0,0.1)' : 'none',
                                    backgroundColor: isExpanded ? 'hsla(var(--primary), 0.02)' : 'hsl(var(--card))'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                        <h3 style={{
                                            fontWeight: 700,
                                            fontSize: '1.25rem',
                                            color: isExpanded ? 'hsl(var(--primary))' : 'inherit'
                                        }}>
                                            {item.title}
                                        </h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <input
                                                type="checkbox"
                                                checked={item.completed}
                                                onChange={() => { }} // Controlled by onClick toggleComplete below
                                                onClick={(e) => toggleComplete(e as any, item.id, item.completed)}
                                                style={{ width: '22px', height: '22px', cursor: 'pointer', accentColor: 'hsl(var(--primary))' }}
                                            />
                                        </div>
                                    </div>

                                    <p style={{
                                        color: 'hsl(var(--foreground), 0.7)',
                                        lineHeight: 1.5,
                                        fontSize: '0.95rem',
                                        marginBottom: isExpanded ? '1.5rem' : '0'
                                    }}>
                                        {item.description}
                                    </p>

                                    {isExpanded && (
                                        <div className="expand-content" style={{
                                            marginTop: '1.5rem',
                                            borderTop: '1px solid hsl(var(--border))',
                                            paddingTop: '1.5rem',
                                            animation: 'fadeIn 0.4s ease'
                                        }}>
                                            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--foreground), 0.5)', marginBottom: '1rem' }}>
                                                Learning Resources
                                            </h4>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                                {item.resources.length > 0 ? item.resources.map((res, i) => (
                                                    <a
                                                        key={i}
                                                        href={res.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        style={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '1rem',
                                                            padding: '0.875rem',
                                                            borderRadius: '12px',
                                                            backgroundColor: 'hsl(var(--background))',
                                                            border: '1px solid hsl(var(--border))',
                                                            textDecoration: 'none',
                                                            color: 'inherit',
                                                            fontSize: '0.9rem',
                                                            transition: 'all 0.2s'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.borderColor = 'hsl(var(--primary))';
                                                            e.currentTarget.style.backgroundColor = 'hsla(var(--primary), 0.05)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.borderColor = 'hsl(var(--border))';
                                                            e.currentTarget.style.backgroundColor = 'hsl(var(--background))';
                                                        }}
                                                    >
                                                        <span style={{ fontSize: '1.25rem' }}>
                                                            {res.type === 'video' ? '📺' : res.type === 'documentation' ? '📑' : '📄'}
                                                        </span>
                                                        <span style={{ flex: 1, fontWeight: 500 }}>{res.title}</span>
                                                        <span style={{ color: 'hsl(var(--primary))', fontSize: '0.75rem', fontWeight: 600 }}>VISIT →</span>
                                                    </a>
                                                )) : (
                                                    <p style={{ fontSize: '0.875rem', fontStyle: 'italic', color: 'hsl(var(--foreground), 0.5)' }}>No specific resources provided for this step.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {!isExpanded && item.resources.length > 0 && (
                                        <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'hsl(var(--primary))', fontWeight: 500 }}>
                                            {item.resources.length} resources available • Click to expand
                                        </div>
                                    )}
                                </Card>
                            </div>
                        </div>
                    );
                })}
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}
