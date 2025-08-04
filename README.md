# OS引导模拟器
[English](./README_EN.md) | [中文](./README.md)

一个基于 Ionic + Vue 3 + TypeScript 的交互式操作系统引导过程学习工具。

## 🚀 项目简介

OS引导模拟器是一个教育性的Web应用程序，旨在帮助用户理解和学习计算机操作系统的启动过程。通过图形化界面和交互式演示，用户可以深入了解从按下电源键到系统完全启动的每个步骤。

## ✨ 核心功能

### 1. 交互式引导流程可视化
- 📊 分步骤展示完整的OS启动过程
- ⚡ 实时进度跟踪和状态显示
- 🎮 手动控制和自动运行模式
- 📝 详细的阶段说明和技术细节

### 2. 故障排除演练
- 🔧 模拟常见的启动故障场景
- 💻 虚拟BIOS设置界面
- 🖥️ 模拟命令行环境
- 🎯 交互式问题解决练习

## 🛠️ 技术栈

- **前端框架**: Vue 3 + Composition API
- **UI组件库**: Ionic Framework
- **开发语言**: TypeScript
- **构建工具**: Vite
- **样式**: CSS3 + 自定义动画
- **移动端**: Capacitor (支持iOS/Android)

## 📦 安装和运行

### 环境要求
- Node.js 16.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖
```bash
npm install
```

### 开发模式运行
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 运行测试
```bash
# 单元测试
npm run test:unit

# 端到端测试
npm run test:e2e
```

## 🎯 使用指南

### 引导流程模拟器
1. 访问主页，点击"交互式引导流程"
2. 使用控制面板的按钮控制模拟过程：
   - **自动运行**: 自动执行完整的启动流程
   - **暂停/继续**: 控制自动运行的暂停和继续
   - **停止**: 停止当前运行
   - **重置**: 重置到初始状态
   - **上一步/下一步**: 手动控制流程进度

### 故障排除演练
1. 访问主页，点击"故障排除演练"
2. 选择一个故障场景进行练习
3. 观察故障症状和模拟屏幕
4. 根据需要使用虚拟BIOS或命令行工具
5. 选择正确的解决方案并查看结果

## 📚 引导阶段说明

1. **电源启动** - 计算机接收电源信号
2. **开机自检 (POST)** - 硬件检测和初始化
3. **BIOS/UEFI初始化** - 固件加载和配置
4. **引导加载程序** - 加载操作系统引导程序
5. **内核加载** - 操作系统内核加载到内存
6. **系统服务启动** - 核心系统服务和驱动程序启动
7. **桌面环境加载** - 图形界面和用户环境加载
8. **启动完成** - 系统准备就绪

## 🔧 故障场景

### 支持的故障类型
- **找不到操作系统** - 引导设备配置问题
- **引导配置数据丢失** - BCD损坏或丢失
- **硬件故障** - 内存或其他硬件问题
- **BIOS设置错误** - 引导顺序配置错误

### 虚拟工具
- **BIOS设置界面** - 完整的BIOS模拟环境
- **命令行终端** - Windows恢复环境命令行
- **交互式解决方案** - 分步骤的故障排除指导

## 🎨 界面特性

- 🌙 支持深色/浅色主题
- 📱 完全响应式设计
- ✨ 流畅的动画效果
- 🎯 直观的用户界面
- ♿ 无障碍访问支持

## 🧪 测试

项目包含完整的测试套件：

- **单元测试**: 使用 Vitest 进行组件和逻辑测试
- **端到端测试**: 使用 Cypress 进行完整流程测试
- **类型检查**: TypeScript 静态类型检查

## 📄 项目结构

```
src/
├── components/          # 可复用组件
│   ├── VirtualBios.vue     # 虚拟BIOS界面
│   ├── VirtualTerminal.vue # 虚拟终端
│   └── LoadingSpinner.vue  # 加载动画
├── composables/         # Vue组合式函数
│   └── useBootSimulator.ts # 引导模拟器状态管理
├── data/               # 静态数据
│   ├── bootStages.ts      # 引导阶段数据
│   └── bootErrors.ts      # 故障场景数据
├── types/              # TypeScript类型定义
│   └── boot.ts            # 引导相关类型
├── views/              # 页面组件
│   ├── HomePage.vue       # 主页
│   ├── SimulatorPage.vue  # 模拟器页面
│   └── TroubleshootingPage.vue # 故障排除页面
└── theme/              # 样式和主题
    ├── variables.css      # CSS变量
    └── animations.css     # 动画效果
```

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Ionic Framework](https://ionicframework.com/) - 优秀的移动端UI框架
- [Vue.js](https://vuejs.org/) - 渐进式JavaScript框架
- [TypeScript](https://www.typescriptlang.org/) - JavaScript的超集
- [Vite](https://vitejs.dev/) - 快速的构建工具

---

⭐ 如果这个项目对你有帮助，请给它一个星标！