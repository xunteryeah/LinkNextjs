'use client'
import { ProfileCard } from '@/components/profile/ProfileCard'
import { ProjectCard } from '@/components/project/ProjectCard'
import { BottomNav } from '@/components/ui/BottomNav'
import { mockUsers, mockProjects, mockHackathons } from '@/lib/mock-data'

export default function HomePage() {
  return (
    <main className="pb-20">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-lg z-10 px-4 py-3 border-b">
        <h1 className="text-xl font-bold">🔗 LinkUp</h1>
        <p className="text-xs text-gray-500">发现黑客松伙伴与项目</p>
      </header>

      <div className="px-4 py-4 space-y-6">
        {/* 最近黑客松 */}
        <section>
          <h2 className="font-bold mb-3">🎪 最近活动</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
            {mockHackathons.map((h) => (
              <div key={h.id} className="flex-shrink-0 w-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-4 text-white">
                <p className="text-sm opacity-80">{h.date}</p>
                <h3 className="font-bold mt-1">{h.name}</h3>
                <p className="text-sm mt-2 opacity-80">📍 {h.location}</p>
                <p className="text-sm opacity-80">👥 {h.participants.length} 人参与</p>
              </div>
            ))}
          </div>
        </section>

        {/* 推荐人才 */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold">👥 推荐人才</h2>
            <span className="text-sm text-blue-600">查看更多</span>
          </div>
          <div className="space-y-3">
            {mockUsers.slice(0, 3).map((user) => (
              <ProfileCard key={user.id} user={user} />
            ))}
          </div>
        </section>

        {/* 热门项目 */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold">🔥 热门项目</h2>
            <span className="text-sm text-blue-600">查看更多</span>
          </div>
          <div className="space-y-4">
            {mockProjects.slice(0, 2).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </main>
  )
}
