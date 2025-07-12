# 🐍 贪吃蛇游戏

一个使用 React + TypeScript 构建的现代化贪吃蛇游戏，包含完整的单元测试和端到端测试。

## ✨ 功能特性

### 🎮 游戏功能
- **完整的游戏逻辑** - 蛇的移动、食物生成、碰撞检测
- **键盘控制** - 使用方向键控制蛇的移动方向
- **分数系统** - 每吃一个食物得10分
- **游戏状态管理** - 开始、进行中、结束状态
- **防止反向移动** - 蛇不能直接反向移动
- **游戏重置** - 游戏结束后可以重新开始

### 🎨 视觉效果
- **现代化UI设计** - 渐变背景、圆角设计、阴影效果
- **动画效果** - 食物脉冲动画、按钮悬停效果
- **蛇身设计** - 蛇头有特殊样式和眼睛效果
- **响应式设计** - 适配不同屏幕尺寸

### 🧪 测试覆盖
- **单元测试** - 使用 Jest + React Testing Library
- **端到端测试** - 使用 Cypress
- **测试覆盖率** - 73.41% 代码覆盖率
- **自定义测试命令** - 简化测试编写

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm start
```

游戏将在 `http://localhost:3000` 运行。

### 运行测试

#### 单元测试
```bash
# 运行所有单元测试
npm test

# 运行测试并生成覆盖率报告
npm run test:coverage

# 运行简化的核心功能测试
npm test -- --testPathPattern=App.simple.test.tsx --watchAll=false
```

#### 端到端测试
```bash
# 运行所有E2E测试
npm run test:e2e

# 打开Cypress测试界面
npm run test:e2e:open
```

## 🎯 游戏操作

- **开始游戏** - 按任意方向键
- **控制蛇的移动** - 使用 ↑↓←→ 方向键
- **游戏目标** - 吃红色食物增长蛇身并得分
- **游戏结束** - 撞到墙壁或自身
- **重新开始** - 点击"重新开始"按钮

## 📁 项目结构

```
snake-game/
├── src/
│   ├── App.tsx               # 主游戏组件
│   ├── App.test.tsx          # 完整的单元测试
│   ├── App.simple.test.tsx   # 简化的核心功能测试
│   ├── App.css               # 游戏样式
│   └── index.tsx             # 应用入口
├── cypress/
│   ├── e2e/
│   │   └── snake-game.cy.ts  # 端到端测试
│   ├── support/
│   │   ├── commands.ts       # 自定义Cypress命令
│   │   └── e2e.ts           # Cypress支持文件
│   └── cypress.config.ts     # Cypress配置
├── public/                   # 静态资源
├── package.json              # 项目配置
├── README.md                 # 项目说明
└── TESTING.md               # 测试文档
```

## 🧪 测试详情

### 单元测试覆盖
- ✅ 游戏初始化 (10/10 通过)
- ✅ 游戏控制 (3/3 通过)
- ✅ 游戏状态管理 (2/2 通过)
- ✅ UI元素显示 (2/2 通过)
- ✅ 键盘事件处理 (1/1 通过)

### 端到端测试覆盖
- ✅ 游戏初始化测试
- ✅ 游戏控制测试
- ✅ 游戏机制测试
- ✅ 食物和得分测试
- ✅ 游戏重置测试
- ✅ 视觉元素测试
- ✅ 游戏状态转换测试
- ✅ 性能和响应性测试
- ✅ 可访问性测试

### 测试覆盖率
```
File                | % Stmts | % Branch | % Funcs | % Lines
--------------------|---------|----------|---------|---------
All files           |   73.41 |    74.46 |   72.22 |   72.22
App.tsx            |   85.29 |    81.39 |   81.25 |   85.24
```

## 🛠️ 技术栈

- **前端框架** - React 19.1.0
- **开发语言** - TypeScript 4.9.5
- **样式** - CSS3 (渐变、动画、响应式)
- **测试框架** - Jest + React Testing Library
- **端到端测试** - Cypress 14.5.1
- **构建工具** - Create React App

## 🎮 游戏配置

- **游戏板尺寸** - 20x20 网格
- **初始蛇位置** - 中心位置，3节身体
- **游戏速度** - 150ms 每步
- **初始方向** - 向上
- **分数规则** - 每吃一个食物得10分

## 📱 响应式设计

游戏支持多种屏幕尺寸：
- **移动端** (375x667) - 缩放适配
- **平板** (768x1024) - 中等缩放
- **桌面端** (1280x720) - 完整显示

## 🔧 自定义Cypress命令

项目包含以下自定义命令：

```typescript
cy.startSnakeGame()           // 开始游戏
cy.endSnakeGame()             // 结束游戏
cy.resetSnakeGame()           // 重置游戏
cy.checkGameState('playing')  // 检查游戏状态
cy.moveSnake('up', 3)         // 移动蛇
cy.checkScore(10)             // 检查分数
cy.verifySnakeElements()      // 验证蛇元素
cy.testResponsiveDesign()     // 测试响应式设计
```

## 🚀 部署

### 构建生产版本
```bash
npm run build
```

### 本地预览生产版本
```bash
npx serve -s build
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📚 相关文档

- [测试文档](./TESTING.md) - 详细的测试说明
- [React 文档](https://reactjs.org/)
- [Cypress 文档](https://docs.cypress.io/)
- [Jest 文档](https://jestjs.io/)
