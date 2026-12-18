#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const inputPath = args[0];

if (!inputPath) {
  console.error(
    "Usage: npm run extract-frames -- <path-to-video.mp4> [fps=15] [quality=82]"
  );
  process.exit(1);
}

const resolvedInput = path.resolve(inputPath);
if (!fs.existsSync(resolvedInput)) {
  console.error(`Input video not found: ${resolvedInput}`);
  process.exit(1);
}

const fps = Number(args[1] || 15);
const quality = Number(args[2] || 82);
const outputDir = path.resolve("public", "hero-frames");

fs.mkdirSync(outputDir, { recursive: true });
for (const file of fs.readdirSync(outputDir)) {
  if (file.endsWith(".webp") || file === "manifest.json") {
    fs.unlinkSync(path.join(outputDir, file));
  }
}

const probeRaw = execFileSync(
  "ffprobe",
  [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_entries",
    "stream=width,height",
    "-of",
    "json",
    resolvedInput
  ],
  { encoding: "utf-8" }
);

const probeData = JSON.parse(probeRaw);
const stream = probeData.streams?.[0] ?? { width: 496, height: 864 };
const srcWidth = Number(stream.width || 496);
const srcHeight = Number(stream.height || 864);

// Keep native crisp size up to 1280px wide for landscape or 640px for vertical clips
const maxTargetWidth = srcWidth >= srcHeight ? 1280 : Math.min(srcWidth, 640);
const scaleFilter =
  srcWidth > maxTargetWidth
    ? `fps=${fps},scale=${maxTargetWidth}:-2:flags=lanczos`
    : `fps=${fps}`;

console.log(
  `Extracting frames from ${resolvedInput} (${srcWidth}x${srcHeight}) at ${fps} FPS...`
);

execFileSync(
  "ffmpeg",
  [
    "-y",
    "-i",
    resolvedInput,
    "-vf",
    scaleFilter,
    "-c:v",
    "libwebp",
    "-quality",
    String(quality),
    path.join(outputDir, "frame_%04d.webp")
  ],
  { stdio: "inherit" }
);

const extractedFiles = fs
  .readdirSync(outputDir)
  .filter((f) => /^frame_\d+\.webp$/.test(f))
  .sort();

const outWidth = srcWidth > maxTargetWidth ? maxTargetWidth : srcWidth;
const outHeight =
  srcWidth > maxTargetWidth
    ? Math.round((srcHeight * maxTargetWidth) / srcWidth / 2) * 2
    : srcHeight;

const manifest = {
  frameCount: extractedFiles.length,
  width: outWidth,
  height: outHeight,
  aspect: outWidth >= outHeight ? "landscape" : "portrait",
  pattern: "/hero-frames/frame_{index}.webp",
  pad: 4,
  source: path.basename(resolvedInput)
};

fs.writeFileSync(
  path.join(outputDir, "manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
  "utf-8"
);

console.log(
  `Done: ${manifest.frameCount} WebP frames (${outWidth}x${outHeight}) written to public/hero-frames/`
);
