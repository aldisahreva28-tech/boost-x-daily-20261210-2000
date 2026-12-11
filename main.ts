import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function postIdOf(url: string): string | null {
  const m = url.match(
    /^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status|[^/]+\/status)\/(\d+)(?:[/?#].*)?$/,
  );
  return m ? m[1] : null;
}

function authorOf(url: string): string | null {
  const m = url.match(
    /^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([^/]+)\/status\/\d+/,
  );
  return m ? m[1].toLowerCase() : null;
}

const postsPath = join(botDir, "POSTS.json");
if (!existsSync(postsPath)) {
  fail(`POSTS.json not found in ${botDir}`);
}

let data: unknown;
try {
  data = JSON.parse(readFileSync(postsPath, "utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must be an object with a posts array");
}
if (posts.length > 4) {
  fail(`at most 4 posts allowed, got ${posts.length}`);
}

const seen = new Set<string>();
const cleaned: string[] = [];
for (const p of posts) {
  if (typeof p !== "string") {
    fail("each post must be a URL string");
  }
  const url = p.trim();
  if (url.length === 0) {
    fail("post URL must not be empty");
  }
  const id = postIdOf(url);
  if (id === null) {
    fail(`not a valid X post URL: ${url}`);
  }
  const author = authorOf(url);
  if (author === "makefunai") {
    fail(`post must not be by @makefunai: ${url}`);
  }
  if (seen.has(id)) {
    fail(`duplicate post id: ${id}`);
  }
  seen.add(id);
  cleaned.push(url);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "POSTS.json"),
  JSON.stringify({ posts: cleaned }, null, 2) + "\n",
);

console.log(`Boost X 10 Des: ${cleaned.length} post(s) validated`);
for (const p of cleaned) {
  console.log(`- ${p}`);
}
console.log("POSTS.json copied to output");
