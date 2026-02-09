
import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Clock, Award, Zap, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question } from '../types';

interface InteractiveQuizProps {
    questions: Question[];
    onComplete: (score: number, total: number) => void;
    timeLimit?: number; // seconds per question
    title?: string;
}

const InteractiveQuiz: React.FC<InteractiveQuizProps> = ({
    questions,
    onComplete,
    timeLimit,
    title = 'Quiz',
}) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(timeLimit || 0);
    const [quizComplete, setQuizComplete] = useState(false);
    const [answers, setAnswers] = useState<boolean[]>([]);

    const currentQuestion = questions[currentQuestionIndex];

    useEffect(() => {
        if (!timeLimit || showExplanation || quizComplete) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    handleTimeOut();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [currentQuestionIndex, showExplanation, quizComplete]);

    const handleTimeOut = () => {
        setSelectedAnswer(-1); // -1 indicates timeout
        setShowExplanation(true);
        setAnswers([...answers, false]);
    };

    const handleAnswerSelect = (answerIndex: number) => {
        if (showExplanation) return;

        setSelectedAnswer(answerIndex);
        const isCorrect = answerIndex === currentQuestion.correctAnswer;

        if (isCorrect) {
            setScore(score + 1);
        }

        setAnswers([...answers, isCorrect]);
        setShowExplanation(true);
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedAnswer(null);
            setShowExplanation(false);
            setTimeLeft(timeLimit || 0);
        } else {
            setQuizComplete(true);
            const finalScore = score + (selectedAnswer === currentQuestion.correctAnswer ? 0 : 0);
            onComplete(finalScore, questions.length);

            // Confetti for perfect score
            if (finalScore === questions.length) {
                confetti({
                    particleCount: 200,
                    spread: 100,
                    origin: { y: 0.6 },
                    colors: ['#4A90E2', '#FF9500', '#34C759', '#FFD700']
                });
            }
        }
    };

    if (quizComplete) {
        const percentage = (score / questions.length) * 100;
        const isPerfect = score === questions.length;
        const isGood = percentage >= 80;
        const isOkay = percentage >= 60;

        return (
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg text-center max-w-2xl mx-auto">
                <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${isPerfect ? 'bg-gradient-to-br from-yellow-400 to-orange-400' :
                        isGood ? 'bg-gradient-to-br from-green-400 to-emerald-400' :
                            isOkay ? 'bg-gradient-to-br from-blue-400 to-cyan-400' :
                                'bg-gradient-to-br from-gray-400 to-gray-500'
                    }`}>
                    <Award className="w-12 h-12 text-white" />
                </div>

                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    {isPerfect ? '🎉 Hoàn hảo!' :
                        isGood ? '✨ Xuất sắc!' :
                            isOkay ? '👍 Tốt lắm!' :
                                '💪 Cố gắng thêm!'}
                </h2>

                <p className="text-gray-600 mb-6">
                    Bạn đã trả lời đúng <span className="font-bold text-blue-600">{score}/{questions.length}</span> câu
                </p>

                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <div className="flex justify-around text-center">
                        <div>
                            <p className="text-sm text-gray-500">Điểm số</p>
                            <p className="text-2xl font-bold text-blue-600">{percentage.toFixed(0)}%</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Thời gian</p>
                            <p className="text-2xl font-bold text-purple-600">
                                {timeLimit ? `${Math.floor((questions.length * timeLimit - timeLeft) / 60)}:${((questions.length * timeLimit - timeLeft) % 60).toString().padStart(2, '0')}` : '--'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Streak</p>
                            <p className="text-2xl font-bold text-green-600">{Math.max(...getStreaks(answers))}</p>
                        </div>
                    </div>
                </div>

                <div className="flex space-x-4">
                    <button
                        onClick={() => window.location.reload()}
                        className="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
                    >
                        Làm lại
                    </button>
                    <button
                        onClick={() => window.history.back()}
                        className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                    >
                        Tiếp tục học
                    </button>
                </div>
            </div>
        );
    }

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-lg max-w-3xl mx-auto overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">{title}</h2>
                    <div className="flex items-center space-x-4">
                        {timeLimit && (
                            <div className={`flex items-center space-x-2 ${timeLeft <= 10 ? 'animate-pulse text-red-300' : ''}`}>
                                <Clock className="w-5 h-5" />
                                <span className="font-mono text-lg font-bold">{timeLeft}s</span>
                            </div>
                        )}
                        <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                            {currentQuestionIndex + 1}/{questions.length}
                        </span>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                    <div
                        className="bg-white h-full rounded-full transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                    ></div>
                </div>
            </div>

            {/* Question */}
            <div className="p-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-6 leading-relaxed">
                    {currentQuestion.text}
                </h3>

                {/* Options */}
                <div className="space-y-3 mb-6">
                    {currentQuestion.options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrectAnswer = index === currentQuestion.correctAnswer;
                        const showAsCorrect = showExplanation && isCorrectAnswer;
                        const showAsWrong = showExplanation && isSelected && !isCorrect;

                        return (
                            <button
                                key={index}
                                onClick={() => handleAnswerSelect(index)}
                                disabled={showExplanation}
                                className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between group ${showAsCorrect ? 'bg-green-50 border-green-500' :
                                        showAsWrong ? 'bg-red-50 border-red-500' :
                                            isSelected ? 'border-blue-500 bg-blue-50' :
                                                'border-gray-200 hover:border-blue-300 hover:bg-blue-50/50'
                                    } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                <span className={`font-medium ${showAsCorrect ? 'text-green-700' :
                                        showAsWrong ? 'text-red-700' :
                                            isSelected ? 'text-blue-700' :
                                                'text-gray-700'
                                    }`}>
                                    {option}
                                </span>

                                {showAsCorrect && <CheckCircle2 className="w-6 h-6 text-green-600" />}
                                {showAsWrong && <XCircle className="w-6 h-6 text-red-600" />}
                            </button>
                        );
                    })}
                </div>

                {/* Explanation */}
                {showExplanation && (
                    <div className={`p-4 rounded-xl border-2 mb-6 animate-in slide-in-from-bottom-4 duration-300 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'
                        }`}>
                        <div className="flex items-start space-x-3">
                            {isCorrect ? (
                                <Zap className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            ) : (
                                <XCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                            )}
                            <div className="flex-1">
                                <p className={`font-semibold mb-1 ${isCorrect ? 'text-green-700' : 'text-orange-700'}`}>
                                    {isCorrect ? 'Chính xác!' : 'Chưa đúng!'}
                                </p>
                                <p className="text-sm text-gray-700">{currentQuestion.explanation}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Next Button */}
                {showExplanation && (
                    <button
                        onClick={handleNext}
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
                    >
                        <span>{currentQuestionIndex < questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}</span>
                        <ArrowRight className="w-5 h-5" />
                    </button>
                )}
            </div>
        </div>
    );
};

// Helper function to calculate streaks
function getStreaks(answers: boolean[]): number[] {
    const streaks: number[] = [];
    let currentStreak = 0;

    for (const answer of answers) {
        if (answer) {
            currentStreak++;
        } else {
            if (currentStreak > 0) streaks.push(currentStreak);
            currentStreak = 0;
        }
    }
    if (currentStreak > 0) streaks.push(currentStreak);

    return streaks.length > 0 ? streaks : [0];
}

export default InteractiveQuiz;
