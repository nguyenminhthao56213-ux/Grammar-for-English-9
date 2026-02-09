
import { GrammarTopic, HandbookEntry, Challenge, Achievement } from './types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'unit1-comparison',
    unit: 1,
    title: 'Local Community - Comparison of Adverbs',
    description: 'Ôn tập và nâng cao so sánh hơn của trạng từ.',
    content: 'Trạng từ thường có quy tắc so sánh tương tự tính từ. Với trạng từ ngắn, thêm -er. Với trạng từ dài, dùng more + adv...',
    structures: ['S + V + Adv-er + than + Object', 'S + V + more + Adv + than + Object']
  },
  {
    id: 'unit2-phrasal-verbs',
    unit: 2,
    title: 'City Life - Phrasal Verbs',
    description: 'Các cụm động từ phổ biến về đời sống thành thị.',
    content: 'Cụm động từ là sự kết hợp giữa một động từ và một giới từ hoặc trạng từ...',
    structures: ['get on with', 'pull down', 'set up', 'turn down', 'find out']
  },
  {
    id: 'unit3-reported-speech',
    unit: 3,
    title: 'Teen Stress - Reported Speech',
    description: 'Câu gián tiếp với từ để hỏi trước To-infinitive.',
    content: 'Dùng để tường thuật các câu hỏi hoặc lời khuyên: Question words + to V...',
    structures: ['S + asked/wondered + WH-word + to V', 'S + didn\'t know + what to do']
  }
];

export const HANDBOOK_ENTRIES: HandbookEntry[] = [
  {
    id: 'h1',
    structure: 'Used to + V-inf',
    usage: 'Diễn tả thói quen hoặc trạng thái trong quá khứ không còn ở hiện tại.',
    example: 'I used to play marbles when I was young.',
    category: 'Tenses'
  },
  {
    id: 'h2',
    structure: 'Suggested + V-ing / That S + should V',
    usage: 'Đưa ra lời gợi ý.',
    example: 'I suggest going to the cinema. / I suggest that we should go to the cinema.',
    category: 'Clauses'
  },
  {
    id: 'h3',
    structure: 'Relative Clauses (Who, Whom, Which, That, Whose)',
    usage: 'Mệnh đề quan hệ dùng để bổ nghĩa cho danh từ đứng trước.',
    example: 'The man who is wearing a red shirt is my uncle.',
    category: 'Clauses'
  }
];

export const DAILY_CHALLENGES: Challenge[] = [
  {
    id: 'challenge-1',
    title: '⚡ Quick Grammar Quiz',
    description: 'Hoàn thành 5 câu hỏi ngữ pháp ngẫu nhiên',
    type: 'quiz',
    difficulty: 'easy',
    xpReward: 50,
    completed: false,
  },
  {
    id: 'challenge-2',
    title: '🎯 Phrasal Verbs Master',
    description: 'Trả lời đúng 5/5 câu về Phrasal Verbs',
    type: 'quiz',
    difficulty: 'medium',
    xpReward: 100,
    topicId: 'unit2-phrasal-verbs',
    completed: false,
  },
  {
    id: 'challenge-3',
    title: '📚 Complete a Lesson',
    description: 'Hoàn thành một bài học bất kỳ',
    type: 'lesson',
    difficulty: 'easy',
    xpReward: 75,
    completed: false,
  },
  {
    id: 'challenge-4',
    title: '🔥 Perfect Score',
    description: 'Đạt 100% trong một bài quiz',
    type: 'quiz',
    difficulty: 'hard',
    xpReward: 150,
    completed: false,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-first-steps',
    title: 'First Steps',
    description: 'Hoàn thành bài học đầu tiên',
    icon: '🎓',
    rarity: 'common',
    requirement: { type: 'lessons', value: 1 },
    unlocked: false,
  },
  {
    id: 'ach-week-warrior',
    title: 'Week Warrior',
    description: 'Học liên tục 7 ngày',
    icon: '🔥',
    rarity: 'rare',
    requirement: { type: 'streak', value: 7 },
    unlocked: false,
  },
  {
    id: 'ach-century-club',
    title: 'Century Club',
    description: 'Đạt 1000 XP',
    icon: '💯',
    rarity: 'epic',
    requirement: { type: 'xp', value: 1000 },
    unlocked: false,
  },
  {
    id: 'ach-quiz-master',
    title: 'Quiz Master',
    description: 'Hoàn thành 50 bài quiz',
    icon: '🏆',
    rarity: 'epic',
    requirement: { type: 'quizzes', value: 50 },
    unlocked: false,
  },
  {
    id: 'ach-perfectionist',
    title: 'Perfectionist',
    description: 'Đạt điểm 100% trong 10 bài quiz',
    icon: '⭐',
    rarity: 'legendary',
    requirement: { type: 'perfect_score', value: 10 },
    unlocked: false,
  },
  {
    id: 'ach-month-champion',
    title: 'Month Champion',
    description: 'Học liên tục 30 ngày',
    icon: '👑',
    rarity: 'legendary',
    requirement: { type: 'streak', value: 30 },
    unlocked: false,
  },
];
