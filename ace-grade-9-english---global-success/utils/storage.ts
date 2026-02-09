
import { User, QuizResult, Challenge, Achievement } from '../types';

const STORAGE_KEYS = {
    USER: 'grammar_app_user',
    QUIZ_HISTORY: 'grammar_app_quiz_history',
    CHALLENGES: 'grammar_app_challenges',
    ACHIEVEMENTS: 'grammar_app_achievements',
    LESSON_NOTES: 'grammar_app_lesson_notes',
    PREFERENCES: 'grammar_app_preferences',
} as const;

// User Progress
export const saveUser = (user: User): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
        console.error('Failed to save user data:', error);
    }
};

export const loadUser = (): User | null => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.USER);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Failed to load user data:', error);
        return null;
    }
};

export const initializeUser = (name: string = 'Học viên'): User => {
    const user: User = {
        id: `user_${Date.now()}`,
        name,
        level: 1,
        xp: 0,
        xpToNextLevel: 100,
        totalXP: 0,
        streak: 0,
        lastStudyDate: new Date().toISOString().split('T')[0],
        achievements: [],
        completedLessons: [],
        quizHistory: [],
    };
    saveUser(user);
    return user;
};

export const getOrCreateUser = (name?: string): User => {
    const existingUser = loadUser();
    return existingUser || initializeUser(name);
};

export const addXP = (xpAmount: number): User => {
    const user = getOrCreateUser();
    user.xp += xpAmount;
    user.totalXP += xpAmount;

    // Level up logic
    while (user.xp >= user.xpToNextLevel) {
        user.xp -= user.xpToNextLevel;
        user.level += 1;
        user.xpToNextLevel = Math.floor(user.xpToNextLevel * 1.5);
    }

    saveUser(user);
    return user;
};

export const updateStreak = (): User => {
    const user = getOrCreateUser();
    const today = new Date().toISOString().split('T')[0];
    const lastDate = new Date(user.lastStudyDate);
    const currentDate = new Date(today);

    const diffTime = currentDate.getTime() - lastDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
        // Consecutive day
        user.streak += 1;
    } else if (diffDays > 1) {
        // Streak broken
        user.streak = 1;
    }
    // If same day, don't change streak

    user.lastStudyDate = today;
    saveUser(user);
    return user;
};

// Quiz History
export const saveQuizResult = (result: QuizResult): void => {
    try {
        const history = loadQuizHistory();
        history.unshift(result);
        // Keep only last 100 results
        const trimmedHistory = history.slice(0, 100);
        localStorage.setItem(STORAGE_KEYS.QUIZ_HISTORY, JSON.stringify(trimmedHistory));
    } catch (error) {
        console.error('Failed to save quiz result:', error);
    }
};

export const loadQuizHistory = (): QuizResult[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.QUIZ_HISTORY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to load quiz history:', error);
        return [];
    }
};

// Challenges
export const saveChallenges = (challenges: Challenge[]): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.CHALLENGES, JSON.stringify(challenges));
    } catch (error) {
        console.error('Failed to save challenges:', error);
    }
};

export const loadChallenges = (): Challenge[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.CHALLENGES);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to load challenges:', error);
        return [];
    }
};

export const completeChallenge = (challengeId: string): Challenge | null => {
    const challenges = loadChallenges();
    const challenge = challenges.find(c => c.id === challengeId);

    if (challenge && !challenge.completed) {
        challenge.completed = true;
        challenge.completedAt = new Date().toISOString();
        saveChallenges(challenges);

        // Award XP
        addXP(challenge.xpReward);

        return challenge;
    }

    return null;
};

// Achievements
export const saveAchievements = (achievements: Achievement[]): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
    } catch (error) {
        console.error('Failed to save achievements:', error);
    }
};

export const loadAchievements = (): Achievement[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to load achievements:', error);
        return [];
    }
};

export const unlockAchievement = (achievementId: string): Achievement | null => {
    const achievements = loadAchievements();
    const achievement = achievements.find(a => a.id === achievementId);

    if (achievement && !achievement.unlocked) {
        achievement.unlocked = true;
        achievement.unlockedAt = new Date().toISOString();
        saveAchievements(achievements);

        // Update user achievements
        const user = getOrCreateUser();
        if (!user.achievements.includes(achievementId)) {
            user.achievements.push(achievementId);
            saveUser(user);
        }

        return achievement;
    }

    return null;
};

// Lesson Notes
export const saveLessonNote = (topicId: string, note: string): void => {
    try {
        const notes = loadLessonNotes();
        notes[topicId] = note;
        localStorage.setItem(STORAGE_KEYS.LESSON_NOTES, JSON.stringify(notes));
    } catch (error) {
        console.error('Failed to save lesson note:', error);
    }
};

export const loadLessonNotes = (): Record<string, string> => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.LESSON_NOTES);
        return data ? JSON.parse(data) : {};
    } catch (error) {
        console.error('Failed to load lesson notes:', error);
        return {};
    }
};

// Preferences
export interface UserPreferences {
    theme: 'light' | 'dark';
    notifications: boolean;
    soundEffects: boolean;
}

export const savePreferences = (preferences: UserPreferences): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
    } catch (error) {
        console.error('Failed to save preferences:', error);
    }
};

export const loadPreferences = (): UserPreferences => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
        return data ? JSON.parse(data) : {
            theme: 'light',
            notifications: true,
            soundEffects: true,
        };
    } catch (error) {
        console.error('Failed to load preferences:', error);
        return {
            theme: 'light',
            notifications: true,
            soundEffects: true,
        };
    }
};

// Clear all data (for testing/reset)
export const clearAllData = (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
    });
};
