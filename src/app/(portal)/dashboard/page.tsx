'use client';

import { useEffect, useState } from 'react';
import { Card, CardHeader } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { analyzeResume, type AnalysisResult } from '@/lib/resume-analyzer';
import { useRouter } from 'next/navigation';

import { supabase } from '@/lib/supabaseClient';

interface UserProfile {
    fullName: string;
    targetRole: string;
    experienceLevel: string;
}

export default function DashboardPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [analysis, setAnalysis] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Load profile from local storage
                const storedProfile = localStorage.getItem('userProfile');
                if (!storedProfile) {
                    router.push('/onboarding');
                    return;
                }

                const parsedProfile = JSON.parse(storedProfile);
                setProfile(parsedProfile);

                if (!parsedProfile.id) return;

                // Fetch real analysis from Supabase
                const { data, error } = await supabase
                    .from('profiles')
                    .select('resume_analysis, target_role')
                    .eq('id', parsedProfile.id)
                    .single();

                if (error) throw error;

                if (data && data.resume_analysis) {
                    const parsedAnalysis = typeof data.resume_analysis === 'string'
                        ? JSON.parse(data.resume_analysis)
                        : data.resume_analysis;
                    setAnalysis(parsedAnalysis);
                }
            } catch (err) {
                console.error("Dashboard error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [router]);

    if (loading) {
        return (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', border: '3px solid hsl(var(--primary))', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}>
                    <style dangerouslySetInnerHTML={{ __html: `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }` }} />
                </div>
                <p>Loading your career insights...</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <header>
                <h1 style={{
                    fontSize: '3rem',
                    fontWeight: 900,
                    marginBottom: '0.75rem',
                    background: 'linear-gradient(to right, var(--gradient-start), var(--gradient-end))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-1px'
                }}>
                    Welcome back, {profile?.fullName.split(' ')[0]}! 👋
                </h1>
                <p style={{ color: 'hsl(var(--foreground), 0.7)', fontSize: '1.25rem', fontWeight: 500 }}>
                    Here is your real-time career readiness for <span style={{ color: 'hsl(var(--primary))', fontWeight: 800 }}>{profile?.targetRole}</span>.
                </p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {/* Role Match Score */}
                <Card style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(to right, hsl(var(--primary)), #8b5cf6)' }} />
                    <CardHeader title="SkillMatch Score" description="Direct comparison of your skills vs job requirements." />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 0' }}>
                        <div style={{ fontSize: '4rem', fontWeight: 900, color: 'hsl(var(--primary))', textShadow: '0 0 20px hsla(var(--primary), 0.2)' }}>
                            {analysis?.role_match_score || 0}%
                        </div>
                        <div style={{ width: '100%', maxWidth: '200px' }}>
                            <ProgressBar value={analysis?.role_match_score || 0} />
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'hsl(var(--foreground), 0.6)', fontWeight: 500 }}>
                            {analysis?.role_match_score > 70 ? "🔥 You're a strong candidate!" : "🚀 Keep building those skills!"}
                        </p>
                    </div>
                </Card>

                {/* Quick Stats */}
                <Card>
                    <CardHeader title="Current Trajectory" />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem 0' }}>
                        <div style={{ width: '70px', height: '70px', borderRadius: '20px', background: 'linear-gradient(135deg, hsl(var(--primary)), #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', fontWeight: 800, boxShadow: '0 10px 20px -5px hsla(var(--primary), 0.4)' }}>
                            3
                        </div>
                        <div>
                            <p style={{ fontWeight: 700, fontSize: '1.125rem' }}>Level 3: Rising Star</p>
                            <p style={{ fontSize: '0.9rem', color: 'hsl(var(--foreground), 0.7)', marginTop: '0.25rem' }}>1,250 XP / 2,000 XP</p>
                            <div style={{ height: '6px', width: '120px', backgroundColor: 'hsl(var(--secondary))', borderRadius: '3px', marginTop: '0.5rem', overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: '62.5%', backgroundColor: 'hsl(var(--primary))' }} />
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '1.5rem' }}>
                        <Button style={{ width: '100%', height: '3rem', fontWeight: 700 }} onClick={() => router.push('/interview')}>
                            Daily Interview Prep ⚡
                        </Button>
                    </div>
                </Card>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
                {/* Skill Gaps */}
                <Card style={{ border: '1px solid hsla(var(--primary), 0.1)' }}>
                    <CardHeader title="Skill Gaps to Close" description="Specific requirements you need to meet for this role." />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                        {analysis?.key_gaps?.map((gap: any, i: number) => (
                            <div key={i} style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '1rem',
                                backgroundColor: 'hsla(var(--foreground), 0.03)',
                                borderRadius: '16px',
                                border: gap.importance === 'High' ? '1px solid hsla(var(--destructive), 0.3)' : '1px solid transparent'
                            }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <p style={{ fontWeight: 700, fontSize: '1rem' }}>{gap.skill}</p>
                                        <span style={{
                                            fontSize: '0.65rem',
                                            fontWeight: 800,
                                            textTransform: 'uppercase',
                                            padding: '2px 8px',
                                            borderRadius: '100px',
                                            backgroundColor: gap.importance === 'High' ? 'hsla(var(--destructive), 0.1)' : 'hsla(var(--primary), 0.1)',
                                            color: gap.importance === 'High' ? 'hsl(var(--destructive))' : 'hsl(var(--primary))'
                                        }}>
                                            {gap.importance} Priority
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '0.8rem', color: 'hsl(var(--foreground), 0.6)', marginTop: '0.25rem' }}>
                                        {gap.gap_type}
                                    </p>
                                </div>
                                <Button size="sm" variant="ghost" onClick={() => router.push('/roadmap')} style={{ color: 'hsl(var(--primary))', fontWeight: 700 }}>
                                    VIEW IN ROADMAP →
                                </Button>
                            </div>
                        )) || (
                                <p style={{ textAlign: 'center', padding: '2rem', color: 'hsl(var(--foreground), 0.5)', fontStyle: 'italic' }}>
                                    No specific gaps found. You're looking good!
                                </p>
                            )}
                    </div>
                </Card>

                {/* Top Strengths */}
                <Card>
                    <CardHeader title="Your Strengths" description="Based on your resume analysis." />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem' }}>
                        {analysis?.top_strengths?.map((strength: string, i: number) => (
                            <div key={i} style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: 'hsla(var(--primary), 0.1)',
                                borderRadius: '100px',
                                color: 'hsl(var(--primary))',
                                fontWeight: 700,
                                fontSize: '0.875rem',
                                border: '1px solid hsla(var(--primary), 0.2)'
                            }}>
                                ✨ {strength}
                            </div>
                        )) || (
                                <p style={{ fontSize: '0.875rem', color: 'hsl(var(--foreground), 0.5)' }}>Loading strengths...</p>
                            )}
                    </div>
                </Card>
            </div>
            {/* Recommended Actions */}
            <Card>
                <CardHeader title="Recommended" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div className="glass-panel" style={{ padding: '1rem', cursor: 'pointer' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Take Mock Interview</p>
                        <p style={{ fontSize: '0.75rem', color: 'hsl(var(--foreground), 0.6)' }}>Practice &quot;Tell me about yourself&quot;</p>
                    </div>
                    <div className="glass-panel" style={{ padding: '1rem', cursor: 'pointer' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Update Resume</p>
                        <p style={{ fontSize: '0.75rem', color: 'hsl(var(--foreground), 0.6)' }}>Add your latest React project</p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
