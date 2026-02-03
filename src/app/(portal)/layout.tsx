'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [userName, setUserName] = useState('User');
    const [userRole, setUserRole] = useState('Student');

    useEffect(() => {
        const stored = localStorage.getItem('userProfile');
        if (stored) {
            try {
                const profile = JSON.parse(stored);
                if (profile.fullName) {
                    setUserName(profile.fullName);
                }
                if (profile.targetRole) {
                    setUserRole(profile.targetRole);
                }
            } catch (e) {
                console.error("Failed to parse user profile", e);
            }
        }
    }, []);

    const navItems = [
        { label: 'Overview', href: '/dashboard', icon: '📊' },
        { label: 'Skill Roadmap', href: '/roadmap', icon: '🗺️' },
        { label: 'Mock Interview', href: '/interview', icon: '🎤' },
        { label: 'Settings', href: '/settings', icon: '⚙️' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'hsl(var(--background))' }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                borderRight: '1px solid hsl(var(--border))',
                backgroundColor: 'hsla(var(--background), 0.5)',
                backdropFilter: 'blur(10px)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'sticky',
                top: 0,
                height: '100vh',
                zIndex: 50
            }}>
                <div style={{
                    fontSize: '1.75rem',
                    fontWeight: 900,
                    marginBottom: '3rem',
                    background: 'linear-gradient(to right, var(--gradient-start), var(--gradient-end))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-1px'
                }}>
                    SkillMatch
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="btn sidebar-link"
                            style={{
                                justifyContent: 'flex-start',
                                gap: '1rem',
                                backgroundColor: 'transparent',
                                border: '1px solid transparent',
                                color: 'hsl(var(--foreground))',
                                padding: '0.75rem 1rem'
                            }}
                        >
                            <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                            <span style={{ fontWeight: 600 }}>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div style={{ marginTop: 'auto', paddingTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, opacity: 0.6 }}>Theme</span>
                        <ThemeToggle />
                    </div>

                    <div style={{ paddingTop: '1.5rem', borderTop: '1px solid hsl(var(--border))' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '12px',
                                backgroundColor: 'hsl(var(--primary))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: 800,
                                boxShadow: '0 4px 10px hsla(var(--primary), 0.3)'
                            }}>
                                {userName.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>{userName}</p>
                                <p style={{ fontSize: '0.75rem', color: 'hsl(var(--foreground), 0.6)' }}>{userRole}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '3rem', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
                {children}
            </main>
        </div>
    );
}
