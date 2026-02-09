
import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Lightbulb, CheckCircle, Play, MessageSquare, BookmarkPlus, Bookmark } from 'lucide-react';
import { GrammarTopic } from '../types';
import InteractiveQuiz from '../components/InteractiveQuiz';
import { askTutor } from '../services/geminiService';

interface LessonDetailProps {
    lesson: GrammarTopic;
    onBack: () => void;
    onComplete?: () => void;
}

const LessonDetail: React.FC<LessonDetailProps> = ({ lesson, onBack, onComplete }) => {
    const [activeSection, setActiveSection] = useState<'theory' | 'practice' | 'quiz'>('theory');
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [aiExplanation, setAiExplanation] = useState<string>('');
    const [isLoadingAI, setIsLoadingAI] = useState(false);
    const [selectedStructure, setSelectedStructure] = useState<string | null>(null);

    // Mock quiz questions for the lesson
    const quizQuestions = [
        {
            text: 'Which sentence uses the correct phrasal verb?',
            options: [
                'I will look up the word in the dictionary.',
                'I will look the word up in dictionary.',
                'I will look word up in the dictionary.',
                'I will looking up word in dictionary.',
            ],
            correctAnswer: 0,
            explanation: '"Look up" là phrasal verb, có thể tách: "look the word up" hoặc "look up the word". Cả hai đều đúng, nhưng đáp án A tự nhiên hơn.',
        },
        {
            text: 'Choose the correct form: "She suggested _____ to the cinema."',
            options: [
                'to go',
                'going',
                'go',
                'went',
            ],
            correctAnswer: 1,
            explanation: 'Sau "suggest" ta dùng V-ing: "suggest + V-ing". Đáp án đúng là "going".',
        },
        {
            text: 'Complete: "I used to _____ tennis every weekend."',
            options: [
                'playing',
                'play',
                'played',
                'plays',
            ],
            correctAnswer: 1,
            explanation: '"used to" + V(infinitive) để diễn tả thói quen trong quá khứ không còn ở hiện tại.',
        },
    ];

    const handleAskAI = async (structure: string) => {
        setSelectedStructure(structure);
        setIsLoadingAI(true);
        setAiExplanation('');

        try {
            const prompt = `Giải thích chi tiết về cấu trúc ngữ pháp "${structure}" trong tiếng Anh. Bao gồm:
1. Cách dùng
2. Công thức
3. 2-3 ví dụ cụ thể
4. Lưu ý khi sử dụng
Trả lời bằng tiếng Việt, ngắn gọn và dễ hiểu.`;

            const response = await askTutor(prompt);
            setAiExplanation(response);
        } catch (error) {
            setAiExplanation('Xin lỗi, không thể kết nối AI. Vui lòng thử lại sau.');
        } finally {
            setIsLoadingAI(false);
        }
    };

    const handleQuizComplete = (score: number, total: number) => {
        if (score >= total * 0.7) {
            // Mark lesson as completed
            if (onComplete) {
                onComplete();
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
                <div className="max-w-4xl mx-auto">
                    <button
                        onClick={onBack}
                        className="flex items-center space-x-2 mb-4 hover:opacity-80 transition-opacity"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span className="font-medium">Quay lại</span>
                    </button>

                    <div className="flex justify-between items-start">
                        <div className="flex-1">
                            <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                                Unit {lesson.unit}
                            </span>
                            <h1 className="text-3xl font-bold mt-3 mb-2">{lesson.title}</h1>
                            <p className="text-blue-100">{lesson.description}</p>
                        </div>

                        <button
                            onClick={() => setIsBookmarked(!isBookmarked)}
                            className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                        >
                            {isBookmarked ? (
                                <Bookmark className="w-6 h-6 fill-current" />
                            ) : (
                                <BookmarkPlus className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-4xl mx-auto px-8">
                    <div className="flex space-x-8">
                        {[
                            { id: 'theory', label: 'Lý thuyết', icon: BookOpen },
                            { id: 'practice', label: 'Luyện tập', icon: Play },
                            { id: 'quiz', label: 'Kiểm tra', icon: CheckCircle },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveSection(tab.id as any)}
                                className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${activeSection === tab.id
                                        ? 'border-blue-600 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                <tab.icon className="w-5 h-5" />
                                <span className="font-semibold">{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto p-8">
                {activeSection === 'theory' && (
                    <div className="space-y-6">
                        {/* Main Content */}
                        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Nội dung bài học</h2>
                            <p className="text-gray-700 leading-relaxed mb-6">{lesson.content}</p>

                            {/* Key Structures */}
                            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                                <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center space-x-2">
                                    <Lightbulb className="w-5 h-5" />
                                    <span>Cấu trúc quan trọng</span>
                                </h3>
                                <div className="space-y-3">
                                    {lesson.structures.map((structure, idx) => (
                                        <div key={idx} className="bg-white rounded-lg p-4 border border-blue-100">
                                            <div className="flex items-center justify-between">
                                                <code className="text-sm font-mono text-blue-800 flex-1">
                                                    {structure}
                                                </code>
                                                <button
                                                    onClick={() => handleAskAI(structure)}
                                                    className="ml-4 flex items-center space-x-1 px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm font-semibold"
                                                >
                                                    <MessageSquare className="w-4 h-4" />
                                                    <span>Hỏi AI</span>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* AI Explanation */}
                        {selectedStructure && (
                            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 border border-purple-100 shadow-sm">
                                <div className="flex items-center space-x-2 mb-4">
                                    <MessageSquare className="w-6 h-6 text-purple-600" />
                                    <h3 className="text-lg font-bold text-gray-800">
                                        AI giải thích: <code className="text-purple-600">{selectedStructure}</code>
                                    </h3>
                                </div>

                                {isLoadingAI ? (
                                    <div className="flex items-center space-x-3 text-gray-600">
                                        <div className="animate-spin w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full"></div>
                                        <span>AI đang suy nghĩ...</span>
                                    </div>
                                ) : aiExplanation ? (
                                    <div className="prose prose-sm max-w-none bg-white rounded-xl p-6">
                                        <div className="text-gray-700 whitespace-pre-wrap">{aiExplanation}</div>
                                    </div>
                                ) : null}
                            </div>
                        )}

                        {/* Examples Section */}
                        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Ví dụ minh họa</h3>
                            <div className="space-y-4">
                                {[
                                    'I used to play football when I was young.',
                                    'She suggested going to the beach.',
                                    'They are looking forward to meeting you.',
                                ].map((example, idx) => (
                                    <div key={idx} className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg border border-green-100">
                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                        <p className="text-gray-700 italic">{example}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'practice' && (
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Bài luyện tập</h2>
                            <p className="text-gray-600 mb-6">
                                Hoàn thành các bài tập dưới đây để củng cố kiến thức. Bạn có thể hỏi AI bất cứ lúc nào!
                            </p>

                            <div className="space-y-6">
                                {/* Exercise 1: Fill in the blank */}
                                <div className="border-l-4 border-blue-500 pl-6 py-4">
                                    <h4 className="font-semibold text-gray-800 mb-3">Bài 1: Điền vào chỗ trống</h4>
                                    <div className="space-y-3">
                                        <p className="text-gray-700">
                                            1. I _______ (use to / used to) live in Hanoi.
                                        </p>
                                        <p className="text-gray-700">
                                            2. She suggested _______ (to go / going) to the museum.
                                        </p>
                                        <p className="text-gray-700">
                                            3. They are looking _______ (for / forward) to the party.
                                        </p>
                                    </div>
                                </div>

                                {/* Exercise 2: Correct the mistakes */}
                                <div className="border-l-4 border-orange-500 pl-6 py-4">
                                    <h4 className="font-semibold text-gray-800 mb-3">Bài 2: Sửa lỗi sai</h4>
                                    <div className="space-y-3">
                                        <p className="text-gray-700">
                                            1. I used to playing tennis every weekend. ❌
                                        </p>
                                        <p className="text-gray-700">
                                            2. He suggested to watch a movie. ❌
                                        </p>
                                        <p className="text-gray-700">
                                            3. We are looking forward to see you. ❌
                                        </p>
                                    </div>
                                </div>

                                {/* AI Help Button */}
                                <button
                                    onClick={() => handleAskAI('Hướng dẫn làm bài tập ' + lesson.title)}
                                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
                                >
                                    <MessageSquare className="w-5 h-5" />
                                    <span>Cần trợ giúp? Hỏi AI ngay!</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'quiz' && (
                    <InteractiveQuiz
                        questions={quizQuestions}
                        onComplete={handleQuizComplete}
                        timeLimit={30}
                        title={`Quiz: ${lesson.title}`}
                    />
                )}
            </div>
        </div>
    );
};

export default LessonDetail;
