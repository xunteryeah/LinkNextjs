'use client'
import { UserStatus, UserIntent } from '@/types'

const statusConfig: Record<UserStatus, { label: string; color: string }> = {
  WORKING: { label: '工作中', color: 'bg-blue-100 text-blue-700' },
  STUDENT: { label: '在校', color: 'bg-green-100 text-green-700' },
  INTERN: { label: '实习中', color: 'bg-yellow-100 text-yellow-700' },
  LOOKING_FOR_COLLAB: { label: '找合作', color: 'bg-purple-100 text-purple-700' },
}

const intentConfig: Record<UserIntent, { label: string; icon: string }> = {
  COLLAB: { label: '寻找合作', icon: '🤝' },
  JOB: { label: '求职中', icon: '💼' },
  CHAT: { label: '开放交流', icon: '💬' },
  NONE: { label: '', icon: '' },
}

export function StatusBadge({ status }: { status: UserStatus }) {
  const config = statusConfig[status]
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  )
}

export function IntentBadge({ intent }: { intent: UserIntent }) {
  if (intent === 'NONE') return null
  const config = intentConfig[intent]
  return (
    <span className="px-2 py-0.5 rounded-full text-xs bg-orange-100 text-orange-700">
      {config.icon} {config.label}
    </span>
  )
}

export function ActivityIndicator({ score }: { score: number }) {
  const level = score >= 80 ? 'high' : score >= 50 ? 'medium' : 'low'
  const colors = {
    high: 'bg-green-500',
    medium: 'bg-yellow-500',
    low: 'bg-gray-400',
  }
  return (
    <div className="flex items-center gap-1">
      <span className={`w-2 h-2 rounded-full ${colors[level]}`} />
      <span className="text-xs text-gray-500">
        {level === 'high' ? '活跃' : level === 'medium' ? '一般' : '不活跃'}
      </span>
    </div>
  )
}
