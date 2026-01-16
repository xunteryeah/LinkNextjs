'use client'
import { useParams, useRouter } from 'next/navigation'
import { getProjectById, getUserById, getHackathonById } from '@/lib/mock-data'
import { useAppStore } from '@/stores/appStore'

const stageConfig = {
  IDEA: { label: '💡 Idea阶段', color: 'bg-yellow-100 text-yellow-700', desc: '正在构思中' },
  DEMO: { label: '🚀 Demo阶段', color: 'bg-blue-100 text-blue-700', desc: '已有原型' },
  LIVE: { label: '✅ 已上线', color: 'bg-green-100 text-green-700', desc: '正式运营中' },
}

export default function ProjectDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { likedProjects, likeProject } = useAppStore()
  
  const project = getProjectById(id as string)
  if (!project) return <div className="p-4">项目不存在</div>
  
  const stage = stageConfig[project.stage]
  const hackathon = project.hackathonId ? getHackathonById(project.hackathonId) : null
  const isLiked = likedProjects.includes(project.id)

  return (
    <main className="pb-24">
      {/* 返回按钮 */}
      <button onClick={() => router.back()} className="fixed top-4 left-4 z-20 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow">
        ←
      </button>

      {/* 封面 */}
      <img src={project.coverImage} className="w-full h-56 object-cover" />

      <div className="px-4 py-4 space-y-4">
        {/* 基本信息 */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-start justify-between gap-2">
            <h1 className="text-xl font-bold">{project.name}</h1>
            <span className={`px-3 py-1 rounded-full text-sm ${stage.color}`}>{stage.label}</span>
          </div>
          <p className="text-sm text-gray-500 mt-1">{stage.desc}</p>
          
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm">{tag}</span>
            ))}
          </div>
          
          <p className="mt-4 text-gray-700 leading-relaxed">{project.description}</p>
          
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" className="mt-4 block text-center py-2 bg-gray-100 rounded-xl text-blue-600 text-sm">
              🔗 查看Demo
            </a>
          )}
        </div>

        {/* 来源黑客松 */}
        {hackathon && (
          <div className="bg-white rounded-2xl p-4">
            <h2 className="font-bold mb-3">🎪 来源活动</h2>
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="font-medium">{hackathon.name}</p>
                <p className="text-sm text-gray-500">{hackathon.date} · {hackathon.location}</p>
              </div>
            </div>
          </div>
        )}

        {/* 团队成员 */}
        <div className="bg-white rounded-2xl p-4">
          <h2 className="font-bold mb-3">👥 团队成员</h2>
          <div className="space-y-2">
            {project.members.map((member) => {
              const user = getUserById(member.userId)
              if (!user) return null
              return (
                <div
                  key={member.userId}
                  onClick={() => router.push(`/user/${member.userId}`)}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer active:bg-gray-100"
                >
                  <img src={user.avatar} className="w-12 h-12 rounded-full" />
                  <div className="flex-1">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-gray-500">{member.role}</p>
                  </div>
                  <span className="text-gray-400">›</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* 项目数据 */}
        <div className="bg-white rounded-2xl p-4">
          <h2 className="font-bold mb-3">📊 项目数据</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-2xl font-bold text-red-500">❤️ {project.likes}</p>
              <p className="text-sm text-gray-500">获赞数</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-2xl font-bold text-blue-500">{project.members.length}</p>
              <p className="text-sm text-gray-500">团队人数</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-3 text-center">最后更新：{project.lastUpdated}</p>
        </div>
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t max-w-md mx-auto flex gap-3">
        <button
          onClick={() => !isLiked && likeProject(project.id)}
          className={`flex-1 py-3 rounded-xl font-medium ${
            isLiked ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-700'
          }`}
        >
          {isLiked ? '❤️ 已收藏' : '🤍 收藏'}
        </button>
        <button className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium">
          💬 联系团队
        </button>
      </div>
    </main>
  )
}
