# Lens — Local AI Reverse Image Search

<p align="center">
  <strong>A local-first desktop app for reverse image search, powered by CLIP</strong>
</p>

<p align="center">Website: <a href="https://www.akios.cn/">https://www.akios.cn/</a> · Author: <a href="https://github.com/River-ak">River-ak</a> · <a href="https://x.com/Sin9078">@Sin9078</a></p>

> **About this repository:** This is the public overview repository for Lens. The main application source code lives in a private repository. This repo contains product screenshots, the Grok integration design doc ([docs/grok-integration.md](./docs/grok-integration.md)), and a working prototype for Grok vision tagging ([examples/grok-vision-tagging.ts](./examples/grok-vision-tagging.ts)).

## Screenshots

![Lens reverse image search results](./e81f6582-241d-45e4-aca6-d0a98a789027.png)

![Lens local library search](./9be9005b-5f2b-4ef2-a903-79361ab514db.webp)

![Lens drag-and-drop upload](./4697dc8e-ac3c-424d-ae1b-428f5608aef1.png)

---

## What is Lens?

**Lens** is a local image search tool for designers and anyone managing large image libraries. It uses **CLIP AI models** for accurate reverse image search: scanning, feature extraction, and similarity search all happen locally on your machine, so your images never leave your computer.

### Key features

- **Local reverse image search** — drop in an image, find visually similar images in your local library in seconds
- **Web image search** — the same query also searches the Nipic stock image library in parallel
- **Multi-format support** — JPEG, PNG, WEBP, BMP, GIF, TIFF, and more
- **AI understanding** — CLIP-based semantic features (ViT-L/14 by default, 768-dim embeddings)
- **Folder watching** — new images in watched folders are indexed automatically
- **Dual performance modes** — quiet/turbo modes switch automatically; smooth even with 100k+ images
- **License activation** — built-in activation-code licensing system
- **Admin console** — web dashboard for licenses, assets, and release management
- **Auto-update** — built-in updater with optional forced updates

---

## System requirements

| | Windows | macOS |
|------|---------|-------|
| OS | Windows 10/11 (64-bit) | macOS 12+ (Intel / Apple Silicon) |
| RAM | 8 GB minimum, 16 GB recommended | Same |
| Disk | 10 GB free | Same |
| GPU | NVIDIA GPU (optional, accelerates inference) | — |

---

## Quick start

### Install

| Platform | Installer |
|------|--------|
| Windows | Download `Lens-Setup-x.x.x.exe` and run the installer |
| macOS | Download `Lens-x.x.x-arm64.dmg` (Apple Silicon) or `Lens-x.x.x-x64.dmg` (Intel) and drag it into Applications |

> Installers are available on the [official website](https://www.akios.cn/). On first launch, the app downloads the AI model automatically (~400 MB).

### Workflow

```
1. Launch the app
2. Add the image folders you want to search
3. Wait for the initial index to build (folders are then watched automatically)
4. Upload an image to search (local + web results in parallel)
5. Browse similar-image results
```

---

## Tech stack

### Desktop app (Electron)

| Technology | Purpose |
|------|------|
| [Electron 33](https://www.electronjs.org/) | Cross-platform desktop framework |
| [electron-vite](https://electron-vite.github.io/) | Electron + Vite build tooling |
| [electron-builder](https://www.electron.build/) | Packaging & releases (Windows NSIS / macOS DMG+ZIP) |

### Frontend (React)

| Technology | Purpose |
|------|------|
| [React 18](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Framer Motion](https://www.framer.com/motion/) | Animation |
| [Zustand](https://zustand-demo.pmnd.rs/) | State management |
| [Lucide Icons](https://lucide.dev/) | Icons |
| [shadcn/ui](https://ui.shadcn.com/) | UI components |
| [Radix UI](https://www.radix-ui.com/) | Accessible primitives |

### Local data & search

| Technology | Purpose |
|------|------|
| [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) | High-performance SQLite (WAL mode) |
| [Sharp](https://sharp.pixelplumbing.com/) | Image processing |
| [Chokidar](https://github.com/paulmillr/chokidar) | Folder watching |
| [HNSWLib](https://github.com/nmslib/hnswlib) | Approximate nearest-neighbor vector search |

### AI inference

| Technology | Purpose |
|------|------|
| [ONNX Runtime](https://onnxruntime.ai/) | Cross-platform AI inference engine |
| [CLIP](https://openai.com/research/clip) | Image embeddings (ViT-B/32 512-dim / ViT-L/14 768-dim, L/14 by default) |

### Cloud (admin / licensing / updates)

| Technology | Purpose |
|------|------|
| [Fastify](https://fastify.dev/) | Cloud API service (Node.js) |
| [PostgreSQL](https://www.postgresql.org/) | Cloud database |
| [Docker](https://www.docker.com/) | Containerized deployment |
| React 18 + Vite | Admin console frontend |

---

## Project structure

The main application (private repository) is organized as follows. This public repository contains only the overview, screenshots, integration docs, and prototype code.

```
Lens/
├── src/                          # Desktop app source
│   ├── main/                     # Electron main process
│   │   ├── services/             # Core services (search/index/models/licensing/cache)
│   │   ├── ipc/                  # IPC handlers
│   │   └── workers/              # Worker processes (feature extraction/hashing)
│   ├── preload/                  # Preload scripts
│   └── renderer/                 # Renderer process (React frontend)
├── server/                       # Cloud API (Fastify + PostgreSQL, Docker)
├── admin-frontend/               # Admin console frontend (React + Vite)
├── tests/                        # Automated tests (vitest)
├── website/                      # Official website assets
├── build/                        # Packaging assets (icons, etc.)
├── scripts/                      # Build scripts
└── package.json
```

---

## How it works

### Reverse image search

```
1. User uploads an image
2. CLIP extracts its feature vector (ViT-L/14, 768-dim)
3. HNSW vector index finds the nearest neighbors
4. Similar images are returned, ranked by similarity
```

### Indexing

```
1. Scan all images in the selected folders
2. Hash each file with imohash (sampling hash, ~1000x faster than MD5)
3. Extract CLIP feature vectors
4. Store embeddings in SQLite + HNSW index
```

### Performance scheduling

```
1. Dual modes: quiet mode (low resource use) / turbo mode (full-speed indexing)
2. Switches automatically based on system idle state
3. Full indexing of 100k images: 9-13 hours; incremental updates: 5-15 minutes
```

---

## Roadmap

- **Grok integration (in progress)**: Add Grok vision for semantic tagging, image description, and natural-language photo search, complementing the local CLIP-based reverse image search. Design + prototype: [docs/grok-integration.md](./docs/grok-integration.md) · [examples/grok-vision-tagging.ts](./examples/grok-vision-tagging.ts)

---

## License

Released under the **MIT License**.

---

## Contributing

Issues and pull requests are welcome.

---

<p align="center">Made with ❤️ by River-ak</p>
