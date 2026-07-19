/// <reference types="vite/client" />

import { createServerFn } from "@tanstack/react-start";

export const saveResumePDF = createServerFn({ method: "POST" })
  .validator((data: { pdfBase64: string; userId: string; resumeId: string }) => data)
  .handler(async ({ data }) => {
    const { mkdirSync, writeFileSync } = await import("node:fs");
    const { join } = await import("node:path");
    const { execSync } = await import("node:child_process");
    const { pdfBase64, resumeId } = data;

    const PDF_DIR = "/home/team/shared/site/public/resumes";
    try { mkdirSync(PDF_DIR, { recursive: true }); } catch {}

    const filename = `resume-${resumeId}.pdf`;
    const filepath = join(PDF_DIR, filename);
    const buffer = Buffer.from(pdfBase64, "base64");
    writeFileSync(filepath, buffer);

    const pdfUrl = `/resumes/${filename}`;
    execSync(`team-db "INSERT OR REPLACE INTO resumes (id, user_id, form_data, generated_html, generated_pdf_url, created_at) SELECT id, user_id, form_data, COALESCE(generated_html,''), '${pdfUrl}', COALESCE(created_at,datetime('now')) FROM resumes WHERE id = '${resumeId}'"`, {
      encoding: "utf-8", timeout: 10000, maxBuffer: 10 * 1024 * 1024,
    });

    return { pdfUrl };
  });

export const getUserResumes = createServerFn({ method: "POST" })
  .validator((data: { userId: string }) => data)
  .handler(async ({ data }) => {
    const { execSync } = await import("node:child_process");
    try {
      const raw = execSync(`team-db "SELECT id, form_data, generated_html, generated_pdf_url, created_at FROM resumes WHERE user_id = '${data.userId}' AND generated_pdf_url IS NOT NULL ORDER BY created_at DESC"`, {
        encoding: "utf-8", timeout: 10000, maxBuffer: 10 * 1024 * 1024,
      });
      const rows = JSON.parse(raw);
      return { resumes: rows || [] };
    } catch {
      return { resumes: [] };
    }
  });
