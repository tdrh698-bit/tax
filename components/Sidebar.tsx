'use client'

import { useState } from 'react'
import { 
  Home, 
  Gamepad2, 
  Calculator, 
  BookOpen, 
  FileText, 
  Trophy, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Users,
  HelpCircle,
  Download
} from 'lucide-react'

const menuItems = [
  { icon: <Home size={20} />, label: '首页', active: true },
  { icon: <Gamepad2 size={20} />, label: '游戏中心', badge: '4' },
  { icon: <Calculator size={20} />, label: '税收计算器' },
  { icon: <BookOpen size={20} />, label: '知识库' },
  { icon: <FileText size={20} />, label: '文档中心' },
  { icon: <Trophy size={20} />, label: '成就系统' },
  { icon: <BarChart3 size={20} />, label: '学习报告' },
  { icon: <Users size={20} />, label: '社区论坛' },
]

const gameTasks = [
  { id: 1, title: '城市等级判断', progress: 100, status: 'completed' },
  { id: 2, title: '租赁合同审查', progress: 75, status: 'in-progress' },
  { id: 3, title: '扣除计算实战', progress: 50, status: 'in-progress' },
  { id: 4, title: '申报材料准备', progress: 25, status: 'not-started' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [activeMenu, setActiveMenu] = useState('首页')

  return (
    <aside className={`
      hidden lg:flex flex-col
      ${collapsed ? 'w-20' : 'w-64'}
      bg-white border-r border-gray-200
      transition-all duration-300 ease-in-out
      h-screen sticky top-0
    `}>
      {/* Logo区域 */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">🏦</span>
              </div>
              <div>
                <h1 className="font-bold text-gray-900">Tax Platform</h1>
                <p className="text-xs text-gray-500">住房租金扣除游戏</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-xl">🏦</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </div>

      {/* 主菜单 */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveMenu(item.label)}
              className={`
                w-full flex items-center px-3 py-3 rounded-lg
                transition-all duration-200
                ${activeMenu === item.label 
                  ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-500' 
                  : 'text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              <span className={activeMenu === item.label ? 'text-primary-600' : 'text-gray-500'}>
                {item.icon}
              </span>
              {!collapsed && (
                <>
                  <span className="ml-3 font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-primary-100 text-primary-800 text-xs font-medium px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          ))}
        </div>

        {/* 游戏进度 */}
        {!collapsed && (
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
              游戏进度
            </h3>
            <div className="space-y-4">
              {gameTasks.map((task) => (
                <div key={task.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-900">{task.title}</span>
                    <span className="text-xs font-medium text-gray-500">{task.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`
                        h-full rounded-full transition-all duration-500
                        ${task.status === 'completed' ? 'bg-success-500' : 
                          task.status === 'in-progress' ? 'bg-warning-500' : 
                          'bg-gray-300'}
                      `}
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500">
                      {task.status === 'completed' ? '已完成' : 
                       task.status === 'in-progress' ? '进行中' : '未开始'}
                    </span>
                    <span className="text-xs text-gray-500">
                      {task.progress === 100 ? '🏆' : 
                       task.progress >= 50 ? '🚀' : '🎯'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* 底部区域 */}
      <div className="p-4 border-t border-gray-200 space-y-4">
        {/* 快速操作 */}
        {!collapsed && (
          <div className="space-y-2">
            <button className="w-full flex items-center justify-center px-4 py-2 bg-gradient-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
              <Download size={16} className="mr-2" />
              下载学习资料
            </button>
            <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50">
              <HelpCircle size={16} className="mr-2" />
              帮助中心
            </button>
          </div>
        )}

        {/* 用户信息 */}
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
            <span className="text-white font-bold">李</span>
          </div>
          {!collapsed && (
            <div className="ml-3 flex-1">
              <p className="font-medium text-gray-900">李玉辉</p>
              <p className="text-xs text-gray-500">玩家等级: 专家</p>
            </div>
          )}
          <button className="p-2 rounded-lg hover:bg-gray-100 ml-auto">
            <Settings size={18} />
          </button>
        </div>

        {/* 版本信息 */}
        {!collapsed && (
          <div className="text-center">
            <p className="text-xs text-gray-500">版本 1.0.0</p>
            <p className="text-xs text-gray-400">© 2026 Tax Platform</p>
          </div>
        )}
      </div>
    </aside>
  )
}