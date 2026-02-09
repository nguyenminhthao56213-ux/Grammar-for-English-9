
import React, { useState } from 'react';
import { generatePractice } from '../services/geminiService';
import { Sparkles, Play, Loader2, CheckCircle2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import confetti from 'canvas-confetti';

const Practice: React.FC = () => {
  const [topic, setTopic] = useState('Relative Clauses');
  const [loading, setLoading] = useState(false);
  const [exercise, setExercise] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setExercise(null);
    try {
      const result = await generatePractice(topic);
      setExercise(result);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4A90E2', '#FF9500']
      });
    } catch (e) {
      alert("Lỗi khi tải bài tập.");
    } finally {
      setLoading(false);
    }
  };

  const commonTopics = [
    'Relative Clauses',
    'Reported Speech',
    'Conditional Sentences Type 2',
    'Comparison of Adverbs',
    'Passive Voice',
    'Phrasal Verbs Unit 2'
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="bg-gradient-primary rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h1 className="text-3xl font-bold mb-3 flex items-center">
              <Sparkles className="mr-3 w-8 h-8" />
              Luyện tập với AI
            </h1>
            <p className="text-white/80">
              Chọn một chủ điểm ngữ pháp bạn còn yếu, AI sẽ tự động tạo bài tập trắc nghiệm và giải thích chi tiết dành riêng cho bạn.
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl flex-1 max-w-sm">
            <label className="text-xs font-bold uppercase tracking-wider text-white/60 block mb-2">Chọn chủ điểm</label>
            <select 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-white text-gray-800 rounded-xl px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-400 mb-4"
            >
              {commonTopics.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all flex items-center justify-center space-x-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
              <span>{loading ? 'Đang tạo đề...' : 'Bắt đầu luyện tập'}</span>
            </button>
          </div>
        </div>
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {exercise ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center space-x-2 mb-6 text-green-600">
            <CheckCircle2 className="w-6 h-6" />
            <h2 className="text-xl font-bold">Bài tập đề xuất cho bạn</h2>
          </div>
          <div className="prose prose-blue max-w-none">
            <ReactMarkdown>{exercise}</ReactMarkdown>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-100 flex justify-end">
            <button 
              onClick={handleGenerate}
              className="px-6 py-2 bg-gray-50 text-gray-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Đổi bài tập khác
            </button>
          </div>
        </div>
      ) : !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {commonTopics.map((t, idx) => (
            <button 
              key={idx}
              onClick={() => { setTopic(t); handleGenerate(); }}
              className="group p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-blue-300 hover:shadow-md transition-all text-left"
            >
              <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <PenTool className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-800 mb-1">{t}</h3>
              <p className="text-sm text-gray-400">Tạo ngẫu nhiên 5 câu trắc nghiệm</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const PenTool: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
    <path d="M2 2l5 5"></path>
    <path d="M11 11l5 5"></path>
  </svg>
);

export default Practice;
