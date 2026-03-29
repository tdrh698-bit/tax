'use client'

import { MapPin, FileText, Calculator, FolderOpen, Lock, CheckCircle, PlayCircle, Clock } from 'lucide-react'
import { useState } from 'react'

const tasks = [
  {
    id: 1,
    title: '任务一：城市等级判断',
    description: '将8个指定城市拖拽到正确的扣除标准区域',
    icon: <MapPin className="text-blue-600" size={24} />,
    status: 'completed',
    progress: 100,
    duration: '5分钟',
    difficulty: '简单',
    cities: [
      { name: '北京市', standard: '1500元/月', type: '直辖市' },
      { name: '杭州市', standard: '1500元/月', type: '省会城市' },
      { name: '苏州市', standard: '1100元/月', type: '人口>100万' },
      { name: '湖州市', standard: '800元/月', type: '人口≤100万' },
    ],
    learningPoints: ['直辖市/省会城市标准', '人口划分标准', '城市等级认知']
  },
  {
    id: 2,
    title: '任务二：租赁合同审查',
    description: '找出租赁合同中的5个问题点并选择正确修复方案',
    icon: <FileText className="text-green-600" size={24} />,
    status: 'in-progress',
    progress: 75,
    duration: '8分钟',
    difficulty: '中等',
    issues: [
      '出租人信息不完整',
      '地址信息缺失',
      '租金金额格式不规范',
      '缺失租赁合同备案信息',
      '缺失房屋所有权证号'
    ],
    learningPoints: ['合同要素审查', '备案流程', '必要信息填写']
  },
  {
    id: 3,
    title: '任务三：扣除计算实战',
    description: '根据城市和实际租金计算可扣除金额',
    icon: <Calculator className="text-purple-600" size={24} />,
    status: 'in-progress',
    progress: 50,
    duration: '7分钟',
    difficulty: '中等',
    scenarios: [
      '单身租房族（杭州市，月租金2000元）',
      '已婚夫妻同城（厦门市，配偶有自有住房）',
      '已婚夫妻异地（北京市，配偶在异地工作）',
      '合租分摊（苏州市，与1人合租）'
    ],
    learningPoints: ['扣除标准上限', '家庭状况影响', '合租分摊计算']
  },
  {
    id: 4,
    title: '任务四：申报材料准备',
    description: '在规定时间内收集所有必需材料',
    icon: <FolderOpen className="text-orange-600" size={24} />,
    status: 'not-started',
    progress: 25,
    duration: '5分钟',
    difficulty: '挑战',
    materials: {
      required: [
        '房屋租赁合同（已备案）',
        '租赁发票或支付凭证',
        '出租方房产证明复印件',
        '租赁备案证明'
      ],
      optional: [
        '水电费账单',
        '物业费收据',
        '家具购买发票',
        '邻居证明信'
      ]
    },
    learningPoints: ['材料分类', '时间管理', '完整性检查']
  }
]

export default function TaskCards() {
  const [activeTask, setActiveTask] = useState<number | null>(null)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-success-600" size={20} />
      case 'in-progress':
        return <PlayCircle className="text-warning-600" size={20} />
      default:
        return <Lock className="text-gray-400" size={20} />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return '已完成'
      case 'in-progress':
        return '进行中'
      default:
        return '未开始'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '简单':
        return 'bg-success-100 text-success-800'
      case '中等':
        return 'bg-warning-100 text-warning-800'
      case '挑战':
        return 'bg-danger-100 text-danger-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">🎯 游戏任务</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-success-500 rounded-full mr-1"></div>
            <span>已完成</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-warning-500 rounded-full mr-1"></div>
            <span>进行中</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gray-300 rounded-full mr-1"></div>
            <span>未开始</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`
              bg-white rounded-2xl shadow-soft overflow-hidden border
              ${activeTask === task.id ? 'border-primary-500 ring-2 ring-primary-100' : 'border-gray-200'}
              transition-all duration-300 hover:shadow-medium
            `}
            onClick={() => setActiveTask(activeTask === task.id ? null : task.id)}
          >
            {/* 任务头部 */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    {task.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{task.title}</h3>
                    <p className="text-gray-600 mt-1">{task.description}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  {getStatusIcon(task.status)}
                  <span className="text-xs text-gray-500 mt-1">
                    {getStatusText(task.status)}
                  </span>
                </div>
              </div>

              {/* 进度条 */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-700">任务进度</span>
                  <span className="font-semibold text-gray-900">{task.progress}%</span>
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
              </div>

              {/* 任务信息 */}
              <div className="flex flex-wrap gap-3 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock size={16} className="mr-1" />
                  <span>{task.duration}</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(task.difficulty)}`}>
                  {task.difficulty}
                </span>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="mr-1">🎯</span>
                  <span>{task.learningPoints.length}个知识点</span>
                </div>
              </div>

              {/* 展开内容 */}
              {activeTask === task.id && (
                <div className="mt-6 pt-6 border-t border-gray-200 animate-fade-in">
                  {/* 任务一特定内容 */}
                  {task.id === 1 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">城市示例</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {task.cities.map((city, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg">
                            <div className="font-medium text-gray-900">{city.name}</div>
                            <div className="text-sm text-gray-600">{city.standard}</div>
                            <div className="text-xs text-gray-500">{city.type}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 任务二特定内容 */}
                  {task.id === 2 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">常见问题点</h4>
                      <ul className="space-y-2">
                        {task.issues.map((issue, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-danger-500 mr-2">•</span>
                            <span className="text-gray-700">{issue}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 任务三特定内容 */}
                  {task.id === 3 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">计算场景</h4>
                      <div className="space-y-3">
                        {task.scenarios.map((scenario, index) => (
                          <div key={index} className="p-3 bg-blue-50 rounded-lg">
                            <div className="text-sm text-gray-700">{scenario}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 任务四特定内容 */}
                  {task.id === 4 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">材料清单</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="text-sm font-medium text-success-700 mb-2">✅ 必需材料</h5>
                          <ul className="space-y-2">
                            {task.materials.required.map((material, index) => (
                              <li key={index} className="text-sm text-gray-700 flex items-start">
                                <span className="text-success-500 mr-2">✓</span>
                                {material}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="text-sm font-medium text-gray-700 mb-2">❌ 不需要的材料</h5>
                          <ul className="space-y-2">
                            {task.materials.optional.map((material, index) => (
                              <li key={index} className="text-sm text-gray-700 flex items-start">
                                <span className="text-gray-400 mr-2">×</span>
                                {material}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 学习要点 */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">学习要点</h4>
                    <div className="flex flex-wrap gap-2">
                      {task.learningPoints.map((point, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 行动按钮 */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">
                  {task.status === 'completed' ? '任务已完成 🎉' :
                   task.status === 'in-progress' ? '继续完成任务' :
                   '开始学习'}
                </div>
                <button
                  className={`
                    px-4 py-2 rounded-lg font-medium transition-colors
                    ${task.status === 'completed' 
                      ? 'bg-success-100 text-success-700 hover:bg-success-200' 
                      : task.status === 'in-progress'
                      ? 'bg-warning-100 text-warning-700 hover:bg-warning-200'
                      : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                    }
                  `}
                  onClick={(e) => {
                    e.stopPropagation()
                    // 这里可以添加开始任务的逻辑
                  }}
                >
                  {task.status === 'completed' ? '重新挑战' :
                   task.status === 'in-progress' ? '继续任务' :
                   '开始任务'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 任务进度总结 */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">📊 总体进度</h3>
            <p className="text-gray-600">
              已完成 {tasks.filter(t => t.status === 'completed').length} 个任务，
              进行中 {tasks.filter(t => t.status === 'in-progress').length} 个任务
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-700">
                  {Math.round(tasks.reduce((acc, task) => acc + task.progress, 0) / tasks.length)}%
                </div>
                <div className="text-sm text-gray-600">平均进度</div>
              </div>
              <button className="px-6 py-3 bg-gradient-primary text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
                继续游戏
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}