# 本视界 Lens - 本地以图搜图工具

<p align="center">
  <strong>本地图片智能搜索工具 | 基于 CLIP AI 模型的以图搜图桌面应用</strong>
</p>

<p align="center">官网 Website: <a href="https://www.akios.cn/">https://www.akios.cn/</a> · 作者 Author: <a href="https://github.com/River-ak">River-ak</a> · <a href="https://x.com/Sin9078">@Sin9078</a></p>

## 🖼️ 界面截图 Screenshots

![Lens reverse image search results](./e81f6582-241d-45e4-aca6-d0a98a789027.png)

![Lens local library search](./9be9005b-5f2b-4ef2-a903-79361ab514db.webp)

![Lens drag-and-drop upload](./4697dc8e-ac3c-424d-ae1b-428f5608aef1.png)



---

## 📱 产品介绍

**本视界 Lens** 是一款本地图片搜索工具，利用 **CLIP AI 模型**实现精准的以图搜图功能。图片扫描、特征提取、相似搜索全部在本地完成，保护用户隐私，无需上传图片到云端。

### 核心特性

- 🔍 **本地以图搜图** - 上传图片，秒级找到本地相似图片
- 🌐 **昵图网以图搜图** - 上传图片，自动同步搜索昵图网图库素材
- 🖼️ **多格式支持** - JPEG、PNG、WEBP、BMP、GIF、TIFF 等主流格式
- 🤖 **AI 智能识别** - 基于 CLIP 模型理解图片内容语义（默认 ViT-L-14，768 维特征）
- 📂 **文件夹监控** - 自动监控指定文件夹，新图片自动建索引
- ⚡ **双模式性能调度** - 安静/极速模式自动切换，10 万级图片也不卡顿
- 🔐 **授权验证** - 完善的激活码授权系统
- 📊 **管理后台** - Web 端后台，管理授权、素材、更新发布
- 🔄 **自动更新** - 内置更新系统，支持强制/普通更新

---

## 🖥️ 系统要求

| 项目 | Windows | macOS |
|------|---------|-------|
| 操作系统 | Windows 10/11（64 位） | macOS 12+（Intel / Apple 芯片） |
| 内存 | 8 GB 起，推荐 16 GB | 同左 |
| 存储 | 10 GB 可用空间 | 同左 |
| 显卡 | NVIDIA GPU（可选，加速推理） | - |

---

## 🚀 快速开始

### 安装

| 平台 | 安装包 |
|------|--------|
| Windows | 下载 `本视界-Setup-x.x.x.exe`，运行安装向导 |
| macOS | 下载 `Lens-x.x.x-arm64.dmg`（Apple 芯片）或 `Lens-x.x.x-x64.dmg`（Intel），拖入「应用程序」 |

> 安装包在[官网](https://www.akios.cn/)下载；安装后首次启动会自动下载 AI 模型（约 400MB）。

### 使用流程

```
1. 启动程序
2. 添加要搜索的图片文件夹
3. 等待图片索引建立完成（首次扫描后自动监控新图片）
4. 上传图片进行搜索（本地 + 昵图网并行）
5. 查看相似图片结果
```

---

## 🛠️ 技术栈

### 桌面应用（Electron）

| 技术 | 说明 |
|------|------|
| [Electron 33](https://www.electronjs.org/) | 跨平台桌面应用框架 |
| [electron-vite](https://electron-vite.github.io/) | Electron + Vite 构建工具 |
| [electron-builder](https://www.electron.build/) | 打包发布工具（Windows NSIS / macOS DMG+ZIP） |

### 前端（React）

| 技术 | 说明 |
|------|------|
| [React 18](https://react.dev/) | UI 框架 |
| [TypeScript](https://www.typescriptlang.org/) | 类型安全 |
| [Tailwind CSS](https://tailwindcss.com/) | 样式解决方案 |
| [Framer Motion](https://www.framer.com/motion/) | 动画库 |
| [Zustand](https://zustand-demo.pmnd.rs/) | 状态管理 |
| [Lucide Icons](https://lucide.dev/) | 图标库 |
| [shadcn/ui](https://ui.shadcn.com/) | UI 组件库 |
| [Radix UI](https://www.radix-ui.com/) | 无障碍组件 |

### 本地数据与搜索

| 技术 | 说明 |
|------|------|
| [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) | 高性能 SQLite（WAL 模式） |
| [Sharp](https://sharp.pixelplumbing.com/) | 图片处理 |
| [Chokidar](https://github.com/paulmillr/chokidar) | 文件夹监控 |
| [HNSWLib](https://github.com/nmslib/hnswlib) | 向量近似最近邻搜索 |

### AI 推理

| 技术 | 说明 |
|------|------|
| [ONNX Runtime](https://onnxruntime.ai/) | 跨平台 AI 推理引擎 |
| [CLIP](https://openai.com/research/clip) | 图片特征提取（ViT-B/32 512 维 / ViT-L-14 768 维，默认 L-14） |

### 云端（管理后台 / 授权 / 更新）

| 技术 | 说明 |
|------|------|
| [Fastify](https://fastify.dev/) | 云端 API 服务（Node.js） |
| [PostgreSQL](https://www.postgresql.org/) | 云端数据库 |
| [Docker](https://www.docker.com/) | 服务容器化部署 |
| React 18 + Vite | 管理后台前端（admin-frontend） |

### 昵图网素材爬虫（独立工具）

| 技术 | 说明 |
|------|------|
| Node.js + tsx | 运行环境（TypeScript 直跑） |
| [Cheerio](https://cheerio.js.org/) | 页面解析 |
| [onnxruntime-node](https://onnxruntime.ai/) | 图片特征提取（用于查重） |

---

## 📁 项目结构

```
本视界-Lens/
├── src/                          # 桌面应用源码
│   ├── main/                     # Electron 主进程
│   │   ├── services/             # 核心服务（搜索/索引/模型/授权/缓存等）
│   │   ├── ipc/                  # IPC 通信（含昵图网搜索、缩略图缓存）
│   │   └── workers/              # Worker 进程（特征提取/哈希）
│   ├── preload/                  # 预加载脚本
│   └── renderer/                 # 渲染进程（React 前端）
│       └── src/
│           ├── components/       # UI 组件
│           ├── store/            # Zustand 状态
│           └── utils/            # 工具函数
├── server/                       # 云端 API（Fastify + PostgreSQL，Docker 部署）
├── admin-frontend/               # 管理后台前端（React + Vite）
├── tools/nipic-crawler/          # 昵图网素材爬虫（独立工具，双击 启动爬虫工具.command）
├── tests/                        # 自动化测试（vitest）
├── website/                      # 官网素材
├── build/                        # 打包资源（图标等）
├── scripts/                      # 构建脚本
├── extraResources/               # 额外资源（ImageMagick 等）
├── certs/                        # 证书
├── deliverables/                 # 交付文档
├── .workbuddy/                   # 项目数据与开发记忆
└── package.json                  # 项目配置
```

---

## ⚙️ 开发

### 环境准备

```bash

# 安装依赖（postinstall 自动重编译 better-sqlite3）
npm install

# 启动开发模式（自动打开应用窗口）
npm run dev
```

### 构建

```bash
# 构建生产版本
npm run build

# 打包 Windows 安装包
npm run package

# 打包 macOS 安装包（DMG + ZIP）
npm run package:mac
```

### 代码检查与测试

```bash
# 类型检查
npm run typecheck

# ESLint 检查
npm run lint

# 自动化测试（vitest）
npm test
```

---

## 💡 核心功能实现

### 以图搜图流程

```
1. 用户上传图片
2. 使用 CLIP 模型提取图片特征向量（ViT-L-14，768 维）
3. 在 HNSW 向量索引中搜索相似向量
4. 返回相似图片结果（按相似度排序）
```

### 昵图网以图搜图

```
1. 用户上传图片后，本地 + 昵图网两路并行搜索
2. 昵图网结果通过主进程代理拉取缩略图（防盗链处理）
3. 缩略图经 LRU 缓存 + sharp 压缩，滚动秒显不卡顿
4. 点开详情可查看格式/大小/颜色模式/上传者等元数据
```

### 文件索引

```
1. 扫描指定文件夹中的所有图片
2. 使用 imohash 计算文件哈希（采样哈希，比 MD5 快约 1000 倍）
3. 使用 CLIP 提取特征向量
4. 存储到 SQLite + HNSW 索引
```

### 文件夹监控

```
1. 使用 Chokidar 监听文件夹变化
2. 新增文件自动提取特征并建索引
3. 删除文件从索引中移除
```

### 性能调度

```
1. 双模式：安静模式（低资源占用）/ 极速模式（全力建索引）
2. 系统空闲自动切换，用户使用时自动让路
3. 10 万级图片全量建索引 9-13 小时，增量仅 5-15 分钟
```

---

## 📝 文档

产品介绍与下载见官网：https://www.akios.cn/

---

## 🗺️ 路线图 Roadmap

- **接入 Grok 做图像理解**：计划接入 Grok 的视觉能力，为本地图片库增加语义标签、内容描述和自然语言搜图，与现有 CLIP 本地以图搜图互补。
- **Grok integration (in progress)**: Add Grok vision for semantic tagging, image description, and natural-language photo search, complementing the local CLIP-based reverse image search. Design + prototype: [docs/grok-integration.md](./docs/grok-integration.md) · [examples/grok-vision-tagging.ts](./examples/grok-vision-tagging.ts)

---

## 📄 开源协议

本项目基于 **MIT 协议**开源。

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

<p align="center">Made with ❤️ by River-ak</p>
