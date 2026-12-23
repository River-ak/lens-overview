# Grok Vision Integration Plan / Grok 图像理解接入方案

> Status: prototype / 原型阶段. Lens currently runs 100% locally with CLIP.
> Grok features will be opt-in: no image leaves the device unless the user enables it.

## Why Grok / 为什么接 Grok

Lens（本视界）is a local reverse-image-search desktop app (Electron + CLIP ViT-L/14,
HNSW index, SQLite). CLIP is great at "find images that look like this one",
but weak at understanding *what is in* an image. Grok vision fills that gap:

| Capability | CLIP (local, today) | Grok vision (planned, opt-in) |
|---|---|---|
| Reverse image search | ✅ core feature | — |
| Semantic tags （语义标签） | ❌ | ✅ subject, style, colors, scene |
| Natural-language search （自然语言搜图） | ⚠️ text embedding only | ✅ "red floral dress pattern, vintage style" |
| Image description （内容描述） | ❌ | ✅ one-line caption per image |
| Pattern/print analysis （印花图案分析） | ❌ | ✅ motif, repeat type, palette |

Target users include textile/print designers who manage 100k+ pattern images
locally; semantic tags + natural-language search is their top request.

## Design / 设计原则

1. **Local-first, opt-in cloud** — indexing and search stay local. Grok tagging
   runs only when the user enables it, per folder.
2. **Thumbnail only** — send a downscaled JPEG (≤1024px) as base64, never the
   original file. Grok API accepts JPG/PNG up to 20MiB; thumbnails are ~100KB.
3. **Cache everything** — tags/captions are stored in the existing SQLite DB
   keyed by file hash (imohash), so each image is tagged once, ever.
4. **Batch + backoff** — queue tagging jobs at low priority (reuse Lens's
   quiet/turbo performance modes), respect rate limits, retry with backoff.
5. **Structured output** — prompt Grok to return strict JSON so results map
   directly onto DB columns.

## Prototype / 原型代码

See [`examples/grok-vision-tagging.ts`](../examples/grok-vision-tagging.ts):
a dependency-free TypeScript prototype that sends a local image to the Grok
API (`https://api.x.ai/v1`, OpenAI-compatible chat completions) and parses
structured tags. Run it with:

```bash
XAI_API_KEY=your-key npx tsx examples/grok-vision-tagging.ts ./pattern.jpg
```

## Roadmap / 路线

- [x] Integration design (this doc)
- [x] Vision tagging prototype (examples/)
- [ ] Settings UI: enable Grok tagging per folder, API key storage (OS keychain)
- [ ] Tag/caption columns in SQLite + FTS search over tags
- [ ] Natural-language search box combining CLIP vectors + Grok tags
- [ ] Batch tagging queue with progress + cost estimate before starting
