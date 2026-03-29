'use client'

import { TrendingUp, Users, Clock, Award, Star, Target, Zap, BarChart3 } from 'lucide-react'
import { useState, useEffect } from 'react'

const stats = [
  { icon: <Users size={24} />, label: '活跃玩家', value: '1,234', change: '+12%', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  { icon: <Clock size={24} />, label: '平均学习时间', value: '28分钟', change: '+5%', color: 'text-green-600', bgColor: 'bg-green-50' },
  { icon: <Award size={24} />, label: '通关率', value: '78%', change: '+8%', color: 'text-purple-600', bgColor: 'bg-purple-50' },
  { icon: <Star size={24} />, label: '平均得分', value: '86/100', change: '+3%', color: 'text-orange-600', bgColor: 'bg-orange-50' },
]

const leaderboard = [
  { rank: 1, name: '张三', score: 98, time: '22分钟', tasks: 4 },
  { rank: 2, name: '李四', score: 95, time: '25分钟', tasks: 4 },
  { rank: 3, name: '王五', score: 92, time: '28分钟', tasks: 4 },
  { rank: 4, name: '赵六', score: 89, time: '30分钟', tasks: 4 },
  { rank: 5, name: '钱七', score: 87, time: '32分钟', tasks: 4 },
]

const achievements = [
  { icon: '🏆', title: '城市专家', description: '完美完成所有城市分类', unlocked: true },
  { icon: '📝', title: '合同审查员', description: '找出所有合同问题点', unlocked: true },
  { icon: '🧮', title: '计算大师', description: '所有计算题一次通过', unlocked: false },
  { icon: '📋', title: '材料收集者', description: '在规定时间内收集所有材料', unlocked: false },
  { icon: '🚀', title: '速度之星', description: '30分钟内完成所有任务', unlocked: false },
  { icon: '💯', title: '满分通关', description: '所有任务获得满分', unlocked: false },
]

export default function GameStats() {
  const [timeRange, setTimeRange] = useState('week')
  const [playerCount, setPlayerCount] = useState(1234)

  // 模拟实时玩家数量变化
  useEffect(() => {
    const interval = setInterval(() => {
      setPlayerCount(prev => {
        const change = Math.floor(Math.random() * 10) - 3 // -3到+6的变化
        return Math.max(1000, prev + change)
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-100 to-yellow-50 border-yellow-200'
      case 2: return 'bg-gradient-to-r from-gray-100 to-gray-50 border-gray-200'
      case 3: return 'bg-gradient-to-r from-orange-100 to-orange-50 border-orange-200'
      default: return 'bg-white border-gray-200'
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇'
      case 2: return '🥈'
      case 3: return '🥉'
      default: return `#${rank}`
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">📊 游戏统计</h2>
        <div className="flex space-x-2">
          {['day', 'week', 'month', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`
                px-3 py-1 text-sm font-medium rounded-lg transition-colors
                ${timeRange === range
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {range === 'day' ? '今日' :
               range === 'week' ? '本周' :
               range === 'month' ? '本月' : '今年'}
            </button>
          ))}
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 ${stat.bgColor} rounded-xl`}>
                <div className={stat.color}>{stat.icon}</div>
              </div>
              <div className="flex items-center text-success-600 text-sm font-medium">
                <TrendingUp size={16} className="mr-1" />
                {stat.change}
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stat.label === '活跃玩家' ? playerCount.toLocaleString() : stat.value}
            </div>
            <div className="text-gray-600">{stat.label}</div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${stat.color.replace('text-', 'bg-')}`}
                  style={{ width: `${Math.min(100, 70 + index * 10)}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 排行榜 */}
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 flex items-center">
                <Target className="mr-2 text-primary-600" size={20} />
                玩家排行榜
              </h3>
              <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                查看全部 →
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {leaderboard.map((player) => (
                <div
                  key={player.rank}
                  className={`
                    flex items-center p-4 rounded-xl border
                    ${getRankColor(player.rank)}
                    transition-transform hover:scale-[1.02]
                  `}
                >
                  <div className="w-10 h-10 flex items-center justify-center font-bold text-lg">
                    {getRankIcon(player.rank)}
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-gray-900">{player.name}</h4>
                        <p className="text-sm text-gray-600">{player.time} • {player.tasks}个任务</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-gray-900">{player.score}分</div>
                        <div className="text-sm text-gray-600">总分</div>
                      </div>
                    </div>
                    <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                        style={{ width: `${player.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center">
                  <Zap size={16} className="mr-2 text-warning-600" />
                  <span>你的排名: <span className="font-semibold text-gray-900">#8</span></span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">得分: <span className="font-semibold text-gray-900">84</span></span>
                  <span>还需 <span className="font-semibold text-primary-600">4分</span> 进入前5</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 成就系统 */}
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 flex items-center">
                <Award className="mr-2 text-warning-600" size={20} />
                成就系统
              </h3>
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-primary-600">2/6</span> 已解锁
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`
                    p-4 rounded-xl border transition-all
                    ${achievement.unlocked
                      ? 'bg-gradient-to-br from-success-50 to-green-50 border-success-200'
                      : 'bg-gray-50 border-gray-200 opacity-75'
                    }
                    hover:shadow-md
                  `}
                >
                  <div className="flex items-start">
                    <div className="text-2xl mr-3">{achievement.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{achievement.title}</h4>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                      <div className="mt-3">
                        {achievement.unlocked ? (
                          <div className="flex items-center text-success-600 text-sm">
                            <span className="mr-1">✓</span>
                            <span>已解锁</span>
                            <span className="ml-auto text-xs">2026-03-29</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-gray-500 text-sm">
                            <span className="mr-1">🔒</span>
                            <span>未解锁</span>
                            <span className="ml-auto text-xs">进行中</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">33%</span> 成就完成度
                </div>
                <div className="h-2 flex-1 max-w-xs bg-gray-200 rounded-full overflow-hidden mx-4">
                  <div 
                    className="h-full bg-gradient-to-r from-warning-500 to-orange-500 rounded-full"
                    style={{ width: '33%' }}
                  />
                </div>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  查看全部成就 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 学习分析 */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="mr-2 text-primary-600" size={20} />
            学习分析报告
          </h3>
          <button className="px-4 py-2 bg-white text-primary-700 font-medium rounded-lg border border-primary-200 hover:bg-primary-50 transition-colors">
            生成详细报告
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-4">
            <div className="text-sm text-gray-600 mb-2">最强领域</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">城市等级认知</div>
            <div className="text-success-600 text-sm font-medium">准确率 95%</div>
            <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-success-500 rounded-full" style={{ width: '95%' }} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4">
            <div className="text-sm text-gray-600 mb-2">需要提升</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">扣除计算</div>
            <div className="text-warning-600 text-sm font-medium">准确率 78%</div>
            <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-warning-500 rounded-full" style={{ width: '78%' }} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4">
            <div className="text-sm text-gray-600 mb-2">学习建议</div>
            <div className="text-lg font-semibold text-gray-900 mb-2">专注计算练习</div>
            <p className="text-sm text-gray-600">
              建议完成更多计算场景练习，特别是夫妻同城和合租分摊的情况
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}