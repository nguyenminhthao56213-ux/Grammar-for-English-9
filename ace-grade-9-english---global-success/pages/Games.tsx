
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SentenceBuilder from '../components/games/SentenceBuilder';
import { Gamepad2, Trophy, Star } from 'lucide-react';

const games = [
    {
        id: 1,
        prompt: 'Sắp xếp câu đúng với cấu trúc "used to"',
        correctSentence: ['I', 'used', 'to', 'play', 'football', 'every', 'weekend'],
        difficulty: 'easy',
    },
    {
        id: 2,
        prompt: 'Tạo câu với "suggest + V-ing"',
        correctSentence: ['She', 'suggested', 'going', 'to', 'the', 'cinema'],
        difficulty: 'medium',
    },
    {
        id: 3,
        prompt: 'Hoàn thành câu với phrasal verb "look forward to"',
        correctSentence: ['We', 'are', 'looking', 'forward', 'to', 'meeting', 'you'],
        difficulty: 'hard',
    },
];

const Games: React.FC = () => {
    const [currentGame, setCurrentGame] = useState(0);
    const [score, setScore] = useState(0);
    const [completedGames, setCompletedGames] = useState<Set<number>>(new Set());

    const handleGameComplete = (isCorrect: boolean) => {
        if (isCorrect && !completedGames.has(games[currentGame].id)) {
            setScore(score + 10);
            setCompletedGames(new Set([...completedGames, games[currentGame].id]));
        }
    };

    const difficultyColors = {
        easy: 'bg-green-100 text-green-700',
        medium: 'bg-orange-100 text-orange-700',
        hard: 'bg-red-100 text-red-700',
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center space-x-3">
                        <Gamepad2 className="w-8 h-8 text-purple-600" />
                        <span>Trò chơi ngữ pháp</span>
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Luyện tập ngữ pháp qua trò chơi tương tác
                    </p>
                </div>

                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                    <div className="flex items-center space-x-2">
                        <Trophy className="w-6 h-6" />
                        <div>
                            <p className="text-xs font-medium opacity-90">Điểm số</p>
                            <p className="text-2xl font-bold">{score}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Game Tabs */}
            <div className="flex space-x-4 overflow-x-auto pb-2">
                {games.map((game, idx) => (
                    <motion.button
                        key={game.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentGame(idx)}
                        className={`flex-shrink-0 px-6 py-3 rounded-xl font-semibold transition-all flex items-center space-x-2 ${currentGame === idx
                                ? 'bg-purple-600 text-white shadow-lg'
                                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-purple-300'
                            }`}
                    >
                        <span>Game {game.id}</span>
                        {completedGames.has(game.id) && (
                            <Star className="w-4 h-4 fill-current text-yellow-300" />
                        )}
                        <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColors[game.difficulty]}`}>
                            {game.difficulty}
                        </span>
                    </motion.button>
                ))}
            </div>

            {/* Current Game */}
            <div className="mt-6">
                <SentenceBuilder
                    key={games[currentGame].id}
                    prompt={games[currentGame].prompt}
                    correctSentence={games[currentGame].correctSentence}
                    onComplete={handleGameComplete}
                />
            </div>

            {/* Progress */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Tiến độ</h3>
                <div className="space-y-3">
                    {games.map((game, idx) => (
                        <div key={game.id} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center ${completedGames.has(game.id)
                                            ? 'bg-green-500 text-white'
                                            : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                                        }`}
                                >
                                    {completedGames.has(game.id) ? (
                                        <Star className="w-4 h-4 fill-current" />
                                    ) : (
                                        <span className="text-sm font-bold">{idx + 1}</span>
                                    )}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-800 dark:text-white">
                                        Game {game.id}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {game.difficulty}
                                    </p>
                                </div>
                            </div>
                            <span className={`text-xs px-3 py-1 rounded-full ${difficultyColors[game.difficulty]}`}>
                                {game.difficulty.toUpperCase()}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Hoàn thành
                        </span>
                        <span className="text-lg font-bold text-purple-600">
                            {completedGames.size}/{games.length}
                        </span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(completedGames.size / games.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Games;
