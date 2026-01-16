'use client'
import Link from 'next/link'
import { User } from '@/types'
import { StatusBadge, IntentBadge, ActivityIndicator } from '@/components/ui/StatusBadge'

export function ProfileCard({ user, compact = false }: { user: User; compact?: boolean }) {
  if (compact) {
    return (
      <Link href={`/user/${user.id}`} className="flex items-center gap-3 p-3 bg-white rounded-xl">
        <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium truncate">{user.name}</span>
            <StatusBadge status={user.status} />
          </div>
          <p className="text-sm text-gray-500 truncate">{user.bio}</p>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/user/${user.id}`} className="block bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-start gap-4">
        <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-lg">{user.name}</h3>
            <StatusBadge status={user.status} />
            <IntentBadge intent={user.intent} />
          </div>
          <ActivityIndicator score={user.activityScore} />
        </div>
      </div>
      <p className="mt-3 text-gray-600 text-sm line-clamp-2">{user.bio}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {user.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="px-2 py-0.5 bg-gray-100 rounded-full text-xs text-gray-600">
            {tag}
          </span>
        ))}
        {user.tags.length > 4 && (
          <span className="text-xs text-gray-400">+{user.tags.length - 4}</span>
        )}
      </div>
    </Link>
  )
}
