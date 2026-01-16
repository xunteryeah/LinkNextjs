'use client'
import { useState } from 'react'
import { User } from '@/types'
import { getHackathonById, getProjectById } from '@/lib/mock-data'

interface Props {
  fromUser: User
  toUser: User
  onSend: (message: string) => void
}

export function IcebreakerPrompt({ fromUser, toUser, onSend }: Props) {
  const [purpose, setPurpose] = useState('')
  
  // 找共同黑客松
  const commonHackathons = fromUser.hackathons.filter(h => toUser.hackathons.includes(h))
  const hackathon = commonHackathons[0] ? getHackathonById(commonHackathons[0]) : null
  
  // 找共同项目
  const commonProjects = fromUser.projects.filter(p => toUser.projects.includes(p))
  const project = commonProjects[0] ? getProjectById(commonProjects[0]) : null

  const generatePrompt = () => {
    let msg = `你好，我是${fromUser.name}！`
    if (hackathon) msg += `我们之前在「${hackathon.name}」见过面。`
    if (project) msg += `我们一起参与过「${project.name}」项目。`
    if (purpose) msg += `想和你聊聊关于${purpose}的事情。`
    return msg
  }

  const purposes = ['技术交流', '项目合作', '求职内推', '认识朋友']

  return (
    <div className="bg-white rounded-2xl p-4">
      <h3 className="font-bold mb-3">🧊 破冰话术生成</h3>
      
      {hackathon && (
        <div className="mb-3 p-3 bg-blue-50 rounded-xl text-sm">
          <span className="text-blue-600">🎯 共同参与：</span> {hackathon.name}
        </div>
      )}
      
      {project && (
        <div className="mb-3 p-3 bg-green-50 rounded-xl text-sm">
          <span className="text-green-600">🚀 共同项目：</span> {project.name}
        </div>
      )}
      
      <p className="text-sm text-gray-500 mb-2">选择交流目的：</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {purposes.map((p) => (
          <button
            key={p}
            onClick={() => setPurpose(p)}
            className={`px-3 py-1.5 rounded-full text-sm transition ${
              purpose === p ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      
      <div className="p-3 bg-gray-50 rounded-xl mb-4">
        <p className="text-sm text-gray-700">{generatePrompt()}</p>
      </div>
      
      <button
        onClick={() => onSend(generatePrompt())}
        className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium"
      >
        发送打招呼
      </button>
    </div>
  )
}
