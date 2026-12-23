/**
 * Grok vision tagging prototype for Lens （本视界）.
 *
 * Sends a local image to the Grok API and returns structured semantic tags.
 * This is a prototype for the planned opt-in Grok integration described in
 * docs/grok-integration.md — Lens itself still runs 100% locally with CLIP.
 *
 * Usage:
 *   XAI_API_KEY=your-key npx tsx examples/grok-vision-tagging.ts ./pattern.jpg
 *
 * Env:
 *   XAI_API_KEY  (required) Grok API key from console.x.ai
 *   GROK_MODEL   (optional) defaults to grok-4.7
 */
import { readFileSync } from "node:fs";
import { extname } from "node:path";

const API_BASE = "https://api.x.ai/v1";
const MODEL = process.env.GROK_MODEL ?? "grok-4.7";

export interface ImageTags {
  caption: string;        // one-line description
  tags: string[];         // semantic tags, e.g. ["floral", "vintage", "red"]
  colors: string[];       // dominant colors
  style: string;          // e.g. "watercolor", "flat vector", "photo"
  patternType: string;    // e.g. "seamless repeat", "placement print", "none"
}

const PROMPT = `Analyze this image for a local photo/pattern library.
Reply with strict JSON only, no markdown fences, in this shape:
{"caption":"one-line description","tags":["..."],"colors":["..."],"style":"...","patternType":"..."}`;

function mimeOf(path: string): string {
  return extname(path).toLowerCase() === ".png" ? "image/png" : "image/jpeg";
}

export async function tagImage(imagePath: string): Promise<ImageTags> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) throw new Error("Set XAI_API_KEY first (get a key at console.x.ai)");

  // In Lens this will be a downscaled thumbnail, never the original file.
  const base64 = readFileSync(imagePath).toString("base64");

  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: PROMPT },
            {
              type: "image_url",
              image_url: { url: `data:${mimeOf(imagePath)};base64,${base64}` },
            },
          ],
        },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Grok API ${res.status}: ${await res.text()}`);
  }
  const data = (await res.json()) as {
    choices: { message: { content: string } }[];
  };
  return JSON.parse(data.choices[0].message.content) as ImageTags;
}

// CLI entry: tag one image and print JSON (Lens will cache this in SQLite).
if (process.argv[2]) {
  tagImage(process.argv[2])
    .then((tags) => console.log(JSON.stringify(tags, null, 2)))
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}
