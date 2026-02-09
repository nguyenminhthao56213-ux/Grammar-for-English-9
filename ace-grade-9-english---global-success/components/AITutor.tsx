
import React, { useState } from 'react';
import { Send, Sparkles, Loader2, Eraser } from 'lucide-react';
import { askTutor } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

const AITutor: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const response = await askTutor(userMsg);
      setMessages(prev => [...prev, { role: 'ai', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: 'Có lỗi xảy ra, vui lòng kiểm tra lại kết nối.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-200px)] flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-50 bg-gradient-primary text-white flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5" />
          <h2 className="font-bold">Gia sư AI Thông Minh</h2>
        </div>
        <button 
          onClick={() => setMessages([])}
          className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          title="Xóa cuộc trò chuyện"
        >
          <Eraser className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
              <MessageSquare className="w-8 h-8" />
            </div>
            <p className="text-center max-w-xs">
              Chào bạn! Mình là Gia sư AI. Bạn có thắc mắc gì về ngữ pháp lớp 9 không?
            </p>
            <div className="grid grid-cols-2 gap-2 w-full max-w-md">
              <button 
                onClick={() => setInput('Giải thích cấu trúc used to')}
                className="text-xs p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-100 text-left"
              >
                "Giải thích used to"
              </button>
              <button 
                onClick={() => setInput('Làm thế nào để dùng câu điều kiện loại 2?')}
                className="text-xs p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-100 text-left"
              >
                "Câu điều kiện loại 2"
              </button>
            </div>
          </div>
        )}
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              m.role === 'user' 
                ? 'bg-blue-600 text-white shadow-blue-100 shadow-lg' 
                : 'bg-gray-50 text-gray-800 border border-gray-100'
            }`}>
              <div className="prose prose-sm max-w-none">
                 <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-50 rounded-2xl p-4 flex items-center space-x-2 border border-gray-100">
              <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
              <span className="text-sm text-gray-500 italic">Đang suy nghĩ...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Đặt câu hỏi về ngữ pháp tiếng Anh..."
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="absolute right-2 p-2 bg-gradient-primary text-white rounded-lg shadow-md disabled:opacity-50 disabled:shadow-none transition-all hover:scale-105 active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const MessageSquare: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

export default AITutor;
