import { create } from 'zustand'
import { User, Project, Mission, Conversation } from '@/types'
import { mockUsers, mockProjects, mockMissions, mockConversations } from '@/lib/mock-data'

interface AppState {
  // 当前用户
  currentUser: User | null
  setCurrentUser: (user: User) => void
  
  // 项目列表（用于滑动）
  swipeProjects: Project[]
  likeProject: (id: string) => void
  skipProject: (id: string) => void
  
  // 任务
  missions: Mission[]
  completeMission: (id: string) => void
  
  // 对话
  conversations: Conversation[]
  
  // 收藏的项目
  likedProjects: string[]
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: mockUsers[0],
  setCurrentUser: (user) => set({ currentUser: user }),
  
  swipeProjects: [...mockProjects],
  likeProject: (id) => set((state) => ({
    swipeProjects: state.swipeProjects.filter(p => p.id !== id),
    likedProjects: [...state.likedProjects, id],
  })),
  skipProject: (id) => set((state) => ({
    swipeProjects: state.swipeProjects.filter(p => p.id !== id),
  })),
  
  missions: mockMissions,
  completeMission: (id) => set((state) => ({
    missions: state.missions.map(m => 
      m.id === id ? { ...m, completed: true } : m
    ),
  })),
  
  conversations: mockConversations,
  likedProjects: [],
}))
