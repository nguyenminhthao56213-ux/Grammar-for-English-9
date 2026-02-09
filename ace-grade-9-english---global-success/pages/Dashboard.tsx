
import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { TrendingUp, Award, Clock, Book, Sparkles, Target, Zap } from 'lucide-react';
import SkillRadarChart from '../components/charts/SkillRadarChart';
import ActivityHeatmap from '../components/charts/ActivityHeatmap';
import ProgressRing from '../components/ProgressRing';
import { User } from '../types';

interface DashboardProps {
  user: User | null;
}

const weekData = [
  { name: 'T2', score: 65 },
  { name: 'T3', score: 45 },
  { name: 'T4', score: 85 },
  { name: 'T5', score: 70 },
  { name: 'T6', score: 90 },
  { name: 'T7', score: 55 },
  { name: 'CN', score: 100 },
];

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  // Generate mock skill data
  const skillData = useMemo(() => [
    { skill: 'Grammar', score: 75, maxScore: 100 },
    { skill: 'Vocabulary', score: 85, maxScore: 100 },
    { skill: 'Reading', score: 65, maxScore: 100 },
    { skill: 'Writing', score: 70, maxScore: 100 },
    { skill: 'Listening', score: 80, maxScore: 100 },
    { skill: 'Speaking', score: 60, maxScore: 100 },
  ], []);

  // Generate mock activity data (last 365 days)
  const activityData = useMemo(() => {
    const data = [];
    for (let i = 364; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const count = Math.random() > 0.3 ? Math.floor(Math.random() * 10) : 0;
      data.push({ date: dateStr, count });
    }
    return data;
  }, []);

  // Calculate progress for units
  const unitProgress = [
    { unit: 'Unit 1', progress: 100, color: '#10B981' },
    { unit: 'Unit 2', progress: 75, color: '#4A90E2' },
    { unit: 'Unit 3', progress: 40, color: '#F59E0B' },
  ];

  // AI Recommendations based on weak areas
  const weakSkills = skillData.filter(s => (s.score / s.maxScore) * 100 < 70);
  const recommendations = weakSkills.map(skill => ({
    skill: skill.skill,
    suggestion: getRecommendation(skill.skill),
    icon: getSkillIcon(skill.skill),
  }));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Chào mừng trở lại, {user?.name || 'Học viên'}! 👋
          </h1>
          <p className="text-gray-500 mt-1">Hôm nay bạn muốn học chủ đề gì nào?</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-2">
          <Clock className="w-5 h-5 text-blue-500" />
          <span className="text-sm font-medium text-gray-700">Level {user?.level || 1}</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: TrendingUp, label: 'Total XP', value: user?.totalXP || 0, color: 'text-blue-500', bg: 'bg-blue-50' },
          { icon: Award, label: 'Achievements', value: user?.achievements?.length || 0, color: 'text-orange-500', bg: 'bg-orange-50' },
          { icon: Book, label: 'Bài học hoàn thành', value: user?.completedLessons?.length || 0, color: 'text-green-500', bg: 'bg-green-50' },
          { icon: Clock, label: 'Streak', value: `${user?.streak || 0} ngày`, color: 'text-purple-500', bg: 'bg-purple-50' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800">Kết quả ôn luyện 7 ngày</h3>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Điểm TB: 78.5
            </span>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weekData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#4A90E2" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  cursor={{ stroke: '#4A90E2', strokeWidth: 2 }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#4A90E2"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorScore)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Unit Progress Rings */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Tiến độ các Unit</h3>
          <div className="space-y-4">
            {unitProgress.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <ProgressRing
                  progress={item.progress}
                  size={80}
                  strokeWidth={6}
                  color={item.color}
                  showPercentage={false}
                />
                <div className="flex-1 ml-4">
                  <p className="font-semibold text-gray-800">{item.unit}</p>
                  <p className="text-sm text-gray-500">{item.progress}% hoàn thành</p>
                  <div className="mt-2 w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ width: `${item.progress}%`, backgroundColor: item.color }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skill Radar & AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Radar Chart */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Phân tích kỹ năng</h3>
          <SkillRadarChart data={skillData} size={350} />
        </div>

        {/* AI Recommendations */}
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl border border-purple-100 shadow-sm">
          <div className="flex items-center space-x-2 mb-6">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <h3 className="text-lg font-bold text-gray-800">AI đề xuất cho bạn</h3>
          </div>
          <div className="space-y-4">
            {recommendations.length > 0 ? (
              recommendations.map((rec, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-purple-100">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {rec.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 mb-1">
                        Cải thiện {rec.skill}
                      </p>
                      <p className="text-sm text-gray-600">{rec.suggestion}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Target className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <p className="text-green-700 font-semibold">Xuất sắc!</p>
                <p className="text-sm text-gray-600 mt-1">
                  Bạn đang làm tốt ở tất cả kỹ năng. Tiếp tục phát huy!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Activity Heatmap */}
      <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-800">Hoạt động học tập (365 ngày)</h3>
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-semibold text-gray-700">
              {activityData.filter(d => d.count > 0).length} ngày đã hoạt động
            </span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <ActivityHeatmap data={activityData} width={900} />
        </div>
      </div>
    </div>
  );
};

// Helper functions
function getRecommendation(skill: string): string {
  const recommendations: Record<string, string> = {
    Grammar: 'Luyện tập thêm về Phrasal Verbs và Reported Speech trong Unit 2 và 3.',
    Reading: 'Đọc thêm các bài đọc hiểu và làm quiz để cải thiện tốc độ đọc.',
    Speaking: 'Thực hành nói với AI Tutor và tham gia các bài tập phát âm.',
    Writing: 'Viết thêm các đoạn văn ngắn và nhận phản hồi từ AI.',
    Listening: 'Nghe podcast tiếng Anh và làm bài tập nghe hiểu.',
    Vocabulary: 'Học 10 từ mới mỗi ngày và ôn tập thường xuyên.',
  };
  return recommendations[skill] || 'Tiếp tục luyện tập đều đặn để cải thiện.';
}

function getSkillIcon(skill: string): JSX.Element {
  const icons: Record<string, JSX.Element> = {
    Grammar: <Book className="w-5 h-5 text-purple-600" />,
    Reading: <Book className="w-5 h-5 text-blue-600" />,
    Speaking: <TrendingUp className="w-5 h-5 text-orange-600" />,
    Writing: <TrendingUp className="w-5 h-5 text-green-600" />,
    Listening: <Clock className="w-5 h-5 text-red-600" />,
    Vocabulary: <Award className="w-5 h-5 text-yellow-600" />,
  };
  return icons[skill] || <Target className="w-5 h-5 text-gray-600" />;
}

export default Dashboard;
