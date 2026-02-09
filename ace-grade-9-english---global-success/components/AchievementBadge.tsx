
import React, { useState } from 'react';
import { Award, Star, Lock, Sparkles } from 'lucide-react';
import { Achievement } from '../types';

interface AchievementBadgeProps {
    achievement: Achievement;
    size?: 'small' | 'medium' | 'large';
    showProgress?: boolean;
    currentProgress?: number;
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({
    achievement,
    size = 'medium',
    showProgress = false,
    currentProgress = 0,
}) => {
    const [showTooltip, setShowTooltip] = useState(false);

    const rarityConfig = {
        common: {
            bg: 'bg-gray-100',
            border: 'border-gray-300',
            text: 'text-gray-700',
            glow: '',
            badge: 'bg-gray-500',
        },
        rare: {
            bg: 'bg-blue-50',
            border: 'border-blue-300',
            text: 'text-blue-700',
            glow: 'shadow-blue-200',
            badge: 'bg-blue-500',
        },
        epic: {
            bg: 'bg-purple-50',
            border: 'border-purple-300',
            text: 'text-purple-700',
            glow: 'shadow-purple-200',
            badge: 'bg-purple-500',
        },
        legendary: {
            bg: 'bg-gradient-to-br from-yellow-50 to-orange-50',
            border: 'border-yellow-400',
            text: 'text-orange-700',
            glow: 'shadow-yellow-200',
            badge: 'bg-gradient-to-r from-yellow-500 to-orange-500',
        },
    };

    const sizeConfig = {
        small: {
            container: 'w-16 h-16',
            icon: 'text-2xl',
            badge: 'text-[8px] px-1 py-0.5',
        },
        medium: {
            container: 'w-24 h-24',
            icon: 'text-4xl',
            badge: 'text-[10px] px-2 py-0.5',
        },
        large: {
            container: 'w-32 h-32',
            icon: 'text-5xl',
            badge: 'text-xs px-2 py-1',
        },
    };

    const config = rarityConfig[achievement.rarity];
    const sizes = sizeConfig[size];

    const progress = Math.min((currentProgress / achievement.requirement.value) * 100, 100);

    return (
        <div className="relative inline-block">
            {/* Badge Container */}
            <div
                className={`${sizes.container} ${config.bg} ${config.border} border-2 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-110 ${achievement.unlocked ? `shadow-lg ${config.glow}` : 'grayscale opacity-60'
                    } ${achievement.unlocked && achievement.rarity === 'legendary' ? 'animate-pulse' : ''}`}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
            >
                {/* Icon */}
                <div className={`${sizes.icon} ${achievement.unlocked ? '' : 'filter blur-sm'}`}>
                    {achievement.unlocked ? achievement.icon : <Lock className="w-6 h-6 text-gray-400" />}
                </div>

                {/* Rarity Badge */}
                <span className={`${sizes.badge} ${config.badge} text-white font-bold uppercase tracking-wider rounded-full mt-1`}>
                    {achievement.rarity}
                </span>

                {/* Unlock Animation Overlay */}
                {achievement.unlocked && achievement.rarity !== 'common' && (
                    <div className="absolute inset-0 pointer-events-none">
                        <Sparkles className="absolute top-1 right-1 w-4 h-4 text-yellow-400 animate-ping" />
                        <Star className="absolute bottom-1 left-1 w-3 h-3 text-yellow-400 animate-pulse" />
                    </div>
                )}

                {/* Locked Overlay */}
                {!achievement.unlocked && (
                    <div className="absolute inset-0 bg-gray-900 bg-opacity-10 rounded-2xl flex items-center justify-center">
                        <Lock className="w-8 h-8 text-gray-500" />
                    </div>
                )}
            </div>

            {/* Progress Ring (if showing progress) */}
            {showProgress && !achievement.unlocked && (
                <svg className="absolute inset-0 w-full h-full -rotate-90" style={{ pointerEvents: 'none' }}>
                    <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="3"
                    />
                    <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        fill="none"
                        stroke="#4A90E2"
                        strokeWidth="3"
                        strokeDasharray={`${progress * 2.8} 280`}
                        strokeLinecap="round"
                    />
                </svg>
            )}

            {/* Tooltip */}
            {showTooltip && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-gray-900 text-white text-xs rounded-lg p-3 shadow-xl z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <div className="flex items-center space-x-2 mb-1">
                        <Award className="w-4 h-4 text-yellow-400" />
                        <h4 className="font-bold">{achievement.title}</h4>
                    </div>
                    <p className="text-gray-300 mb-2">{achievement.description}</p>

                    {showProgress && !achievement.unlocked && (
                        <div className="border-t border-gray-700 pt-2">
                            <div className="flex justify-between text-[10px] mb-1">
                                <span className="text-gray-400">Tiến độ</span>
                                <span className="font-semibold text-blue-400">
                                    {currentProgress}/{achievement.requirement.value}
                                </span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
                                <div
                                    className="bg-blue-500 h-full rounded-full transition-all duration-500"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                        </div>
                    )}

                    {achievement.unlocked && achievement.unlockedAt && (
                        <div className="border-t border-gray-700 pt-2 text-[10px] text-green-400">
                            ✓ Mở khóa: {new Date(achievement.unlockedAt).toLocaleDateString('vi-VN')}
                        </div>
                    )}

                    {/* Tooltip Arrow */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                </div>
            )}
        </div>
    );
};

export default AchievementBadge;
