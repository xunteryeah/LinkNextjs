// 用户状态
export type UserStatus = 'WORKING' | 'STUDENT' | 'INTERN' | 'LOOKING_FOR_COLLAB'

// 用户意愿
export type UserIntent = 'COLLAB' | 'JOB' | 'CHAT' | 'NONE'

// 用户
export interface User {
  id: string
  name: string
  avatar: string
  bio: string
  status: UserStatus
  tags: string[]           // 技能标签
  acceptStranger: boolean  // 是否接受陌生人打招呼
  intent: UserIntent       // 当前意愿
  activityScore: number    // 活跃度分数
  hackathons: string[]     // 参与的黑客松ID
  projects: string[]       // 参与的项目ID
}

// 项目阶段
export type ProjectStage = 'IDEA' | 'DEMO' | 'LIVE'

// 项目
export interface Project {
  id: string
  name: string
  description: string
  stage: ProjectStage
  tags: string[]           // 赛道+技术标签
  coverImage: string
  likes: number
  hackathonId?: string
  members: ProjectMember[]
  demoUrl?: string
  lastUpdated: string
}

// 项目成员
export interface ProjectMember {
  userId: string
  role: string             // 前端/后端/产品/设计
}

// 黑客松活动
export interface Hackathon {
  id: string
  name: string
  date: string
  location: string
  participants: string[]   // 用户ID
  projects: string[]       // 项目ID
}

// 破冰任务
export interface Mission {
  id: string
  type: 'GREET' | 'CHAT' | 'COLLAB'
  title: string
  description: string
  targetCount: number
  currentCount: number
  reward: string
  completed: boolean
}

// 对话
export interface Conversation {
  id: string
  participants: string[]
  lastMessage: string
  lastTime: string
  unread: number
}

// 破冰话术模板
export interface IcebreakerPrompt {
  hackathon?: string
  project?: string
  purpose: string
}
