# 🚀 部署指南

本项目支持多种部署方式，包括Vercel、GitHub Pages等。

## 📦 Vercel部署

### 自动部署（推荐）

项目已配置GitHub Actions自动部署到Vercel。

#### 1. 设置Vercel Secrets

在GitHub仓库设置中添加以下Secrets：

1. 访问 [GitHub仓库设置](https://github.com/laslyzhou/snake-game/settings/secrets/actions)
2. 点击 "New repository secret"
3. 添加以下secrets：

```
VERCEL_TOKEN=your_vercel_token
VERCEL_ORG_ID=your_org_id
VERCEL_PROJECT_ID=your_project_id
```

#### 2. 获取Vercel配置信息

1. 安装Vercel CLI：
```bash
npm i -g vercel
```

2. 登录Vercel：
```bash
vercel login
```

3. 初始化项目：
```bash
vercel
```

4. 获取配置信息：
```bash
vercel env ls
```

### 手动部署

#### 1. 安装Vercel CLI
```bash
npm i -g vercel
```

#### 2. 登录Vercel
```bash
vercel login
```

#### 3. 部署项目
```bash
vercel --prod
```

## 🌐 GitHub Pages部署

### 自动部署

项目也支持GitHub Pages自动部署：

1. 在GitHub仓库设置中启用GitHub Pages
2. Source选择 "Deploy from a branch"
3. Branch选择 "gh-pages"
4. 每次推送到main分支时会自动部署

### 手动部署

```bash
# 构建项目
npm run build

# 部署到GitHub Pages
npx gh-pages -d build
```

## 🔧 环境变量

### 开发环境
```bash
REACT_APP_ENV=development
```

### 生产环境
```bash
REACT_APP_ENV=production
NODE_ENV=production
```

## 📊 部署状态

- **Vercel**: 自动部署，每次push到main分支
- **GitHub Pages**: 自动部署，每次push到main分支
- **测试**: 部署前自动运行测试
- **构建**: 自动构建生产版本

## 🎯 部署URL

部署成功后，你的应用将在以下地址可用：

- **Vercel**: `https://snake-game-xxx.vercel.app`
- **GitHub Pages**: `https://laslyzhou.github.io/snake-game`

## 🔍 部署检查清单

- [ ] 所有测试通过
- [ ] 构建成功
- [ ] 环境变量配置正确
- [ ] 域名设置正确
- [ ] SSL证书有效
- [ ] 性能优化完成

## 🛠️ 故障排除

### 常见问题

1. **构建失败**
   - 检查Node.js版本
   - 确保所有依赖已安装
   - 查看构建日志

2. **环境变量问题**
   - 确保所有必需的secrets已设置
   - 检查环境变量名称是否正确

3. **路由问题**
   - 确保vercel.json配置正确
   - 检查SPA路由配置

### 调试命令

```bash
# 本地构建测试
npm run build

# 本地预览构建结果
npx serve -s build

# 检查Vercel配置
vercel --debug

# 查看部署日志
vercel logs
```

## 📈 性能优化

### 构建优化
- 代码分割
- 资源压缩
- 缓存策略

### 运行时优化
- 懒加载
- 图片优化
- CDN加速

## 🔄 回滚部署

如果需要回滚到之前的版本：

```bash
# Vercel回滚
vercel rollback

# GitHub Pages回滚
git checkout <previous-commit>
git push origin main
``` 