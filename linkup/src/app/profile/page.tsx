'use client'
import Link from 'next/link'
import { BottomNav } from '@/components/ui/BottomNav'
import { StatusBadge, IntentBadge } from '@/components/ui/StatusBadge'
import { useAppStore } from '@/stores/appStore'
import { getProjectById, getHackathonById } from '@/lib/mock-data'

export default function ProfilePage() {
  const { currentUser, likedProjects } = useAppStore()
  
  if (!currentUser) return null

  return (
    <main className="pb-20">
      <header className="bg-gradient-to-br from-blue-500 to-purple-600 text-white px-4 pt-8 pb-16">
        <div className="flex items-center gap-4">
          <img src={currentUser.avatar} className="w-20 h-20 rounded-full border-4 border-white/30" />
          <div>
            <h1 className="text-xl font-bold">{currentUser.name}</h1>
            <div className="flex gap-2 mt-1">
              <StatusBadge status={currentUser.status} />
              <IntentBadge intent={currentUser.intent} />
            </div>
          </div>
        </div>
        <p className="mt-4 text-white/80">{currentUser.bio}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {currentUser.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-white/20 rounded-full text-xs">{tag}</span>
          ))}
        </div>
      </header>

      <div className="px-4 -mt-8 space-y-4">
        {/* 数据统计 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="grid grid-cols-3 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{currentUser.hackathons.length}</p>
              <p className="text-xs text-gray-500">参与活动</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{currentUser.projects.length}</p>
              <p className="text-xs text-gray-500">参与项目</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">{likedProjects.length}</p>
              <p className="text-xs text-gray-500">收藏项目</p>
            </div>
          </div>
        </div>

        {/* 黑客松履历 */}
        <section className="bg-white rounded-2xl p-4">
          <h2 className="font-bold mb-3">🎪 黑客松履历</h2>
          <div className="space-y-3">
            {currentUser.hackathons.map((hId) => {
              const h = getHackathonById(hId)
              if (!h) return null
              return (
                <div key={hId} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <p className="font-medium text-sm">{h.name}</p>
                    <p className="text-xs text-gray-500">{h.date} · {h.location}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* 项目经历 */}
        <section className="bg-white rounded-2xl p-4">
          <h2 className="font-bold mb-3">🚀 项目经历</h2>
          <div className="space-y-3">
            {currentUser.projects.map((pId) => {
              const p = getProjectById(pId)
              if (!p) return null
              const role = p.members.find(m => m.userId === currentUser.id)?.role
              return (
                <Link key={pId} href={`/project/${pId}`} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                  <img src={p.coverImage} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{p.name}</p>
                    <p className="text-xs text-gray-500">{role}</p>
                    <p className="text-xs text-gray-400 mt-1">❤️ {p.likes}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* 设置入口 */}
        <div className="bg-white rounded-2xl overflow-hidden">
          <Link href="/profile/edit" className="flex items-center justify-between p-4 border-b">
            <span>编辑资料</span>
            <span className="text-gray-400">›</span>
          </Link>
          <Link href="/profile/settings" className="flex items-center justify-between p-4">
            <span>隐私设置</span>
            <span className="text-gray-400">›</span>
          </Link>
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
