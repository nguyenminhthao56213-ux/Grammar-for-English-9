
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import AITutor from './components/AITutor';
import DailyChallenge from './components/DailyChallenge';
import AchievementBadge from './components/AchievementBadge';
import LessonDetail from './pages/LessonDetail';
import { GRAMMAR_TOPICS, HANDBOOK_ENTRIES, ACHIEVEMENTS } from './constants';
import { BookOpen, HelpCircle, Trophy } from 'lucide-react';
import { getOrCreateUser, updateStreak, loadAchievements, saveAchievements, unlockAchievement } from './utils/storage';
import { User, Achievement, GrammarTopic } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<GrammarTopic | null>(null);

  useEffect(() => {
    // Initialize user and update streak
    const currentUser = getOrCreateUser('Học viên');
    const updatedUser = updateStreak();
    setUser(updatedUser);

    // Load or initialize achievements
    let userAchievements = loadAchievements();
    if (userAchievements.length === 0) {
      userAchievements = ACHIEVEMENTS.map(a => ({ ...a }));
      saveAchievements(userAchievements);
    }
    setAchievements(userAchievements);

    // Check for achievement unlocks
    checkAchievements(updatedUser);
  }, []);

  const checkAchievements = (currentUser: User) => {
    const toCheck = achievements.filter(a => !a.unlocked);

    toCheck.forEach(achievement => {
      let shouldUnlock = false;

      switch (achievement.requirement.type) {
        case 'xp':
          shouldUnlock = currentUser.totalXP >= achievement.requirement.value;
          break;
        case 'streak':
          shouldUnlock = currentUser.streak >= achievement.requirement.value;
          break;
        case 'lessons':
          shouldUnlock = currentUser.completedLessons.length >= achievement.requirement.value;
          break;
        case 'quizzes':
          shouldUnlock = currentUser.quizHistory.length >= achievement.requirement.value;
          break;
        case 'perfect_score':
          const perfectScores = currentUser.quizHistory.filter(q => q.score === q.total).length;
          shouldUnlock = perfectScores >= achievement.requirement.value;
          break;
      }

      if (shouldUnlock) {
        const unlocked = unlockAchievement(achievement.id);
        if (unlocked) {
          setAchievements(prev => prev.map(a =>
            a.id === achievement.id ? unlocked : a
          ));
        }
      }
    });
  };

  const handleChallengeComplete = (xpEarned: number) => {
    // Refresh user data after challenge completion
    const updatedUser = getOrCreateUser();
    setUser(updatedUser);
    checkAchievements(updatedUser);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'practice':
        return <Practice />;
      case 'challenges':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Thử thách hàng ngày</h1>
            <DailyChallenge onComplete={handleChallengeComplete} />

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <span>Thành tích của bạn</span>
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {achievements.map(achievement => (
                  <AchievementBadge
                    key={achievement.id}
                    achievement={achievement}
                    size="medium"
                    showProgress={!achievement.unlocked}
                    currentProgress={
                      achievement.requirement.type === 'xp' ? user?.totalXP || 0 :
                        achievement.requirement.type === 'streak' ? user?.streak || 0 :
                          achievement.requirement.type === 'lessons' ? user?.completedLessons.length || 0 :
                            achievement.requirement.type === 'quizzes' ? user?.quizHistory.length || 0 :
                              0
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        );
      case 'ai-tutor':
        return (
          <div className="py-4">
            <AITutor />
          </div>
        );
      case 'lessons':
        // If a lesson is selected, show detail
        if (selectedLesson) {
          return (
            <LessonDetail
              lesson={selectedLesson}
              onBack={() => setSelectedLesson(null)}
              onComplete={() => {
                // Mark lesson as completed
                // TODO: Update user completedLessons
                setSelectedLesson(null);
              }}
            />
          );
        }

        // Otherwise show lessons grid
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Bài giảng lý thuyết</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GRAMMAR_TOPICS.map((topic) => (
                <div key={topic.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">Unit {topic.unit}</span>
                    <BookOpen className="text-blue-200 w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight">{topic.title}</h3>
                  <p className="text-sm text-gray-500 mb-6 line-clamp-2">{topic.description}</p>
                  <div className="space-y-2 mb-6">
                    {topic.structures.slice(0, 2).map((s, i) => (
                      <code key={i} className="block text-[11px] bg-gray-50 text-blue-800 p-2 rounded border border-blue-50 font-mono italic">
                        {s}
                      </code>
                    ))}
                    {topic.structures.length > 2 && (
                      <p className="text-xs text-gray-400 italic">+{topic.structures.length - 2} cấu trúc khác</p>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedLesson(topic)}
                    className="w-full py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                  >
                    Học bài ngay
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'handbook':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800">Sổ tay cấu trúc quan trọng</h2>
              <div className="relative">
                <input type="text" placeholder="Tìm kiếm cấu trúc..." className="pl-10 pr-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs"></i>
              </div>
            </div>
            <div className="divide-y divide-gray-50">
              {HANDBOOK_ENTRIES.map((entry) => (
                <div key={entry.id} className="p-6 hover:bg-blue-50/30 transition-colors group">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg font-bold text-blue-600 font-mono">{entry.structure}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full uppercase tracking-tighter">
                          {entry.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{entry.usage}</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-400 italic">
                        <span className="font-bold text-gray-500">Ex:</span>
                        <span>{entry.example}</span>
                      </div>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-blue-500 hover:bg-blue-100 rounded-lg">
                      <i className="fa-solid fa-bookmark"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
              <HelpCircle className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Tính năng đang phát triển</h2>
            <p className="text-gray-500 max-w-xs">Chức năng này đang được chúng mình hoàn thiện để mang lại trải nghiệm tốt nhất.</p>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold shadow-lg"
            >
              Quay lại trang chủ
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="ml-64 pt-24 pb-12 px-8">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
