'use client'

import { Play, Download, BookOpen, Video, HelpCircle, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const steps = [
  {
    number: 1,
    title: '注册账号',
    description: '创建个人账户，保存学习进度和成就',
    icon: '👤',
    time: '1分钟',
    action: '立即注册'
  },
  {
    number: 2,
    title: '完成新手教程',
    description: '了解游戏基本操作和界面功能',
    icon: '🎮',
    time: '3分钟',
    action: '开始教程'
  },
  {
    number: 3,
    title: '尝试第一个任务',
    description: '从城市等级判断开始，掌握基础概念',
    icon: '🏙️',
    time: '5分钟',
    action: '开始任务'
  },
  {
    number: 4,
    title: '查看学习报告',
    description: '了解自己的学习进度和薄弱环节',
    icon: '📊',
    time: '2分钟',
    action: '查看报告'
  }
]

const resources = [
  {
    title: '游戏操作指南',
    description: '详细的操作说明和快捷键',
    icon: <BookOpen size={20} />,
    type: 'PDF文档',
    size: '2.3MB',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: '视频教程',
    description: '观看游戏玩法和技巧视频',
    icon: <Video size={20} />,
    type: '视频',
    duration: '15分钟',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    title: '税收政策手册',
    description: '最新的住房租金扣除政策',
    icon: <BookOpen size={20} />,
    type: '电子书',
    pages: '45页',
    color: 'bg-green-50 text-green-600'
  },
  {
    title: '常见问题解答',
    description: '游戏和学习中的常见问题',
    icon: <HelpCircle size={20} />,
    type: '在线文档',
    updated: '今天',
    color: 'bg-orange-50 text-orange-600'
  }
]

export default function QuickStart() {
  const [currentStep, setCurrentStep] = useState(1)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">🚀 快速开始</h2>
        <button className="flex items-center text-primary-600 hover:text-primary-700 font-medium">
          <span>跳过引导</span>
          <ChevronRight size={16} className="ml-1" />
        </button>
      </div>

      {/* 步骤引导 */}
      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-2">四步快速上手</h3>
          <p className="text-gray-600">按照以下步骤，快速掌握游戏玩法和学习要点</p>
        </div>
        
        <div className="p-6">
          <div className="relative">
            {/* 连接线 */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />
            
            <div className="space-y-8">
              {steps.map((step) => (
                <div key={step.number} className="relative">
                  <div className="flex items-start">
                    {/* 步骤编号 */}
                    <div className={`
                      w-16 h-16 rounded-full flex items-center justify-center
                      flex-shrink-0 relative z-10
                      ${currentStep >= step.number
                        ? 'bg-gradient-primary text-white'
                        : 'bg-gray-100 text-gray-400'
                      }
                      transition-all duration-300
                    `}>
                      <div className="text-2xl">{step.icon}</div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold">{step.number}</span>
                      </div>
                    </div>
                    
                    {/* 步骤内容 */}
                    <div className="ml-6 flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className={`
                            text-lg font-semibold mb-1
                            ${currentStep >= step.number ? 'text-gray-900' : 'text-gray-500'}
                          `}>
                            {step.title}
                          </h4>
                          <p className="text-gray-600 mb-3">{step.description}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <span className="mr-4">⏱️ {step.time}</span>
                            {currentStep === step.number && (
                              <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                                当前步骤
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <button
                          onClick={() => setCurrentStep(step.number + 1)}
                          className={`
                            px-4 py-2 rounded-lg font-medium transition-colors
                            ${currentStep >= step.number
                              ? 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }
                          `}
                          disabled={currentStep < step.number}
                        >
                          {step.action}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 进度指示器 */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">
                进度: <span className="font-semibold text-gray-900">
                  {Math.round((currentStep - 1) / steps.length * 100)}%
                </span>
              </div>
              <div className="text-sm text-gray-600">
                步骤 {currentStep} / {steps.length}
              </div>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                style={{ width: `${((currentStep - 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 学习资源 */}
      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">📚 学习资源</h3>
              <p className="text-gray-600">下载和学习相关资源，提升游戏体验</p>
            </div>
            <button className="flex items-center text-primary-600 hover:text-primary-700 font-medium">
              <Download size={16} className="mr-2" />
              全部下载
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="group p-4 border border-gray-200 rounded-xl hover:border-primary-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start mb-4">
                  <div className={`p-3 ${resource.color} rounded-lg`}>
                    {resource.icon}
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{resource.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>
                    {resource.type === 'PDF文档' && `📄 ${resource.size}`}
                    {resource.type === '视频' && `🎬 ${resource.duration}`}
                    {resource.type === '电子书' && `📖 ${resource.pages}`}
                    {resource.type === '在线文档' && `🔄 ${resource.updated}`}
                  </span>
                  <button className="text-primary-600 hover:text-primary-700 font-medium flex items-center">
                    <span>查看</span>
                    <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 快速行动 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
          <div className="text-3xl mb-4">🎮</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">立即开始游戏</h3>
          <p className="text-gray-600 mb-4">无需注册，直接体验游戏前两个任务</p>
          <button className="w-full px-4 py-3 bg-gradient-primary text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center">
            <Play size={20} className="mr-2" />
            快速体验
          </button>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
          <div className="text-3xl mb-4">📖</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">查看完整教程</h3>
          <p className="text-gray-600 mb-4">学习游戏所有功能和税收政策要点</p>
          <button className="w-full px-4 py-3 bg-white text-gray-800 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center">
            <BookOpen size={20} className="mr-2" />
            学习教程
          </button>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
          <div className="text-3xl mb-4">🎯</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">挑战高分</h3>
          <p className="text-gray-600 mb-4">与其他玩家竞争，登上排行榜前列</p>
          <button className="w-full px-4 py-3 bg-gradient-success text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center">
            <span className="mr-2">🏆</span>
            查看排行榜
          </button>
        </div>
      </div>

      {/* 技术支持 */}
      <div className="bg-gray-50 rounded-2xl p-6">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">需要帮助？</h3>
          <p className="text-gray-600 mb-4">我们的支持团队随时为您提供帮助</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-6 py-3 bg-white text-gray-800 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
              💬 在线客服
            </button>
            <button className="px-6 py-3 bg-white text-gray-800 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
              📧 发送邮件
            </button>
            <button className="px-6 py-3 bg-white text-gray-800 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
              📞 预约电话
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}