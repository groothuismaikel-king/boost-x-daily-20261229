// Boost X round 20261229: four quote posts, handed in as-is.
// The stories behind them: an agent directory earning $1,800/month,
// a low-bridge route planner at $2,294, a job board for AI trainers
// at ~$39K, and CodeSpring reaching $250K ARR before its first hire.
// This program only validates the post addresses in POSTS.json and
// copies that file to the output directory, byte for byte:
// exact same bytes on every run. No network, no clock, one file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputPath = join(botDir, "POSTS.json");

let payload: Buffer = Buffer.alloc(0);
try {
  payload = readFileSync(inputPath);
} catch {
  fail(`could not read ${inputPath}`);
}

let data: unknown;
try {
  data = JSON.parse(payload.toString("utf8"));
} catch {
  fail(`${inputPath} is not valid JSON`);
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("POSTS.json must contain a JSON object");
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("posts must be an array of 1 to 4 post addresses");
}
if (new Set(posts).size !== posts.length) {
  fail("posts must not contain duplicates");
}

for (const post of posts) {
  if (typeof post !== "string") {
    fail("every entry in posts must be a string");
  }
  let url: URL;
  try {
    url = new URL(post);
  } catch {
    fail(`not a valid URL: ${post}`);
  }
  const hostOk = url.hostname === "x.com" || url.hostname === "twitter.com";
  const pathOk = /^\/[A-Za-z0-9_]+\/status\/\d+$/.test(url.pathname);
  if (url.protocol !== "https:" || !hostOk || !pathOk) {
    fail(`not an X post address: ${post}`);
  }
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), payload);
} catch {
  fail(`could not write POSTS.json to ${outputDir}`);
}

console.log(`handed in ${posts.length} post address(es) unchanged`);
