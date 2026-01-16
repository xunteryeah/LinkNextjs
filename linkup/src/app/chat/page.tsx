'use client'
import Link from 'next/link'
import { BottomNav } from '@/components/ui/BottomNav'
import { mockConversations, getUserById } from '@/lib/mock-data'
import { useAppStore } from '@/stores/appStore'

export default function ChatPage() {
  const { currentUser } = useAppStore()
  
  return (
    <main className="pb-20">
      <header className="sticky top-0 bg-white/80 backdrop-blur-lg z-10 px-4 py-3 border-b">
        <h1 className="text-lg font-bold">💬 消息</h1>
      </header>

      <div className="px-4 py-4">
        {mockConversations.length === 0 ? (
          <div className="text-center py-12">
            <span className="text-5xl">💬</span>
            <p className="mt-4 text-gray-500">暂无消息</p>
            <p className="text-sm text-gray-400 mt-1">去发现页面认识新朋友吧</p>
          </div>
        ) : (
          <div className="space-y-2">
            {mockConversations.map((conv) => {
              const otherUserId = conv.participants.find(id => id !== currentUser?.id)
              const otherUser = otherUserId ? getUserById(otherUserId) : null
              if (!otherUser) return null
              
              return (
                <Link
                  key={conv.id}
                  href={`/chat/${conv.id}`}
                  className="flex items-center gap-3 p-3 bg-white rounded-xl active:bg-gray-50"
                >
                  <div className="relative">
                    <img src={otherUser.avatar} className="w-12 h-12 rounded-full" />
                    {conv.unread > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{otherUser.name}</span>
                      <span className="text-xs text-gray-400">{conv.lastTime}</span>
                    </div>
                    <p className="text-sm text-gray-500 truncate">{conv.lastMessage}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  )
}
