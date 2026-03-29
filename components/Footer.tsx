import { Github, Twitter, Mail, Heart } from 'lucide-react'

const footerLinks = {
  产品: [
    { label: '住房租金扣除游戏', href: '#' },
    { label: '税收计算器', href: '#' },
    { label: '知识库系统', href: '#' },
    { label: '学习报告', href: '#' },
  ],
  资源: [
    { label: '文档中心', href: '#' },
    { label: '教程视频', href: '#' },
    { label: '常见问题', href: '#' },
    { label: 'API文档', href: '#' },
  ],
  法律: [
    { label: '隐私政策', href: '#' },
    { label: '服务条款', href: '#' },
    { label: 'Cookie政策', href: '#' },
    { label: '免责声明', href: '#' },
  ],
  支持: [
    { label: '帮助中心', href: '#' },
    { label: '联系我们', href: '#' },
    { label: '提交反馈', href: '#' },
    { label: '社区论坛', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo和描述 */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white text-2xl">🏦</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Tax Platform</h2>
                <p className="text-gray-400">税收工具与学习平台</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              一个全面的税收相关工具和文档集合，通过游戏化方式帮助用户学习和应用税收政策。
              我们的使命是让税收知识变得有趣且易于理解。
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/tdrh698-bit/tax"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="mailto:liyuhui@example.com"
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* 链接列 */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold text-lg mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 分隔线 */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-400">
                © 2026 Tax Platform. 保留所有权利。
              </p>
              <p className="text-gray-500 text-sm mt-1">
                由 <span className="text-primary-400">李玉辉</span> 创建
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm">
                隐私政策
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">
                服务条款
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">
                Cookie设置
              </a>
              <div className="flex items-center text-gray-500 text-sm">
                <Heart size={14} className="mr-1 text-red-500" />
                用心打造每一行代码
              </div>
            </div>
          </div>
        </div>

        {/* 备案信息 */}
        <div className="mt-6 pt-6 border-t border-gray-800">
          <div className="text-center text-gray-500 text-sm">
            <p>
              本网站内容仅供参考，不构成专业税务建议。请咨询专业税务顾问获取具体建议。
            </p>
            <p className="mt-2">
              最新税收政策更新于 2026年3月 | 版本 1.0.0
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}