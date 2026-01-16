import { User, Project, Hackathon, Mission, Conversation } from '@/types'

export const mockUsers: User[] = [
  {
    id: '1',
    name: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhang',
    bio: '全栈开发者，热爱AI和Web3，正在寻找志同道合的伙伴一起做点有意思的事',
    status: 'LOOKING_FOR_COLLAB',
    tags: ['React', 'Node.js', 'AI', 'Web3'],
    acceptStranger: true,
    intent: 'COLLAB',
    activityScore: 95,
    hackathons: ['h1', 'h2'],
    projects: ['p1'],
  },
  {
    id: '2',
    name: '李四',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=li',
    bio: '产品经理，专注教育科技领域，喜欢从0到1打造产品',
    status: 'WORKING',
    tags: ['产品设计', '教育', 'B端', '用户研究'],
    acceptStranger: true,
    intent: 'CHAT',
    activityScore: 88,
    hackathons: ['h1'],
    projects: ['p1', 'p2'],
  },
  {
    id: '3',
    name: '王五',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang',
    bio: '设计师 / 独立开发者，擅长UI/UX设计和前端开发',
    status: 'STUDENT',
    tags: ['UI设计', 'Figma', 'React', 'TailwindCSS'],
    acceptStranger: true,
    intent: 'JOB',
    activityScore: 72,
    hackathons: ['h2'],
    projects: ['p3'],
  },
  {
    id: '4',
    name: '赵六',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhao',
    bio: '后端工程师，专注高并发系统设计，对分布式系统有深入研究',
    status: 'INTERN',
    tags: ['Go', 'Kubernetes', '分布式', '数据库'],
    acceptStranger: false,
    intent: 'NONE',
    activityScore: 65,
    hackathons: ['h1', 'h2'],
    projects: ['p2'],
  },
]

export const mockProjects: Project[] = [
  {
    id: 'p1',
    name: 'AI学习助手',
    description: '基于GPT的个性化学习辅导工具，通过AI分析学习习惯，提供定制化学习计划和实时答疑',
    stage: 'DEMO',
    tags: ['AI', '教育', 'Web', 'GPT'],
    coverImage: 'https://picsum.photos/seed/ai-learn/400/300',
    likes: 42,
    hackathonId: 'h1',
    members: [
      { userId: '1', role: '全栈开发' },
      { userId: '2', role: '产品经理' },
    ],
    demoUrl: 'https://demo.example.com',
    lastUpdated: '2024-01-15',
  },
  {
    id: 'p2',
    name: '老年人健康管家',
    description: '面向老年人的健康监测与提醒应用，支持用药提醒、健康数据追踪、紧急呼叫等功能',
    stage: 'IDEA',
    tags: ['健康', '老年人', '小程序', 'IoT'],
    coverImage: 'https://picsum.photos/seed/health/400/300',
    likes: 28,
    hackathonId: 'h1',
    members: [
      { userId: '2', role: '产品经理' },
      { userId: '4', role: '后端开发' },
    ],
    lastUpdated: '2024-01-10',
  },
  {
    id: 'p3',
    name: '碳足迹追踪器',
    description: '帮助用户追踪日常碳排放，提供减碳建议，支持碳积分兑换',
    stage: 'LIVE',
    tags: ['环保', '工具', 'App', '游戏化'],
    coverImage: 'https://picsum.photos/seed/carbon/400/300',
    likes: 156,
    hackathonId: 'h2',
    members: [
      { userId: '3', role: 'UI设计 & 前端' },
    ],
    demoUrl: 'https://carbon.example.com',
    lastUpdated: '2024-01-20',
  },
]

export const mockHackathons: Hackathon[] = [
  {
    id: 'h1',
    name: 'AI创新黑客松 2024',
    date: '2024-01-06',
    location: '北京·中关村',
    participants: ['1', '2', '4'],
    projects: ['p1', 'p2'],
  },
  {
    id: 'h2',
    name: '可持续发展创意马拉松',
    date: '2024-01-13',
    location: '上海·张江',
    participants: ['1', '3', '4'],
    projects: ['p3'],
  },
]

export const mockMissions: Mission[] = [
  {
    id: 'm1',
    type: 'GREET',
    title: '破冰达人',
    description: '向3位同场黑客松选手打招呼',
    targetCount: 3,
    currentCount: 1,
    reward: '🏅 破冰徽章',
    completed: false,
  },
  {
    id: 'm2',
    type: 'CHAT',
    title: '深度交流',
    description: '与1位新朋友进行5轮以上对话',
    targetCount: 1,
    currentCount: 0,
    reward: '⬆️ 曝光度+10%',
    completed: false,
  },
]

export const mockConversations: Conversation[] = [
  {
    id: 'c1',
    participants: ['1', '2'],
    lastMessage: '好的，我们明天下午3点线上聊一下项目细节',
    lastTime: '10:30',
    unread: 2,
  },
]

// 工具函数
export const getUserById = (id: string) => mockUsers.find(u => u.id === id)
export const getProjectById = (id: string) => mockProjects.find(p => p.id === id)
export const getHackathonById = (id: string) => mockHackathons.find(h => h.id === id)
