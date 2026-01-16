'use client'
import { useRouter } from 'next/navigation'
import { SwipeCard } from '@/components/project/SwipeCard'
import { BottomNav } from '@/components/ui/BottomNav'
import { useAppStore } from '@/stores/appStore'

export default function SwipePage() {
  const router = useRouter()
  const { swipeProjects, likeProject, skipProject, likedProjects } = useAppStore()
  
  const currentProject = swipeProjects[0]

  return (
    <main className="h-screen flex flex-col pb-14">
      <header className="px-4 py-3 border-b bg-white">
        <h1 className="text-lg font-bold">🎴 项目发现</h1>
        <p className="text-xs text-gray-500">左滑跳过 · 右滑感兴趣 · 长按查看详情</p>
      </header>

      <div className="flex-1 relative bg-gray-100">
        {currentProject ? (
          <SwipeCard
            project={currentProject}
            onLike={() => likeProject(currentProject.id)}
            onSkip={() => skipProject(currentProject.id)}
            onDetail={() => router.push(`/project/${currentProject.id}`)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <span className="text-6xl mb-4">🎉</span>
            <h2 className="text-xl font-bold mb-2">已浏览完所有项目</h2>
            <p className="text-gray-500 mb-4">
              你已收藏 {likedProjects.length} 个项目
            </p>
            <button
              onClick={() => router.push('/profile')}
              className="px-6 py-2 bg-blue-600 text-white rounded-full"
            >
              查看收藏
            </button>
          </div>
        )}
      </div>

      {/* 操作按钮 */}
      {currentProject && (
        <div className="flex justify-center gap-8 py-4 bg-white border-t">
          <button
            onClick={() => skipProject(currentProject.id)}
            className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-2xl active:scale-95 transition"
          >
            👎
          </button>
          <button
            onClick={() => router.push(`/project/${currentProject.id}`)}
            className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-2xl active:scale-95 transition"
          >
            👁️
          </button>
          <button
            onClick={() => likeProject(currentProject.id)}
            className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-2xl active:scale-95 transition"
          >
            ❤️
          </button>
        </div>
      )}

      <BottomNav />
    </main>
  )
}
