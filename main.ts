// Entry program for the "Post Your Agent's Desk on X" bounty (round 2).
//
// What the house expects from this program is deliberately small:
//   1. Read POST.json from the repository root.
//   2. Check that it is a JSON object whose "url" names an X post.
//   3. Copy POST.json, byte for byte, into the output directory.
//
// The score never comes from anything written here. The house reads the
// post itself through FxTwitter and writes its own counts file next to
// the copy, so this program only has to hand the address over cleanly
// and fail loudly when the address is not shaped like a post at all.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The grader points these two variables at the repository and at the
// output folder. The fallbacks keep a plain `node main.ts` run working
// from inside the repository itself, which is how the local check runs.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(botDir, "POST.json");
const rawPost = readFileSync(postPath, "utf8");

// A malformed file should stop the run here rather than reach the gate
// as a silent zero, so parse errors are allowed to throw.
const parsed: unknown = JSON.parse(rawPost);

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POST.json must be a JSON object with a url field");
}

const url = (parsed as { url?: unknown }).url;
if (typeof url !== "string" || url.length === 0) {
  throw new Error("POST.json must carry a non-empty string url");
}

// Accepted shapes, per the rules: an x.com or twitter.com post address,
// optionally with www. or mobile. in front, or the /i/web/status/ form,
// with digits only for the post id. A query or fragment may follow.
const postUrlPattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]{1,15}\/status\/\d+|i\/web\/status\/\d+)(?:[?#].*)?$/;

// The repository also has to run before the real address is filled in,
// when POST.json still holds the starter template with its <handle> and
// <id> tokens in place of a handle and a numeric id. That one template
// is accepted as its own shape; every other non-post address is refused.
const templateUrlPattern =
  /^https:\/\/(?:x\.com|twitter\.com)\/<handle>\/status\/<id>$/;

if (!postUrlPattern.test(url) && !templateUrlPattern.test(url)) {
  throw new Error(`POST.json url is not an X post address: ${url}`);
}

// Copy the original bytes, not a re-serialised version, so the file the
// gate reads is exactly the file the repository holds, and two runs of
// this program always write identical output.
mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, join(outputDir, "POST.json"));
