'use client'
import { useState, useRef } from 'react'
import { Project } from '@/types'
import { getUserById } from '@/lib/mock-data'

const stageConfig = {
  IDEA: { label: '💡 Idea', color: 'bg-yellow-100 text-yellow-700' },
  DEMO: { label: '🚀 Demo', color: 'bg-blue-100 text-blue-700' },
  LIVE: { label: '✅ 已上线', color: 'bg-green-100 text-green-700' },
}

interface Props {
  project: Project
  onLike: () => void
  onSkip: () => void
  onDetail: () => void
}

export function SwipeCard({ project, onLike, onSkip, onDetail }: Props) {
  const [offset, setOffset] = useState(0)
  const [swiping, setSwiping] = useState(false)
  const startX = useRef(0)
  const stage = stageConfig[project.stage]

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX
    setSwiping(true)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!swiping) return
    const diff = e.touches[0].clientX - startX.current
    setOffset(diff)
  }

  const handleTouchEnd = () => {
    setSwiping(false)
    if (offset > 100) onLike()
    else if (offset < -100) onSkip()
    else setOffset(0)
  }

  const rotation = offset / 20
  const opacity = Math.max(0, 1 - Math.abs(offset) / 300)

  return (
    <div
      className="absolute inset-4 bg-white rounded-3xl shadow-xl overflow-hidden touch-pan-y"
      style={{ transform: `translateX(${offset}px) rotate(${rotation}deg)`, opacity }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={(e) => { startX.current = e.clientX; setSwiping(true) }}
      onMouseMove={(e) => swiping && setOffset(e.clientX - startX.current)}
      onMouseUp={handleTouchEnd}
      onMouseLeave={() => swiping && handleTouchEnd()}
    >
      {/* 滑动指示 */}
      {offset > 50 && (
        <div className="absolute top-8 left-8 z-10 px-4 py-2 bg-green-500 text-white rounded-lg rotate-[-15deg] text-xl font-bold">
          👍 感兴趣
        </div>
      )}
      {offset < -50 && (
        <div className="absolute top-8 right-8 z-10 px-4 py-2 bg-gray-500 text-white rounded-lg rotate-[15deg] text-xl font-bold">
          👎 跳过
        </div>
      )}
      
      <img src={project.coverImage} alt={project.name} className="w-full h-48 object-cover" />
      
      <div className="p-5" onClick={onDetail}>
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-xl font-bold">{project.name}</h2>
          <span className={`px-2 py-1 rounded-full text-xs ${stage.color}`}>{stage.label}</span>
        </div>
        
        <p className="mt-3 text-gray-600 line-clamp-3">{project.description}</p>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm">{tag}</span>
          ))}
        </div>
        
        <div className="mt-4">
          <p className="text-sm text-gray-500 mb-2">团队成员</p>
          <div className="flex gap-2">
            {project.members.map((m) => {
              const user = getUserById(m.userId)
              return user ? (
                <div key={m.userId} className="flex items-center gap-2 bg-gray-50 rounded-full pr-3">
                  <img src={user.avatar} className="w-8 h-8 rounded-full" />
                  <span className="text-sm">{user.name}</span>
                  <span className="text-xs text-gray-400">{m.role}</span>
                </div>
              ) : null
            })}
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white">
        <p className="text-center text-sm text-gray-400">← 左滑跳过 · 右滑感兴趣 →</p>
      </div>
    </div>
  )
}
