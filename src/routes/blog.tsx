/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { Navbar } from "~/components/Navbar";
import { getAllPosts, getPostBySlug, type BlogPost } from "~/lib/blog-server";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
});

function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const slug = useMemo(() => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("slug") || "";
  }, []);

  useEffect(() => {
    const all = getAllPosts();
    setPosts(all);
    if (slug) setSelected(getPostBySlug(slug));
  }, [slug]);

  // Single post view
  if (selected) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 pt-24 pb-20">
          <article className="mx-auto max-w-3xl px-4">
            <a href="/blog" className="text-sm text-indigo-600 hover:underline mb-4 inline-block">← All Posts</a>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{selected.title}</h1>
            {selected.date && <p className="text-sm text-gray-500 mb-6">{selected.date}</p>}
            <div className="prose prose-indigo max-w-none" dangerouslySetInnerHTML={{ __html: formatMD(selected.content) }} />
          </article>
        </div>
      </>
    );
  }

  // Blog index
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">MedPath AI Blog</h1>
          {posts.length === 0 ? (
            <p className="text-gray-500">Coming soon! We're working on great content for healthcare professionals.</p>
          ) : (
            <div className="grid gap-6">
              {posts.map(post => (
                <a key={post.slug} href={`/blog?slug=${post.slug}`} className="block rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all">
                  <h2 className="text-xl font-semibold text-gray-900 hover:text-indigo-600">{post.title}</h2>
                  {post.date && <p className="text-sm text-gray-500 mt-1">{post.date}</p>}
                  <p className="text-gray-600 mt-2">{post.excerpt}</p>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function formatMD(md: string): string {
  return md
    .replace(/^### (.+)$/gm, "<h3 class='text-lg font-semibold mt-6 mb-2'>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2 class='text-xl font-bold mt-8 mb-3'>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1 class='text-2xl font-bold mt-8 mb-4'>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "<a href='$2' class='text-indigo-600 hover:underline'>$1</a>")
    .replace(/^- (.+)$/gm, "<li class='ml-4 list-disc text-gray-700'>$1</li>")
    .replace(/\n\n/g, "</p><p class='text-gray-700 leading-relaxed mb-4'>")
    .replace(/^(.+)$/gm, (m, p1) => p1.startsWith("<") ? m : `<p class='text-gray-700 leading-relaxed mb-4'>${p1}</p>`);
}
