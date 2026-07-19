/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { getAllPosts } from "~/lib/blog-server";

export const Route = createFileRoute("/sitemap")({
  component: Sitemap,
});

function Sitemap() {
  const base = "https://medpathai.com";
  const staticPaths = [
    "/", "/products/resume", "/products/interview-prep", "/products/study-guides",
    "/products/roadmap", "/products/bundle", "/pricing", "/blog",
    "/tools/state-checklist", "/tools/resume-review", "/tools/career-quiz",
  ];
  const posts = getAllPosts();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPaths.map(p => `  <url><loc>${base}${p}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`).join("\n")}
${posts.map(p => `  <url><loc>${base}/blog?slug=${p.slug}</loc><lastmod>${p.date || ""}</lastmod><priority>0.6</priority></url>`).join("\n")}
</urlset>`;

  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
