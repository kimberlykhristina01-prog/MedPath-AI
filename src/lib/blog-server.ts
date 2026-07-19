/// <reference types="vite/client" />

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
}

function parseFrontmatter(md: string): { meta: Record<string, string>; content: string } {
  const match = md.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {}, content: md };
  const meta: Record<string, string> = {};
  match[1].split("\n").forEach(line => {
    const [k, ...v] = line.split(":");
    if (k && v.length) meta[k.trim()] = v.join(":").trim().replace(/^["']|["']$/g, "");
  });
  return { meta, content: match[2].trim() };
}

function getExcerpt(content: string): string {
  return content.replace(/[#*`\n]/g, " ").replace(/\s+/g, " ").trim().slice(0, 200) + "...";
}

export function getAllPosts(): BlogPost[] {
  try {
    const { readdirSync, readFileSync } = require("node:fs");
    const { join } = require("node:path");
    const BLOG_DIR = "/home/team/shared/marketing/blog";
    const files = readdirSync(BLOG_DIR).filter(f => f.endsWith(".md"));
    return files.map(file => {
      const md = readFileSync(join(BLOG_DIR, file), "utf-8");
      const { meta, content } = parseFrontmatter(md);
      return {
        slug: file.replace(/^\d+-/, "").replace(".md", ""),
        title: meta.title || file.replace(/^\d+-/, "").replace(".md", "").replace(/-/g, " "),
        date: meta.date || "",
        excerpt: meta.excerpt || getExcerpt(content),
        content,
      };
    }).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  } catch {
    return [];
  }
}

export function getPostBySlug(slug: string): BlogPost | null {
  return getAllPosts().find(p => p.slug === slug) || null;
}
