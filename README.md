# 🏠 住房租金扣除通关游戏 - Next.js + Tailwind CSS 实现

基于详细需求文档开发的住房租金扣除学习游戏，采用现代化的Next.js 14 + TypeScript + Tailwind CSS技术栈。

## 🚀 项目特点

### 🎮 游戏化学习体验
- **四个核心任务**：城市等级判断、租赁合同审查、扣除计算实战、申报材料准备
- **互动式设计**：拖拽、选择、计算、收集等多种交互方式
- **进度跟踪**：实时显示学习进度和得分
- **成就系统**：徽章、证书、排行榜激励学习

### 🛠️ 现代化技术栈
- **Next.js 14**：React全栈框架，支持服务端渲染
- **TypeScript**：类型安全，更好的开发体验
- **Tailwind CSS**：实用优先的CSS框架
- **Lucide React**：精美的图标库
- **响应式设计**：完美适配所有设备

### 📊 完整功能模块
- **游戏介绍**：详细的游戏说明和功能展示
- **任务系统**：四个精心设计的税收学习任务
- **统计面板**：玩家数据、排行榜、成就系统
- **学习资源**：教程、文档、视频等学习材料
- **用户系统**：个人资料、进度保存、个性化设置

## 📁 项目结构

```
tax/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 根布局组件
│   ├── page.tsx           # 主页
│   └── globals.css        # 全局样式
├── components/            # React组件
│   ├── Header.tsx         # 头部导航
│   ├── Sidebar.tsx        # 侧边栏
│   ├── Footer.tsx         # 页脚
│   ├── GameIntroduction.tsx # 游戏介绍
│   ├── TaskCards.tsx      # 任务卡片
│   ├── GameStats.tsx      # 游戏统计
│   └── QuickStart.tsx     # 快速开始
├── lib/                   # 工具函数
├── utils/                 # 工具类
├── hooks/                 # 自定义Hook
├── types/                 # TypeScript类型定义
├── public/                # 静态资源
├── requirements/          # 需求文档
│   └── rental-deduction-game.md  # 完整游戏设计文档
└── package.json          # 项目配置
```

## 🎯 核心功能实现

### 1. 城市等级判断任务
- **交互方式**：拖拽城市到正确扣除标准区域
- **城市分类**：直辖市/省会城市(1500元)、人口>100万(1100元)、人口≤100万(800元)
- **学习目标**：掌握不同城市的扣除标准

### 2. 租赁合同审查任务
- **交互方式**：找出合同中的问题点并选择正确修复方案
- **问题类型**：信息不完整、格式不规范、缺失必要信息
- **学习目标**：掌握合同审查要点和备案流程

### 3. 扣除计算实战任务
- **交互方式**：根据实际情况计算可扣除金额
- **计算场景**：单身租房、夫妻同城、夫妻异地、合租分摊
- **学习目标**：掌握扣除计算规则和特殊情况处理

### 4. 申报材料准备任务
- **交互方式**：在规定时间内收集正确材料
- **材料分类**：必需材料 vs 可选材料
- **学习目标**：掌握申报材料要求和时间管理

## 🚀 快速开始

### 环境要求
- Node.js 18+ 
- npm 或 yarn 包管理器
- 现代浏览器（Chrome、Firefox、Safari）

### 安装步骤

```bash
# 克隆项目
git clone https://github.com/tdrh698-bit/tax.git
cd tax

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问应用
# http://localhost:3000
```

### 构建生产版本

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 🔧 开发指南

### 添加新组件
```bash
# 创建新组件
touch components/NewComponent.tsx
```

### 添加新页面
```bash
# 创建新页面
mkdir app/new-page
touch app/new-page/page.tsx
```

### 代码规范
- 使用TypeScript进行类型检查
- 遵循ESLint代码规范
- 使用Prettier代码格式化
- 编写清晰的组件文档

## 📱 响应式设计

项目采用移动优先的响应式设计策略：

- **移动端** (< 640px)：单列布局，简化导航
- **平板端** (640px - 1024px)：两列布局，优化阅读
- **桌面端** (> 1024px)：完整布局，最大化信息密度

## 🎨 设计系统

### 颜色系统
- **主色**：蓝色 (#3b82f6)
- **成功色**：绿色 (#22c55e)
- **警告色**：黄色 (#f59e0b)
- **危险色**：红色 (#ef4444)
- **中性色**：灰色 (#64748b)

### 字体系统
- **主要字体**：Inter (西文) + Noto Sans SC (中文)
- **代码字体**：JetBrains Mono
- **字号系统**：基于Tailwind CSS的响应式字号

### 间距系统
- **基础单位**：4px (0.25rem)
- **间距比例**：使用Tailwind CSS的间距工具类

## 🔗 相关链接

- **GitHub仓库**: https://github.com/tdrh698-bit/tax
- **需求文档**: [rental-deduction-game.md](requirements/rental-deduction-game.md)
- **在线演示**: http://localhost:3001 (开发环境)
- **技术文档**: 查看组件文档和API说明

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

本项目基于 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 👥 作者

**李玉辉** - 项目负责人
- GitHub: [@tdrh698-bit](https://github.com/tdrh698-bit)

## 🙏 致谢

- 感谢税收政策专家的指导
- 感谢Next.js和Tailwind CSS团队
- 感谢所有测试用户的宝贵反馈

---

**最后更新**: 2026-03-29  
**版本**: 1.0.0  
**状态**: 🚀 开发中  

⭐ **如果这个项目对你有帮助，请给个Star！** ⭐