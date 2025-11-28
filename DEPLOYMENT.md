# 部署指南 / Deployment Guide

## 部署到 Vercel（推荐）

### 方法 1：通过 Vercel Dashboard

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Import Project"
3. 选择你的 GitHub 仓库
4. Vercel 会自动检测 Next.js 项目并配置
5. 点击 "Deploy"

### 方法 2：通过 Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

## 部署到 Netlify

1. 访问 [netlify.com](https://netlify.com)
2. 点击 "Add new site" → "Import an existing project"
3. 选择你的 GitHub 仓库
4. 构建设置：
   - Build command: `npm run build`
   - Publish directory: `.next`
5. 点击 "Deploy site"

## 部署到 GitHub Pages

由于这是一个 Next.js 应用，需要使用静态导出：

1. 修改 `next.config.ts`：
```typescript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

2. 构建：
```bash
npm run build
```

3. 部署 `out` 目录到 GitHub Pages

## 自托管部署

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

或使用 PM2：

```bash
npm install -g pm2
pm2 start npm --name "epub-converter" -- start
```

## Docker 部署

创建 `Dockerfile`：

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

构建和运行：

```bash
docker build -t epub-converter .
docker run -p 3000:3000 epub-converter
```

## 环境变量

此项目不需要环境变量，因为所有处理都在客户端完成。

## 性能优化建议

- 启用 CDN
- 配置缓存策略
- 使用 gzip/brotli 压缩
- 启用 HTTP/2
