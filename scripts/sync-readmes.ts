import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { ALL_PROJECTS } from "../src/data/projects";

const MAX_README_CHARS = 15_000;
const OUTPUT_PATH = resolve(process.cwd(), "src/data/github-readmes.json");

/**
 * Strip shields.io badges, HTML comments/tags, and Mermaid styling directives
 * while preserving clean, readable Markdown up to MAX_README_CHARS.
 */
function cleanReadmeMarkdown(raw: string): string {
  return raw
    // Linked shields.io badges: [![alt](https://img.shields.io/...)](url)
    .replace(/\[!\[[^\]]*\]\(https?:\/\/img\.shields\.io\/[^)]*\)\]\([^)]*\)/gi, "")
    // Unlinked shields.io badges: ![alt](https://img.shields.io/...)
    .replace(/!\[[^\]]*\]\(https?:\/\/img\.shields\.io\/[^)]*\)/gi, "")
    // HTML comments and <style> blocks
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    // Raw HTML tags
    .replace(/<\/?[a-zA-Z][^>]*>/g, "")
    // Mermaid init directives and styling lines
    .replace(/%%\{[\s\S]*?\}%%/g, "")
    .replace(/^\s*(?:classDef|style|linkStyle)\s+.*$/gm, "")
    // Collapse excess blank lines
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_README_CHARS);
}

function parseGitHubRepo(repoUrl: string): { owner: string; repo: string } | null {
  try {
    const parsed = new URL(repoUrl);
    if (!parsed.hostname.includes("github.com")) return null;
    const parts = parsed.pathname.replace(/^\/+|\/+$/g, "").split("/");
    if (parts.length < 2 || !parts[0] || !parts[1]) return null;
    return { owner: parts[0], repo: parts[1].replace(/\.git$/i, "") };
  } catch {
    return null;
  }
}

async function fetchRepoReadme(owner: string, repoName: string, token?: string): Promise<string | null> {
  const url = `https://api.github.com/repos/${owner}/${repoName}/readme`;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.raw+json",
    "User-Agent": "portfolio-kb-sync",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, { headers });
  if (!response.ok) {
    console.warn(`[kb:sync] Failed to fetch ${repoName}: HTTP ${response.status} ${response.statusText}`);
    return null;
  }

  return response.text();
}

async function main(): Promise<void> {
  const token = process.env.GITHUB_TOKEN?.trim() || undefined;
  let existing: Record<string, string> = {};
  if (existsSync(OUTPUT_PATH)) {
    try {
      const raw = readFileSync(OUTPUT_PATH, "utf8").replace(/^\uFEFF/, "");
      existing = JSON.parse(raw) as Record<string, string>;
    } catch {
      console.warn("Could not parse existing readmes, creating new cache.");
    }
  }

  const result: Record<string, string> = { ...existing };
  const seenRepos = new Set<string>();
  let updatedCount = 0;

  for (const project of ALL_PROJECTS) {
    if (!project.repoUrl) continue;
    const repoInfo = parseGitHubRepo(project.repoUrl);
    if (!repoInfo || seenRepos.has(repoInfo.repo)) {
      continue;
    }
    seenRepos.add(repoInfo.repo);

    try {
      const raw = await fetchRepoReadme(repoInfo.owner, repoInfo.repo, token);
      if (raw !== null) {
        result[repoInfo.repo] = cleanReadmeMarkdown(raw);
        updatedCount += 1;
        console.log(`[kb:sync] Synced ${repoInfo.owner}/${repoInfo.repo} (${result[repoInfo.repo].length} chars)`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[kb:sync] Error fetching ${repoInfo.repo}: ${message}`);
    }
  }

  // Write clean UTF-8 JSON without BOM
  writeFileSync(OUTPUT_PATH, `${JSON.stringify(result, null, 2)}\n`, { encoding: "utf8" });
  console.log(`[kb:sync] Wrote ${Object.keys(result).length} READMEs (${updatedCount} updated) to ${OUTPUT_PATH}`);
}

main().catch((error) => {
  console.error("[kb:sync] Fatal error:", error);
  process.exitCode = 1;
});
