# Text Diff Tool - 在线文本对比工具

一个现代化的基于 Web 的文本对比工具，采用 React、TypeScript 和 Vite 构建。

## ✨ 功能特性

### 核心功能
- 🔍 **实时文本差异可视化** - 即时计算并显示文本差异
- 👁️ **多种视图模式** - 并排视图、统一视图、分屏视图
- 📊 **详细统计信息** - 字符数、行数、词数、相似度等
- 🐛 **智能问题检测** - 自动检测尾随空格、混合行结束符、缩进不一致、不可见 Unicode 字符
- 💾 **会话管理** - 保存和加载对比会话，支持本地存储
- 📤 **多格式导出** - 支持导出为 HTML、JSON 和纯文本格式

### UI/UX
- 🎨 **毛玻璃效果设计** - 现代化的半透明 UI 设计
- 🌓 **主题支持** - 亮色/暗色主题切换
- 📱 **响应式布局** - 完美适配桌面和移动设备
- ⚡ **虚拟滚动** - 高效处理大文件（1000+ 行）
- 🎭 **流畅动画** - 精心设计的过渡动画和微交互

### 性能优化
- 🚀 **Web Worker 支持** - 后台线程处理密集计算
- 💨 **自动保存** - 防抖机制的自动保存功能
- 🔄 **增量渲染** - 仅渲染可见区域内容

## 🛠️ 技术栈

- **前端框架**: React 18+ (Hooks + TypeScript)
- **构建工具**: Vite 5
- **差异算法**: diff-match-patch
- **虚拟滚动**: react-window
- **测试框架**: Vitest + fast-check (属性测试)
- **样式方案**: CSS Modules + CSS Variables
- **类型检查**: TypeScript 5+

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 生产构建

```bash
npm run build
```

### 运行测试

```bash
npm test
```

### 代码检查

```bash
npm run lint
```

## 📖 使用指南

### 基本使用

1. **输入文本**: 在左右两个输入面板中粘贴或输入要对比的文本
2. **计算差异**: 点击 "Compare Texts" 按钮
3. **查看结果**: 
   - 差异视图显示所有变化
   - 统计面板显示详细数据
   - 问题面板列出检测到的问题

### 视图模式

- **并排视图 (Side by Side)**: 左右对比显示
- **统一视图 (Unified)**: 单列显示所有差异
- **分屏视图 (Split)**: 上下分屏显示

### 导出功能

1. 点击 "Export" 按钮
2. 选择导出格式 (HTML/JSON/Text)
3. 选择包含的内容（统计信息、问题列表）
4. 点击 "Export" 下载文件

### 会话管理

- **保存会话**: 点击 "Save Current" 输入会话名称
- **加载会话**: 从会话列表中点击要加载的会话
- **删除会话**: 点击会话右侧的 × 按钮

## 📁 项目结构

```
src/
├── components/          # React 组件
│   ├── InputPanel.tsx          # 文本输入面板
│   ├── DiffView.tsx            # 差异视图
│   ├── DiffChunkRenderer.tsx   # 差异块渲染器
│   ├── VirtualDiffView.tsx     # 虚拟滚动视图
│   ├── StatisticsPanel.tsx     # 统计面板
│   ├── IssueDetectorPanel.tsx  # 问题检测面板
│   ├── SessionManager.tsx      # 会话管理器
│   ├── ViewModeSelector.tsx    # 视图模式选择器
│   ├── ExportMenu.tsx          # 导出菜单
│   └── ErrorBoundary.tsx       # 错误边界
├── hooks/               # 自定义 Hooks
│   ├── DiffContext.tsx         # 差异上下文
│   └── useAppReducer.ts        # 应用状态管理
├── services/            # 业务逻辑服务
│   ├── DiffEngine.ts           # 差异计算引擎
│   ├── IssueDetector.ts        # 问题检测器
│   ├── StorageService.ts       # 存储服务
│   └── ExportService.ts        # 导出服务
├── styles/              # 样式文件
│   ├── index.css               # 全局样式和主题
│   ├── animations.css          # 动画定义
│   └── App.css                 # 应用样式
├── types/               # TypeScript 类型定义
│   ├── index.ts                # 核心类型
│   ├── state.ts                # 状态类型
│   ├── services.ts             # 服务接口
│   ├── components.ts           # 组件属性类型
│   ├── constants.ts            # 常量定义
│   └── storage.ts              # 存储类型
├── App.tsx              # 主应用组件
└── main.tsx             # 应用入口

```

## 🎯 核心特性实现

### 差异计算
- 使用 diff-match-patch 算法
- 支持行级和字符级差异
- 语义化差异清理
- 相似度计算

### 问题检测
- 尾随空格检测
- 混合行结束符检测 (CRLF/LF/CR)
- 制表符和空格混用检测
- 不可见 Unicode 字符检测

### 性能优化
- 虚拟滚动处理大文件
- Web Worker 后台计算
- 防抖自动保存
- 增量渲染

## 🧪 测试

项目包含完整的测试套件：

- **单元测试**: 测试核心功能和组件
- **属性测试**: 使用 fast-check 进行属性验证
- **集成测试**: 测试完整用户流程

运行测试：
```bash
npm test
```

## 📝 开发规范

- 使用 TypeScript 严格模式
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 组件采用函数式 + Hooks 模式
- 状态管理使用 Context + Reducer

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [diff-match-patch](https://github.com/google/diff-match-patch) - Google 的差异算法库
- [react-window](https://github.com/bvaughn/react-window) - 高效的虚拟滚动组件
- [fast-check](https://github.com/dubzzz/fast-check) - 属性测试框架
