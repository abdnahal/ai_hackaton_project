export interface SkillGap {
    skill: string;
    currentLevel: 'Beginner' | 'Intermediate' | 'Advanced';
    targetLevel: 'Advanced' | 'Expert';
    description: string;
}

export interface AnalysisResult {
    roleMatch: number; // 0-100
    missingSkills: string[];
    weakSkills: SkillGap[];
    strengths: string[];
}

export async function analyzeResume(file: File, targetRole: string): Promise<AnalysisResult> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock logic based on role (simple deterministic mock for demo)
    if (targetRole.toLowerCase().includes('frontend') || targetRole.toLowerCase().includes('web')) {
        return {
            roleMatch: 65,
            missingSkills: ['Next.js', 'Typescript', 'Tailwind CSS'],
            weakSkills: [
                { skill: 'React', currentLevel: 'Beginner', targetLevel: 'Advanced', description: 'Need deeper understanding of Hooks and Performance.' },
                { skill: 'CSS', currentLevel: 'Intermediate', targetLevel: 'Advanced', description: 'Master Grid and Flexbox layouts.' }
            ],
            strengths: ['HTML', 'JavaScript', 'Git']
        };
    }

    return {
        roleMatch: 40,
        missingSkills: ['System Design', 'Cloud Architecture', 'Python'],
        weakSkills: [
            { skill: 'Algorithms', currentLevel: 'Beginner', targetLevel: 'Advanced', description: 'Practice more LeetCode styling problems.' }
        ],
        strengths: ['Communication', 'Project Management']
    };
}
