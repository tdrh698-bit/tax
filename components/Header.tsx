'use client'

import { useState } from 'react'
import { Bell, Search, User, Menu, X, Settings, HelpCircle } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [notifications] = useState([
    { id: 1, title: '新任务解锁', message: '城市等级判断任务已解锁', time: '2分钟前' },
    { id: 2, title: '成就达成', message: '获得"合同审查专家"徽章', time: '1小时前' },
    { id: 3, title: '系统更新', message: '新增税收政策2026版', time: '3小时前' },
  ])

  const [notificationCount] = useState(3)

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="px-4 md:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* 左侧：Logo和搜索 */}
          <div className="flex items-center space-x-4">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">🏦</span>
              </div>
              <span className="text-xl font-bold text-gray-900 hidden md:inline">Tax Platform</span>
            </div>

            <div className="hidden md:block relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="search"
                placeholder="搜索游戏、政策、工具..."
                className="pl-10 pr-4 py-2 w-64 lg:w-80 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* 右侧：用户操作 */}
          <div className="flex items-center space-x-4">
            {/* 搜索按钮（移动端） */}
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              <Search size={20} />
            </button>

            {/* 通知 */}
            <div className="relative">
              <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                <Bell size={20} />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </button>
              
              {/* 通知下拉菜单 */}
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-hard border border-gray-200 py-2 hidden group-hover:block">
                <div className="px-4 py-2 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900">通知</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-900">{notification.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                        </div>
                        <span className="text-xs text-gray-500 whitespace-nowrap">{notification.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-gray-100">
                  <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                    查看所有通知
                  </button>
                </div>
              </div>
            </div>

            {/* 设置 */}
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <Settings size={20} />
            </button>

            {/* 帮助 */}
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <HelpCircle size={20} />
            </button>

            {/* 用户头像 */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <User className="text-white" size={20} />
              </div>
              <div className="hidden lg:block">
                <p className="font-medium text-gray-900">李玉辉</p>
                <p className="text-sm text-gray-500">玩家等级: 专家</p>
              </div>
            </div>
          </div>
        </div>

        {/* 移动端菜单 */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="space-y-2">
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                🏠 首页
              </a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                🎮 游戏中心
              </a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                📚 知识库
              </a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                🧮 计算器
              </a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                ⚙️ 设置
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}