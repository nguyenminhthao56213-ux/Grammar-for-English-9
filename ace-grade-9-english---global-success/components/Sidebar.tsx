
import React from 'react';
import {
  BookOpen,
  LayoutDashboard,
  PenTool,
  GraduationCap,
  Library,
  LineChart,
  MessageSquare,
  Swords,
  Trophy
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Bảng điều khiển' },
    { id: 'challenges', icon: Trophy, label: 'Thử thách' },
    { id: 'lessons', icon: BookOpen, label: 'Bài giảng lý thuyết' },
    { id: 'practice', icon: PenTool, label: 'Luyện tập' },
    { id: 'exams', icon: GraduationCap, label: 'Đề thi thử 10' },
    { id: 'handbook', icon: Library, label: 'Sổ tay ngữ pháp' },
    { id: 'stats', icon: LineChart, label: 'Tiến độ học tập' },
    { id: 'ai-tutor', icon: MessageSquare, label: 'Gia sư AI' },
    { id: 'battle', icon: Swords, label: 'Thi đấu (Beta)' },
  ];

  return (
    <div className="w-64 h-full bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0 pt-20">
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all ${activeTab === item.id
                ? 'bg-gradient-primary text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
              }`}
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-50">
        <div className="bg-orange-50 p-4 rounded-xl">
          <p className="text-xs font-semibold text-orange-600 mb-1">GLOBAL SUCCESS 9</p>
          <p className="text-[10px] text-orange-400 uppercase tracking-wider">Học theo sách giáo khoa</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
