
import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { CheckCircle, XCircle, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Word {
    id: string;
    text: string;
}

interface SentenceBuilderProps {
    prompt: string;
    correctSentence: string[];
    onComplete?: (isCorrect: boolean) => void;
}

const SentenceBuilder: React.FC<SentenceBuilderProps> = ({
    prompt,
    correctSentence,
    onComplete,
}) => {
    const [words, setWords] = useState<Word[]>(() =>
        correctSentence
            .map((word, i) => ({ id: `${word}-${i}`, text: word }))
            .sort(() => Math.random() - 0.5)
    );
    const [isChecked, setIsChecked] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    const checkAnswer = () => {
        const userSentence = words.map(w => w.text).join(' ');
        const correct = correctSentence.join(' ');
        const result = userSentence === correct;

        setIsCorrect(result);
        setIsChecked(true);

        if (result) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#4A90E2', '#34C759', '#FFD700']
            });

            if (onComplete) {
                setTimeout(() => onComplete(true), 1000);
            }
        }
    };

    const reset = () => {
        setWords(words.sort(() => Math.random() - 0.5));
        setIsChecked(false);
        setIsCorrect(false);
    };

    return (
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-100 shadow-lg">
            {/* Header */}
            <div className="flex items-center space-x-2 mb-6">
                <Sparkles className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-bold text-gray-800">Trò chơi xếp câu</h3>
            </div>

            {/* Prompt */}
            <div className="bg-white rounded-xl p-4 mb-6 border border-purple-100">
                <p className="text-gray-700 font-medium">{prompt}</p>
            </div>

            {/* Drag & Drop Area */}
            <div className="bg-white rounded-xl p-6 mb-6 min-h-[120px] border-2 border-dashed border-purple-200">
                <Reorder.Group
                    axis="x"
                    values={words}
                    onReorder={setWords}
                    className="flex flex-wrap gap-3 items-center"
                >
                    {words.map((word) => (
                        <Reorder.Item
                            key={word.id}
                            value={word}
                            className="cursor-grab active:cursor-grabbing"
                        >
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`px-4 py-2 rounded-lg font-semibold shadow-md transition-colors ${isChecked
                                        ? isCorrect
                                            ? 'bg-green-100 text-green-700 border-2 border-green-300'
                                            : 'bg-red-50 text-red-700 border-2 border-red-200'
                                        : 'bg-blue-100 text-blue-700 border-2 border-blue-200 hover:bg-blue-200'
                                    }`}
                            >
                                {word.text}
                            </motion.div>
                        </Reorder.Item>
                    ))}
                </Reorder.Group>
            </div>

            {/* Feedback */}
            {isChecked && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl mb-6 border-2 ${isCorrect
                            ? 'bg-green-50 border-green-300'
                            : 'bg-orange-50 border-orange-300'
                        }`}
                >
                    <div className="flex items-center space-x-3">
                        {isCorrect ? (
                            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                        ) : (
                            <XCircle className="w-6 h-6 text-orange-600 flex-shrink-0" />
                        )}
                        <div>
                            <p className={`font-semibold ${isCorrect ? 'text-green-700' : 'text-orange-700'}`}>
                                {isCorrect ? '🎉 Chính xác!' : '❌ Chưa đúng!'}
                            </p>
                            {!isCorrect && (
                                <p className="text-sm text-gray-600 mt-1">
                                    Đáp án đúng: <span className="font-semibold">{correctSentence.join(' ')}</span>
                                </p>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Actions */}
            <div className="flex space-x-3">
                {!isChecked ? (
                    <button
                        onClick={checkAnswer}
                        className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
                    >
                        <CheckCircle className="w-5 h-5" />
                        <span>Kiểm tra</span>
                    </button>
                ) : (
                    <button
                        onClick={reset}
                        className="flex-1 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                    >
                        <RotateCcw className="w-5 h-5" />
                        <span>Thử lại</span>
                    </button>
                )}
            </div>

            {/* Hint */}
            <p className="text-xs text-gray-500 text-center mt-4">
                💡 Kéo thả các từ để sắp xếp thành câu đúng
            </p>
        </div>
    );
};

export default SentenceBuilder;
