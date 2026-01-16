'use client'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { StatusBadge, IntentBadge, ActivityIndicator } from '@/components/ui/StatusBadge'
import { IcebreakerPrompt } from '@/components/chat/IcebreakerPrompt'
import { getUserById, getProjectById, getHackathonById } from '@/lib/mock-data'
import { useAppStore } from '@/stores/appStore'

export default function UserDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { currentUser } = useAppStore()
  const [showIcebreaker, setShowIcebreaker] = useState(false)
  
  const user = getUserById(id as string)
  if (!user) return <div className="p-4">用户不存在</div>

  const handleSendMessage = (msg: string) => {
    alert(`发送消息：${msg}`)
    setShowIcebreaker(false)
  }

  return (
    <main className="pb-24">
      {/* 返回按钮 */}
      <button onClick={() => router.back()} className="fixed top-4 left-4 z-20 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow">
        ←
      </button>

      {/* 头部 */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white px-4 pt-16 pb-8">
        <div className="flex items-center gap-4">
          <img src={user.avatar} className="w-20 h-20 rounded-full border-4 border-white/30" />
          <div>
            <h1 className="text-xl font-bold">{user.name}</h1>
            <div className="flex gap-2 mt-1 flex-wrap">
              <StatusBadge status={user.status} />
              <IntentBadge intent={user.intent} />
            </div>
            <div className="mt-1">
              <ActivityIndicator score={user.activityScore} />
            </div>
          </div>
        </div>
        <p className="mt-4 text-white/90">{user.bio}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {user.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-white/20 rounded-full text-xs">{tag}</span>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* 黑客松履历 */}
        <section className="bg-white rounded-2xl p-4">
          <h2 className="font-bold mb-3">🎪 黑客松履历</h2>
          {user.hackathons.map((hId) => {
            const h = getHackathonById(hId)
            if (!h) return null
            return (
              <div key={hId} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-2">
                <span className="text-2xl">🏆</span>
                <div>
                  <p className="font-medium text-sm">{h.name}</p>
                  <p className="text-xs text-gray-500">{h.date}</p>
                </div>
              </div>
            )
          })}
        </section>

        {/* 项目经历 */}
        <section className="bg-white rounded-2xl p-4">
          <h2 className="font-bold mb-3">🚀 项目经历</h2>
          {user.projects.map((pId) => {
            const p = getProjectById(pId)
            if (!p) return null
            const role = p.members.find(m => m.userId === user.id)?.role
            return (
              <div key={pId} onClick={() => router.push(`/project/${pId}`)} className="flex gap-3 p-3 bg-gray-50 rounded-xl mb-2 cursor-pointer">
                <img src={p.coverImage} className="w-16 h-16 rounded-lg object-cover" />
                <div>
                  <p className="font-medium text-sm">{p.name}</p>
                  <p className="text-xs text-gray-500">{role}</p>
                  <p className="text-xs text-gray-400 mt-1">❤️ {p.likes}</p>
                </div>
              </div>
            )
          })}
        </section>

        {/* 破冰话术 */}
        {showIcebreaker && currentUser && (
          <IcebreakerPrompt fromUser={currentUser} toUser={user} onSend={handleSendMessage} />
        )}
      </div>

      {/* 底部操作 */}
      {user.acceptStranger && currentUser?.id !== user.id && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t max-w-md mx-auto">
          <button
            onClick={() => setShowIcebreaker(!showIcebreaker)}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium"
          >
            {showIcebreaker ? '收起' : '🧊 打招呼'}
          </button>
        </div>
      )}
      
      {!user.acceptStranger && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t max-w-md mx-auto">
          <p className="text-center text-gray-500 text-sm">该用户暂不接受陌生人打招呼</p>
        </div>
      )}
    </main>
  )
}
