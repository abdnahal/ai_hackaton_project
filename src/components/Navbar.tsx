'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
    return (
        <nav style={{
            padding: '1.5rem 0',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 900, background: 'linear-gradient(to right, #fff, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ background: 'hsl(var(--primary))', WebkitTextFillColor: '#fff', borderRadius: '8px', padding: '0 8px', display: 'inline-block' }}>S</span>
                    SkillMatch
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <div style={{ display: 'flex', gap: '2rem', fontWeight: 500, fontSize: '0.9rem' }}>
                        <a href="#features" style={{ opacity: 0.7 }}>Features</a>
                        <a href="#pricing" style={{ opacity: 0.7 }}>Pricing</a>
                    </div>
                    <ThemeToggle />
                    <Link href="/onboarding" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
                        Join Now
                    </Link>
                </div>
            </div>
        </nav>
    );
}
