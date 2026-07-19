// ── LOR Server Functions ──────────────────────────────────────

import { createServerFn } from "@tanstack/react-start";

function escape(s: string): string {
  return s.replace(/'/g, "''");
}

async function db<T = unknown>(sql: string): Promise<T[]> {
  try {
    const { execSync } = await import("node:child_process");
    const stdout = execSync(`team-db ${JSON.stringify(sql)}`, {
      encoding: "utf-8",
      timeout: 10000,
      maxBuffer: 10 * 1024 * 1024,
    }).trim();
    if (!stdout || stdout === "[]") return [];
    return JSON.parse(stdout) as T[];
  } catch (err) {
    console.error("lor db failed:", err);
    return [];
  }
}

// ── Types ──────────────────────────────────────────────────────
export interface LORRequest {
  id: string;
  user_id: string;
  order_id: string | null;
  status: string;
  role: string;
  certification: string | null;
  transcript_url: string;
  gpa: number | null;
  gpa_qualifies: number | null;
  reviewer_notes: string | null;
  lor_pdf_url: string | null;
  assigned_to: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export const LOR_STATUS_LABELS: Record<string, { label: string; color: string }> = {
  submitted: { label: "Submitted", color: "bg-blue-100 text-blue-700" },
  under_review: { label: "Under Review", color: "bg-amber-100 text-amber-700" },
  transcript_rejected: { label: "Transcript Rejected", color: "bg-red-100 text-red-700" },
  approved: { label: "Approved", color: "bg-emerald-100 text-emerald-700" },
  completed: { label: "Completed", color: "bg-green-100 text-green-700" },
  declined: { label: "Declined", color: "bg-gray-100 text-gray-600" },
};

// ── GPA Threshold ──────────────────────────────────────────────
const MIN_GPA = 2.5;

// ── Submit LOR Request ─────────────────────────────────────────
export const submitLORRequest = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as {
    userId: string;
    orderId: string;
    role: string;
    certification: string;
    transcriptData: string; // base64
    transcriptName: string;
    gpa: number;
  })
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const gpaQualifies = data.gpa >= MIN_GPA ? 1 : 0;

    // Save transcript to a temp file
    const uploadDir = "/home/team/shared/uploads";
    try {
      const { mkdirSync, writeFileSync } = await import("node:fs");
      mkdirSync(uploadDir, { recursive: true });
      const ext = data.transcriptName.split(".").pop() || "pdf";
      const fileName = `${id}.${ext}`;
      const filePath = `${uploadDir}/${fileName}`;
      const buffer = Buffer.from(data.transcriptData, "base64");
      writeFileSync(filePath, buffer);
    } catch (err) {
      console.error("Failed to save transcript:", err);
    }

    const transcriptUrl = `/uploads/${id}.${data.transcriptName.split(".").pop() || "pdf"}`;

    const sql = `
      INSERT INTO lor_requests (id, user_id, order_id, status, role, certification, transcript_url, gpa, gpa_qualifies, created_at, updated_at)
      VALUES ('${id}', '${escape(data.userId)}', '${escape(data.orderId)}', 'submitted', '${escape(data.role)}', '${escape(data.certification)}', '${escape(transcriptUrl)}', ${data.gpa}, ${gpaQualifies}, '${now}', '${now}')
    `;
    await db(sql);

    return { id, gpaQualifies: gpaQualifies === 1 };
  });

// ── Get User's LOR Requests ────────────────────────────────────
export const getLORRequests = createServerFn({ method: "GET" })
  .validator((d: unknown) => d as { userId: string })
  .handler(async ({ data }) => {
    const rows = await db<LORRequest>(`
      SELECT * FROM lor_requests
      WHERE user_id = '${escape(data.userId)}'
      ORDER BY created_at DESC
      LIMIT 50
    `);
    return rows;
  });

// ── Get Single LOR Request ─────────────────────────────────────
export const getLORRequest = createServerFn({ method: "GET" })
  .validator((d: unknown) => d as { requestId: string })
  .handler(async ({ data }) => {
    const rows = await db<LORRequest>(`
      SELECT * FROM lor_requests WHERE id = '${escape(data.requestId)}'
    `);
    return rows[0] ?? null;
  });
