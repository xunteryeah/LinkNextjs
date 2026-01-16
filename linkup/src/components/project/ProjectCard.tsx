'use client'
import Link from 'next/link'
import { Project } from '@/types'
import { getUserById } from '@/lib/mock-data'

const stageConfig = {
  IDEA: { label: '💡 Idea', color: 'bg-yellow-100 text-yellow-700' },
  DEMO: { label: '🚀 Demo', color: 'bg-blue-100 text-blue-700' },
  LIVE: { label: '✅ 已上线', color: 'bg-green-100 text-green-700' },
}

export function ProjectCard({ project }: { project: Project }) {
  const stage = stageConfig[project.stage]
  
  return (
    <Link href={`/project/${project.id}`} className="block bg-white rounded-2xl overflow-hidden shadow-sm">
      <img src={project.coverImage} alt={project.name} className="w-full h-36 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-bold text-base flex-1 truncate">{project.name}</h3>
          <span className={`px-2 py-0.5 rounded-full text-xs whitespace-nowrap ${stage.color}`}>
            {stage.label}
          </span>
        </div>
        <p className="mt-2 text-gray-600 text-sm line-clamp-2">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs">{tag}</span>
          ))}
        </div>
        <div className="mt-3 flex justify-between items-center">
          <div className="flex -space-x-2">
            {project.members.slice(0, 3).map((m) => {
              const user = getUserById(m.userId)
              return user ? (
                <img key={m.userId} src={user.avatar} className="w-7 h-7 rounded-full border-2 border-white" />
              ) : null
            })}
          </div>
          <span className="text-sm text-gray-500">❤️ {project.likes}</span>
        </div>
      </div>
    </Link>
  )
}
