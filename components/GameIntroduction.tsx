'use client'

import { Play, Clock, Users, Trophy, Star } from 'lucide-react'
import { useState } from 'react'

export default function GameIntroduction() {
  const [activeTab, setActiveTab] = useState('overview')

  const gameStats = [
    { icon: <Clock size={20} />, label: '预计时长', value: '25-30分钟' },
    { icon: <Users size={20} />, label: '目标用户', value: '租房族' },
    { icon: <Trophy size={20} />, label: '难度等级', value: '中等 ★★★☆☆' },
    { icon: <Star size={20} />, label: '学习目标', value: '掌握扣除政策' },
  ]

  const tabs = [
    { id: 'overview', label: '游戏概述' },
    { id: 'features', label: '核心功能' },
    { id: 'learning', label: '学习目标' },
    { id: 'requirements', label: '系统要求' },
  ]

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
      {/* 游戏封面 */}
      <div className="relative h-48 md:h-64 bg-gradient-primary">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white p-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">住房租金扣除大挑战</h2>
            <p className="text-lg md:text-xl opacity-90">通过游戏化方式掌握税收政策要点</p>
          </div>
        </div>
        <div className="absolute bottom-4 right-4">
          <button className="flex items-center space-x-2 bg-white text-primary-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
            <Play size={20} />
            <span>观看介绍视频</span>
          </button>
        </div>
      </div>

      {/* 游戏统计 */}
      <div className="p-6 border-b border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gameStats.map((stat, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="text-primary-600">{stat.icon}</div>
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 标签页 */}
      <div className="border-b border-gray-200">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 min-w-0 px-6 py-4 text-sm font-medium whitespace-nowrap
                transition-colors
                ${activeTab === tab.id
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 标签内容 */}
      <div className="p-6">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">游戏简介</h3>
            <p className="text-gray-600">
              这是一个教育性的住房租金扣除游戏，专为在主要工作城市没有自有住房的租房族设计。
              通过四个精心设计的任务关卡，帮助用户全面掌握个人所得税住房租金扣除政策。
            </p>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2">🎯 游戏特色</h4>
              <ul className="space-y-2 text-blue-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>沉浸式学习体验，模拟真实租房场景</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>互动式任务设计，提升学习参与度</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>实时反馈系统，及时纠正错误理解</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>成就奖励机制，激励持续学习</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900">核心功能</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
                <div className="text-2xl mb-2">🏙️</div>
                <h4 className="font-semibold text-gray-900 mb-2">城市等级认知</h4>
                <p className="text-gray-600 text-sm">
                  掌握不同城市的住房租金扣除标准，了解直辖市、省会城市、计划单列市的区别
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <div className="text-2xl mb-2">📝</div>
                <h4 className="font-semibold text-gray-900 mb-2">合同审查实践</h4>
                <p className="text-gray-600 text-sm">
                  识别租赁合同中的常见问题，学习合同备案流程和必要信息填写
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                <div className="text-2xl mb-2">🧮</div>
                <h4 className="font-semibold text-gray-900 mb-2">扣除计算实战</h4>
                <p className="text-gray-600 text-sm">
                  根据实际情况计算可扣除金额，掌握不同家庭状况下的扣除规则
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border border-yellow-100">
                <div className="text-2xl mb-2">📋</div>
                <h4 className="font-semibold text-gray-900 mb-2">申报材料准备</h4>
                <p className="text-gray-600 text-sm">
                  在规定时间内收集申报所需材料，区分必需和可选材料
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'learning' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">学习目标</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success-100 text-success-700 rounded-full flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">政策理解</h4>
                  <p className="text-gray-600 text-sm">
                    理解住房租金扣除的基本政策框架和适用条件
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success-100 text-success-700 rounded-full flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">实务操作</h4>
                  <p className="text-gray-600 text-sm">
                    掌握租赁合同审查、扣除计算、材料准备等实务操作技能
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success-100 text-success-700 rounded-full flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">问题解决</h4>
                  <p className="text-gray-600 text-sm">
                    能够识别和解决租房扣除过程中的常见问题
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success-100 text-success-700 rounded-full flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">合规申报</h4>
                  <p className="text-gray-600 text-sm">
                    确保申报材料的完整性和合规性，避免税务风险
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'requirements' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">系统要求</h3>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-1">📱 设备要求</h4>
                <p className="text-gray-600 text-sm">
                  支持桌面电脑、平板电脑和手机设备，建议使用Chrome、Firefox、Safari等现代浏览器
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-1">🌐 网络要求</h4>
                <p className="text-gray-600 text-sm">
                  需要稳定的网络连接，建议带宽不低于2Mbps，部分功能支持离线使用
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-1">💾 存储要求</h4>
                <p className="text-gray-600 text-sm">
                  游戏进度自动保存到云端，本地缓存约需50MB存储空间
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-1">🔒 权限要求</h4>
                <p className="text-gray-600 text-sm">
                  需要允许本地存储权限以保存游戏进度，所有数据均加密处理
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 行动按钮 */}
      <div className="p-6 bg-gray-50 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 px-6 py-3 bg-gradient-primary text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
            🎮 立即开始游戏
          </button>
          <button className="flex-1 px-6 py-3 bg-white text-gray-800 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            📚 查看详细教程
          </button>
          <button className="flex-1 px-6 py-3 bg-gradient-success text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
            🏆 查看排行榜
          </button>
        </div>
      </div>
    </div>
  )
}