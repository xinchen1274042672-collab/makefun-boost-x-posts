// Entry for make.fun's "Boost make.fun's newest posts on X" bounty.
//
// The entry is the posts POSTS.json names: they live on X, not in this repository.
// What this program does is hand that list to the grader unchanged — it reads the
// list, refuses it when it could not be a valid entry (an address that is not a post
// on X, more than four of them, two accounts, a repeat), and writes the very bytes it
// read to the output directory. Nothing else: no network, no clock, no file outside
// the repository, so both runs of the entry write the same bytes.
//
// Run it as the grader does, from the repository root:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Reads <MAKEFUN_BOT_DIR>/POSTS.json (default /bot) and writes
// <MAKEFUN_OUTPUT_DIR>/POSTS.json (default /output).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';

const LIST_NAME = 'POSTS.json';
const MAX_POSTS = 4;
// An address may arrive with what X's Share button adds: a tracking query (?s=20,
// ?a=…&s=20) or a trailing slash. Neither is part of the post, so both are dropped
// before the address is checked, and the list written holds the clean addresses.
const ADDRESS = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{1,25})(?:[/?#].*)?$/;

const sourceDir = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function stop(reason) {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

const sourcePath = join(sourceDir, LIST_NAME);

let bytes;
try {
  bytes = readFileSync(sourcePath, 'utf8');
} catch (err) {
  stop(`cannot read ${sourcePath}: ${err.message}`);
}

let list;
try {
  list = JSON.parse(bytes);
} catch (err) {
  stop(`${LIST_NAME} is not JSON: ${err.message}`);
}

const posts = list && typeof list === 'object' ? list.posts : undefined;
if (!Array.isArray(posts)) {
  stop(`${LIST_NAME} must hold a "posts" array`);
}
if (posts.length < 1 || posts.length > MAX_POSTS) {
  stop(`"posts" must name 1 to ${MAX_POSTS} posts, not ${posts.length}`);
}

const handles = new Set();
const addresses = [];

for (const value of posts) {
  if (typeof value !== 'string') {
    stop(`every entry of "posts" must be an address, found ${typeof value}`);
  }
  const parts = ADDRESS.exec(value.trim());
  if (!parts) {
    stop(`not the address of a post on x.com or twitter.com: ${value.trim()}`);
  }
  const address = `https://x.com/${parts[1]}/status/${parts[2]}`;
  if (addresses.includes(address)) {
    stop(`the same address twice: ${address}`);
  }
  addresses.push(address);
  handles.add(parts[1].toLowerCase());
}

if (handles.size !== 1) {
  stop(`every post must be by one X account, found ${handles.size}`);
}

// Canonical, so the same list always writes the same bytes, whatever tracking
// parameters or line endings the repository's copy arrived with.
const output = `${JSON.stringify({ posts: addresses }, null, 2)}\n`;

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, basename(sourcePath)), output);
} catch (err) {
  stop(`cannot write ${LIST_NAME} to ${outputDir}: ${err.message}`);
}
