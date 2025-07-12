# 贪吃蛇游戏测试文档

本项目包含完整的单元测试和端到端测试，确保游戏功能的正确性和稳定性。

## 测试结构

```
snake-game/
├── src/
│   ├── App.test.tsx          # 完整的单元测试
│   ├── App.simple.test.tsx   # 简化的核心功能测试
│   └── App.tsx               # 主游戏组件
├── cypress/
│   ├── e2e/
│   │   └── snake-game.cy.ts  # 端到端测试
│   ├── support/
│   │   ├── commands.ts       # 自定义Cypress命令
│   │   └── e2e.ts           # Cypress支持文件
│   └── cypress.config.ts     # Cypress配置
└── TESTING.md               # 本测试文档
```

## 单元测试

### 运行所有单元测试
```bash
npm test
```

### 运行测试并生成覆盖率报告
```bash
npm run test:coverage
```

### 运行简化的核心功能测试
```bash
npm test -- --testPathPattern=App.simple.test.tsx --watchAll=false
```

### 测试覆盖范围

#### 核心功能测试 (App.simple.test.tsx)
- ✅ 游戏初始化
- ✅ 游戏控制
- ✅ 游戏状态管理
- ✅ UI元素显示
- ✅ 键盘事件处理

#### 完整功能测试 (App.test.tsx)
- ✅ 游戏初始化
- ✅ 游戏控制
- ✅ 游戏机制
- ✅ 游戏重置
- ✅ 食物生成
- ✅ 蛇身渲染
- ✅ 键盘事件处理
- ✅ 游戏状态管理

## 端到端测试

### 运行端到端测试
```bash
# 运行所有E2E测试
npm run test:e2e

# 打开Cypress测试界面
npm run test:e2e:open
```

### E2E测试覆盖范围

#### 游戏初始化测试
- ✅ 显示游戏标题和初始UI
- ✅ 渲染正确尺寸的游戏板

#### 游戏控制测试
- ✅ 按方向键开始游戏
- ✅ 响应所有方向键
- ✅ 忽略非方向键输入

#### 游戏机制测试
- ✅ 蛇的移动
- ✅ 撞墙游戏结束
- ✅ 显示最终得分

#### 食物和得分测试
- ✅ 显示食物
- ✅ 吃食物增加分数

#### 游戏重置测试
- ✅ 点击重置按钮重置游戏

#### 视觉元素测试
- ✅ 蛇头和蛇身样式
- ✅ 食物动画
- ✅ 响应式设计

#### 游戏状态转换测试
- ✅ 开始到游戏状态
- ✅ 游戏到结束状态
- ✅ 结束到开始状态

#### 性能和响应性测试
- ✅ 处理快速按键
- ✅ 保持流畅游戏体验

#### 可访问性测试
- ✅ 屏幕阅读器支持
- ✅ 可点击的重置按钮

## 自定义Cypress命令

项目包含以下自定义命令，可以在E2E测试中使用：

```typescript
// 开始游戏
cy.startSnakeGame()

// 结束游戏（撞墙）
cy.endSnakeGame()

// 重置游戏
cy.resetSnakeGame()

// 等待游戏准备就绪
cy.waitForGameReady()

// 检查游戏状态
cy.checkGameState('start' | 'playing' | 'gameOver')

// 移动蛇
cy.moveSnake('up' | 'down' | 'left' | 'right', times)

// 检查分数
cy.checkScore(expectedScore)

// 验证蛇元素
cy.verifySnakeElements()

// 测试响应式设计
cy.testResponsiveDesign()
```

## 测试最佳实践

### 单元测试
1. **测试核心功能**：专注于游戏逻辑和状态管理
2. **模拟依赖**：使用jest.mock()模拟Math.random等
3. **异步测试**：使用act()包装异步操作
4. **事件测试**：测试键盘事件和用户交互

### 端到端测试
1. **真实用户场景**：模拟真实用户操作
2. **视觉验证**：检查UI元素和样式
3. **响应式测试**：在不同屏幕尺寸下测试
4. **性能测试**：验证游戏流畅性

### 测试数据
- 游戏板尺寸：20x20
- 初始蛇位置：{x: 10, y: 10}, {x: 10, y: 11}, {x: 10, y: 12}
- 游戏速度：150ms
- 初始方向：向上

## 故障排除

### 常见问题

1. **测试超时**
   - 增加测试超时时间
   - 检查异步操作是否正确包装

2. **元素未找到**
   - 使用data-testid属性
   - 检查元素是否在DOM中

3. **游戏状态不一致**
   - 确保测试间状态重置
   - 使用beforeEach清理状态

### 调试技巧

1. **使用screen.debug()**查看DOM结构
2. **使用cy.debug()**在Cypress中调试
3. **检查控制台错误**
4. **验证测试环境设置**

## 持续集成

建议在CI/CD流程中包含以下测试：

```yaml
# 示例CI配置
test:
  - npm run test:coverage
  - npm run test:e2e
```

确保测试覆盖率保持在80%以上，E2E测试通过率100%。 