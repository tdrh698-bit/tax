import GameIntroduction from '@/components/GameIntroduction'
import TaskCards from '@/components/TaskCards'
import GameStats from '@/components/GameStats'
import QuickStart from '@/components/QuickStart'

export default function Home() {
  return (
    <div className="space-y-8">
      {/* 英雄区域 */}
      <div className="text-center py-8 md:py-12 lg:py-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
          🏠 住房租金扣除
          <span className="block text-transparent bg-clip-text bg-gradient-primary">
            通关游戏
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          通过游戏化方式学习中国个人所得税住房租金扣除政策，掌握城市等级、合同审查、扣除计算和材料准备等核心知识。
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="px-6 py-3 bg-gradient-primary text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
            🎮 开始游戏
          </button>
          <button className="px-6 py-3 bg-white text-gray-800 font-semibold rounded-lg border border-gray-300 shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all duration-300">
            📚 查看教程
          </button>
          <button className="px-6 py-3 bg-gradient-success text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
            🏆 查看排行榜
          </button>
        </div>
      </div>

      {/* 游戏介绍 */}
      <GameIntroduction />

      {/* 任务卡片 */}
      <TaskCards />

      {/* 游戏统计 */}
      <GameStats />

      {/* 快速开始 */}
      <QuickStart />

      {/* 功能亮点 */}
      <div className="bg-white rounded-2xl shadow-soft p-6 md:p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">✨ 功能亮点</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">游戏化学习</h3>
            <p className="text-gray-600">将复杂的税收政策转化为有趣的游戏任务，提升学习效果</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
            <div className="text-3xl mb-4">📱</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">响应式设计</h3>
            <p className="text-gray-600">完美适配桌面、平板和手机设备，随时随地学习</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
            <div className="text-3xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">成就系统</h3>
            <p className="text-gray-600">通过徽章、证书和排行榜激励学习，提升参与度</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border border-yellow-100">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">进度跟踪</h3>
            <p className="text-gray-600">实时记录学习进度和成绩，提供个性化学习建议</p>
          </div>
        </div>
      </div>

      {/* 技术栈展示 */}
      <div className="bg-gradient-primary rounded-2xl p-6 md:p-8 text-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">🛠️ 技术栈</h2>
        <p className="text-blue-100 mb-6">本项目采用现代化的技术栈开发，确保最佳性能和用户体验</p>
        <div className="flex flex-wrap gap-4">
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full font-medium">Next.js 14</span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full font-medium">TypeScript</span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full font-medium">Tailwind CSS</span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full font-medium">React 19</span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full font-medium">Framer Motion</span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full font-medium">Vercel</span>
        </div>
      </div>
    </div>
  )
}