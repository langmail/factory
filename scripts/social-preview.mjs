#!/usr/bin/env node
// Renders the GitHub social preview card of each public Langmail repository:
// the wordmark, the repository name and the one-liner its README leads with.
//
//   npm install --no-save playwright
//   npx playwright install chromium
//   node scripts/social-preview.mjs [repository...]
//
// With no arguments it renders every repository in `repositories`. The
// one-liner is read from the bold line of the README header on `main`, so the
// README stays the one place it is written. The cards land in
// docs/social-preview/<repository>.png; GitHub takes them only in each
// repository's Settings → General → Social preview.
// SCREENSHOT_CHROMIUM points at a browser when Playwright's own download is
// missing, as in cloud sessions (/opt/pw-browsers/chromium).
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";

const repositories = ["caldav-mcp", "carddav-mcp", "imap-mcp", "langmail-mcp", "webdav-mcp", "langmail", "skills"];

const outDir = join(import.meta.dirname, "../docs/social-preview");

// GitHub recommends 1280×640; some sites crop to the central 1200×600, so the
// padding keeps everything well inside it.
const width = 1280;
const height = 640;

const entities = {
  "&amp;": "&",
  "&gt;": ">",
  "&lt;": "<",
  "&quot;": '"',
  "&#39;": "'",
};

const sectionHeading = /^## /m;
const boldLine = /<b\s*>([\s\S]*?)<\/b\s*>/;
const tag = /<[^>]+>/g;
const entity = /&(amp|gt|lt|quot|#39);/g;
const whitespace = /\s+/g;

const escapeHtml = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const oneLiner = async (repository) => {
  const url = `https://raw.githubusercontent.com/langmail/${repository}/main/README.md`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url} answered ${response.status}`);
  }
  const header = (await response.text()).split(sectionHeading)[0] ?? "";
  const bold = header.match(boldLine)?.[1];
  if (!bold) {
    throw new Error(`${url} has no bold one-liner in its header`);
  }
  return bold
    .replace(tag, "")
    .replace(entity, (match) => entities[match] ?? match)
    .replace(whitespace, " ")
    .trim();
};

const card = (wordmarkSvg, repository, line) => `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400&display=block" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body {
    width: ${width}px;
    height: ${height}px;
    padding: 96px 112px 88px;
    background: #F1F4F7;
    display: flex;
    flex-direction: column;
  }
  .wordmark svg { display: block; height: 44px; width: auto; }
  .name {
    margin-top: auto;
    font: 600 76px/1.1 'IBM Plex Mono', monospace;
    letter-spacing: -1.5px;
    color: #232830;
  }
  .line {
    margin-top: 24px;
    max-width: 1000px;
    font: 400 38px/1.35 'IBM Plex Sans', sans-serif;
    color: #5B636E;
  }
  .url {
    margin-top: auto;
    font: 400 24px/1 'IBM Plex Mono', monospace;
    color: #3E6E96;
  }
</style>
</head>
<body>
  <div class="wordmark">${wordmarkSvg}</div>
  <div class="name">${escapeHtml(repository)}</div>
  <p class="line">${escapeHtml(line)}</p>
  <div class="url">github.com/langmail/${escapeHtml(repository)}</div>
</body>
</html>`;

const wordmark = await readFile(join(outDir, "wordmark.svg"), "utf8");
const selected = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.SCREENSHOT_CHROMIUM });
try {
  const page = await browser.newPage({ viewport: { width, height } });
  for (const repository of selected.length > 0 ? selected : repositories) {
    const line = await oneLiner(repository);
    await page.setContent(card(wordmark, repository, line), { waitUntil: "networkidle" });
    const problem = await page.evaluate(async (cardHeight) => {
      await document.fonts.ready;
      if (!(document.fonts.check('600 76px "IBM Plex Mono"') && document.fonts.check('38px "IBM Plex Sans"'))) {
        return "IBM Plex did not load";
      }
      return document.body.scrollHeight > cardHeight ? "the one-liner is too long for the card" : null;
    }, height);
    if (problem) {
      throw new Error(`${repository}: ${problem}`);
    }
    const path = join(outDir, `${repository}.png`);
    await page.screenshot({ path });
    console.log(`${path}: ${line}`);
  }
} finally {
  await browser.close();
}
