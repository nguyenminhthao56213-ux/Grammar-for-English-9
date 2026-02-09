
import React, { useState, useEffect } from 'react';
import { Trophy, Clock, Zap, Target } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Challenge } from '../types';
import { completeChallenge, loadChallenges, saveChallenges } from '../utils/storage';
import { DAILY_CHALLENGES } from '../constants';

interface DailyChallengeProps {
    onComplete?: (xpEarned: number) => void;
}

const DailyChallenge: React.FC<DailyChallengeProps> = ({ onComplete }) => {
    const [todayChallenge, setTodayChallenge] = useState<Challenge | null>(null);
    const [timeUntilReset, setTimeUntilReset] = useState<string>('');

    useEffect(() => {
        initializeDailyChallenge();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, []);

    const initializeDailyChallenge = () => {
        const today = new Date().toISOString().split('T')[0];
        let challenges = loadChallenges();

        // Check if we need to reset challenges for a new day
        const lastChallengeDate = localStorage.getItem('last_challenge_date');

        if (lastChallengeDate !== today) {
            // New day - reset challenges
            challenges = DAILY_CHALLENGES.map(c => ({
                ...c,
                completed: false,
                completedAt: undefined,
            }));
            saveChallenges(challenges);
            localStorage.setItem('last_challenge_date', today);
        }

        // Pick today's challenge (rotate based on day of year)
        const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
        const challengeIndex = dayOfYear % challenges.length;
        setTodayChallenge(challenges[challengeIndex]);
    };

    const updateTimer = () => {
        const now = new Date();
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);

        const diff = tomorrow.getTime() - now.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeUntilReset(`${hours}h ${minutes}m ${seconds}s`);
    };

    const handleComplete = () => {
        if (!todayChallenge || todayChallenge.completed) return;

        // Mark challenge as complete
        const completedChallenge = completeChallenge(todayChallenge.id);

        if (completedChallenge) {
            setTodayChallenge(completedChallenge);

            // Trigger confetti
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#4A90E2', '#FF9500', '#34C759']
            });

            // Notify parent
            if (onComplete) {
                onComplete(completedChallenge.xpReward);
            }
        }
    };

    if (!todayChallenge) {
        return (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-center space-x-2 text-gray-400">
                    <Clock className="w-5 h-5 animate-spin" />
                    <span>Đang tải thử thách...</span>
                </div>
            </div>
        );
    }

    const difficultyColors = {
        easy: 'bg-green-50 text-green-600 border-green-200',
        medium: 'bg-orange-50 text-orange-600 border-orange-200',
        hard: 'bg-red-50 text-red-600 border-red-200',
    };

    const difficultyIcons = {
        easy: '⚡',
        medium: '🎯',
        hard: '🔥',
    };

    return (
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100 shadow-md relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-200 rounded-full opacity-20 blur-2xl"></div>

            <div className="relative z-10">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-2">
                        <Trophy className="w-6 h-6 text-yellow-500" />
                        <h3 className="text-lg font-bold text-gray-800">Thử thách hàng ngày</h3>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>Làm mới sau: {timeUntilReset}</span>
                    </div>
                </div>

                {/* Challenge Card */}
                <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
                    <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                                <span className="text-2xl">{difficultyIcons[todayChallenge.difficulty]}</span>
                                <h4 className="font-bold text-gray-800">{todayChallenge.title}</h4>
                            </div>
                            <p className="text-sm text-gray-600">{todayChallenge.description}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-lg text-xs font-bold border ${difficultyColors[todayChallenge.difficulty]}`}>
                            {todayChallenge.difficulty.toUpperCase()}
                        </span>
                    </div>

                    {/* Reward */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div className="flex items-center space-x-2">
                            <Zap className="w-4 h-4 text-yellow-500" />
                            <span className="text-sm font-semibold text-gray-700">
                                Phần thưởng: <span className="text-blue-600">{todayChallenge.xpReward} XP</span>
                            </span>
                        </div>
                        {todayChallenge.completed && (
                            <span className="text-xs text-green-600 font-semibold flex items-center space-x-1">
                                <Target className="w-4 h-4" />
                                <span>Hoàn thành!</span>
                            </span>
                        )}
                    </div>
                </div>

                {/* Action Button */}
                {todayChallenge.completed ? (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                        <p className="text-green-700 font-semibold mb-1">✨ Xuất sắc!</p>
                        <p className="text-sm text-green-600">Bạn đã hoàn thành thử thách hôm nay. Quay lại vào ngày mai!</p>
                    </div>
                ) : (
                    <button
                        onClick={handleComplete}
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
                    >
                        <Zap className="w-5 h-5" />
                        <span>Bắt đầu thử thách</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default DailyChallenge;
