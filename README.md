# EPUB 转 Markdown 转换器

一个现代化的、完全在浏览器端运行的 EPUB 到 Markdown 转换工具。

[English](#english) | [中文](#中文)

## 中文

### ✨ 特性

- **🔒 安全私密**：所有处理都在浏览器本地完成，文件不会上传到任何服务器
- **⚡ 快速高效**：使用现代 Web 技术实现即时转换
- **📚 智能分章**：自动识别章节标题，按章节分割文件
- **🎯 灵活下载**：支持下载单章、所有章节（ZIP）或完整文件
- **🎨 现代界面**：优雅的用户界面，流畅的动画效果
- **📖 章节预览**：转换后可逐章浏览内容

### 🚀 快速开始

1. 克隆项目：
   ```bash
   git clone https://github.com/你的用户名/epub-converter.git
   cd epub-converter
   ```

2. 安装依赖：
   ```bash
   npm install
   ```

3. 启动开发服务器：
   ```bash
   npm run dev
   ```

4. 打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 📦 构建部署

```bash
npm run build
npm start
```

### 🛠️ 技术栈

- **框架**：Next.js 16 + React 19
- **样式**：Tailwind CSS 4
- **动画**：Framer Motion
- **文件处理**：JSZip + Turndown
- **语言**：TypeScript

### 📖 使用方法

1. 拖放或点击上传 EPUB 文件
2. 等待转换完成（通常只需几秒）
3. 使用左右箭头浏览各个章节
4. 选择下载方式：
   - **下载当前章节**：下载正在查看的章节
   - **全部章节 (ZIP)**：下载所有章节的压缩包
   - **下载完整文件**：下载合并后的完整 Markdown 文件

### 🎯 核心功能

#### 智能章节识别
- 自动识别 `# 标题` (h1) 或 `## 标题` (h2) 作为章节分隔
- 使用章节标题作为文件名（支持中文）
- 如果没有明确章节结构，按大小自动分割（每 50KB）

#### 文件命名
- 直接使用章节标题命名，例如：`第一章-引言.md`
- 保留中文字符，只移除不兼容的特殊字符
- 如果无法提取标题，使用 `第X章.md` 格式

### 📝 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

### 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## English

### ✨ Features

- **🔒 Secure & Private**: All processing happens in your browser. No files uploaded to any server
- **⚡ Fast**: Instant conversion using modern web technologies
- **📚 Smart Chapter Detection**: Automatically detects chapter titles and splits content
- **🎯 Flexible Downloads**: Download single chapter, all chapters (ZIP), or complete file
- **🎨 Modern UI**: Elegant interface with smooth animations
- **📖 Chapter Preview**: Browse content chapter by chapter after conversion

### 🚀 Quick Start

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/epub-converter.git
   cd epub-converter
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### 📦 Build & Deploy

```bash
npm run build
npm start
```

### 🛠️ Tech Stack

- **Framework**: Next.js 16 + React 19
- **Styling**: Tailwind CSS 4
- **Animation**: Framer Motion
- **File Processing**: JSZip + Turndown
- **Language**: TypeScript

### 📖 How to Use

1. Drag & drop or click to upload an EPUB file
2. Wait for conversion (usually takes a few seconds)
3. Use arrow buttons to browse chapters
4. Choose download option:
   - **Download Current Chapter**: Download the chapter you're viewing
   - **All Chapters (ZIP)**: Download all chapters as a ZIP file
   - **Download Complete File**: Download merged Markdown file

### 🎯 Key Features

#### Smart Chapter Detection
- Automatically detects `# Title` (h1) or `## Title` (h2) as chapter separators
- Uses chapter titles as filenames (supports Chinese characters)
- Auto-splits by size (50KB chunks) if no clear chapter structure

#### File Naming
- Uses chapter titles directly, e.g., `Chapter-1-Introduction.md`
- Preserves Chinese characters, removes only incompatible special characters
- Falls back to `Chapter-X.md` format if title cannot be extracted

### 📝 License

MIT License - see [LICENSE](LICENSE) file for details

### 🤝 Contributing

Issues and Pull Requests are welcome!
