import { getLocalStorage, setLocalStorage } from './storage';

export const LEVEL_THRESHOLDS = [0, 500, 1500, 3000, 5000, 10000];

export function addXP(amount: number) {
    const profile = getLocalStorage('userProfile', { xp: 0, level: 1 });
    const newXP = (profile.xp || 0) + amount;
    let newLevel = profile.level || 1;

    // Check for level up
    while (newLevel < LEVEL_THRESHOLDS.length && newXP >= LEVEL_THRESHOLDS[newLevel]) {
        newLevel++;
    }

    const updatedProfile = { ...profile, xp: newXP, level: newLevel };
    setLocalStorage('userProfile', updatedProfile);

    // Dispatch event for UI updates
    window.dispatchEvent(new Event('xp-update'));

    return updatedProfile;
}

export function getLevelProgress(xp: number) {
    // Find current level range
    let level = 1;
    while (level < LEVEL_THRESHOLDS.length && xp >= LEVEL_THRESHOLDS[level]) {
        level++;
    }

    const currentLevelXP = LEVEL_THRESHOLDS[level - 1];
    const nextLevelXP = LEVEL_THRESHOLDS[level] || LEVEL_THRESHOLDS[level - 1] * 2; // Cap fallback
    const progress = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

    return { level, progress, nextLevelXP };
}
