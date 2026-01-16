'use client'
import { BottomNav } from '@/components/ui/BottomNav'
import { useAppStore } from '@/stores/appStore'

export default function MissionsPage() {
  const { missions, currentUser } = useAppStore()

  return (
    <main className="pb-20">
      <header className="sticky top-0 bg-white/80 backdrop-blur-lg z-10 px-4 py-3 border-b">
        <h1 className="text-lg font-bold">🎯 破冰任务</h1>
        <p className="text-xs text-gray-500">完成任务获得曝光度提升</p>
      </header>

      <div className="px-4 py-4 space-y-4">
        {/* 曝光度卡片 */}
        <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl p-4 text-white">
          <p className="text-sm opacity-80">当前曝光度</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-3xl font-bold">{currentUser?.activityScore || 0}</span>
            <span className="text-sm opacity-80 mb-1">/ 100</span>
          </div>
          <div className="mt-3 h-2 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${currentUser?.activityScore || 0}%` }}
            />
          </div>
          <p className="text-xs mt-2 opacity-80">
            💡 活跃度越高，你的名片越容易被推荐给其他人
          </p>
        </div>

        {/* 任务列表 */}
        <section>
          <h2 className="font-bold mb-3">📋 今日任务</h2>
          <div className="space-y-3">
            {missions.map((mission) => (
              <div
                key={mission.id}
                className={`bg-white rounded-2xl p-4 ${mission.completed ? 'opacity-60' : ''}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{mission.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{mission.description}</p>
                  </div>
                  {mission.completed ? (
                    <span className="text-green-500 text-xl">✅</span>
                  ) : (
                    <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs">
                      {mission.currentCount}/{mission.targetCount}
                    </span>
                  )}
                </div>
                
                {/* 进度条 */}
                <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${(mission.currentCount / mission.targetCount) * 100}%` }}
                  />
                </div>
                
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-sm text-gray-500">奖励：{mission.reward}</span>
                  {!mission.completed && (
                    <button className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-sm">
                      去完成
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 提示 */}
        <div className="bg-yellow-50 rounded-2xl p-4">
          <h3 className="font-medium text-yellow-800">💡 提升曝光度小技巧</h3>
          <ul className="mt-2 text-sm text-yellow-700 space-y-1">
            <li>• 及时回复消息可提升活跃度</li>
            <li>• 完善个人资料增加匹配度</li>
            <li>• 参与更多黑客松活动</li>
          </ul>
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
