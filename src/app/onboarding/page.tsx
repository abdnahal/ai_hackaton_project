'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { FileUpload } from '@/components/ui/FileUpload';

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        targetRole: '',
        experienceLevel: 'beginner',
        resume: null as File | null,
    });

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
        else handleSubmit();
    };

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            const data = new FormData();
            data.append('fullName', formData.fullName);
            data.append('email', formData.email);
            data.append('targetRole', formData.targetRole);
            data.append('experienceLevel', formData.experienceLevel);
            if (formData.resume) {
                data.append('resume', formData.resume);
            }

            const res = await fetch('/api/onboard', {
                method: 'POST',
                body: data,
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || 'Failed to submit');
            }

            const result = await res.json();

            // Save minimal profile to local storage for quick access in other components
            localStorage.setItem('userProfile', JSON.stringify({
                ...formData,
                id: result.profileId,
                resumeName: formData.resume?.name
            }));

            router.push('/dashboard');
        } catch (error) {
            console.error('Onboarding error:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                        {step === 1 ? 'Tell us about you' : step === 2 ? 'Upload Resume' : 'Your Goal'}
                    </h2>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {[1, 2, 3].map((i) => (
                            <div key={i} style={{
                                height: '4px',
                                flex: 1,
                                backgroundColor: i <= step ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
                                borderRadius: '2px',
                                transition: 'all 0.3s'
                            }} />
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {step === 1 && (
                        <>
                            <Input
                                label="Full Name"
                                placeholder="Jane Doe"
                                value={formData.fullName}
                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            />
                            <Input
                                label="Email Address"
                                placeholder="jane@example.com"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                            <Input
                                label="Target Role"
                                placeholder="Software Engineer"
                                value={formData.targetRole}
                                onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                            />
                        </>
                    )}

                    {step === 2 && (
                        <FileUpload
                            label="Upload your Resume (PDF)"
                            accept=".pdf,.docx"
                            onFileSelect={(file) => setFormData({ ...formData, resume: file })}
                        />
                    )}

                    {step === 3 && (
                        <Select
                            label="Current Experience Level"
                            options={[
                                { label: 'Beginner (Student)', value: 'beginner' },
                                { label: 'Intermediate (Junior Dev)', value: 'intermediate' },
                                { label: 'Advanced (Mid/Senior)', value: 'advanced' },
                            ]}
                            value={formData.experienceLevel}
                            onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                        />
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                        {step > 1 && (
                            <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button>
                        )}
                        <Button onClick={handleNext} disabled={isLoading} className={step === 1 ? 'w-full' : ''} style={{ marginLeft: 'auto' }}>
                            {isLoading ? 'Processing...' : step === 3 ? 'Finish' : 'Continue'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
