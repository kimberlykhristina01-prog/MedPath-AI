// ── Community Server Functions ────────────────────────────────
// Uses team-db CLI for all database operations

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
    console.error("community db failed:", err);
    return [];
  }
}

// ── Types ──────────────────────────────────────────────────────
export interface CommunityMessage {
  id: string;
  user_id: string;
  hub_state: string;
  channel: string;
  content: string;
  parent_id: string | null;
  is_flagged: number;
  created_at: string;
  // Joined from users
  user_name: string;
  user_role: string | null;
  user_state: string | null;
}

export interface CommunityChannel {
  slug: string;
  name: string;
  description: string;
  roles: string[];
  messageCount: number;
}

// ── Career Channels ────────────────────────────────────────────
export const CAREER_CHANNELS: { slug: string; name: string; description: string; roles: string[] }[] = [
  { slug: "nursing", name: "Nursing", description: "RN, LPN, LVN — discuss patient care, licensure, and career growth.", roles: ["registered-nurse", "licensed-practical-nurse"] },
  { slug: "cna-care", name: "CNA & Caregivers", description: "CNA certification, daily routines, and advancement paths.", roles: ["cna"] },
  { slug: "phlebotomy", name: "Phlebotomy", description: "Venipuncture techniques, certification, and lab work.", roles: ["phlebotomist"] },
  { slug: "surgical-tech", name: "Surgical Technology", description: "OR procedures, CST exam prep, and career tips.", roles: ["surgical-technologist"] },
  { slug: "rad-tech", name: "Radiologic Technology", description: "Imaging, ARRT certification, and radiation safety.", roles: ["radiologic-technologist"] },
  { slug: "respiratory", name: "Respiratory Therapy", description: "Ventilator management, NBRC exams, and clinical practice.", roles: ["respiratory-therapist"] },
  { slug: "medical-assistant", name: "Medical Assistants", description: "CMA, CCMA, CMAA — clinical and administrative roles.", roles: ["clinical-medical-assistant", "certified-clinical-medical-assistant", "medical-assistant-admin"] },
  { slug: "billing-coding", name: "Billing & Coding", description: "CPT, ICD-10, medical billing, and revenue cycle.", roles: ["medical-billing-specialist"] },
  { slug: "health-it", name: "Health IT & Informatics", description: "EHR systems, data management, and RHIT certification.", roles: ["health-information-technician"] },
  { slug: "support-services", name: "Support Services", description: "Transport, EVS, dietary, security — essential healthcare roles.", roles: ["healthcare-security", "patient-transporter", "environmental-services", "dietary-aide"] },
  { slug: "career-changers", name: "Career Changers", description: "Transitioning into healthcare from another field? Share your journey.", roles: [] },
  { slug: "students-grads", name: "Students & New Grads", description: "Studying for exams, clinical rotations, and landing that first job.", roles: [] },
];

// ── Access Control ─────────────────────────────────────────────
export async function checkCommunityAccess(userId: string): Promise<{ hasAccess: boolean; tier: string | null }> {
  if (!userId) return { hasAccess: false, tier: null };
  const rows = await db<{ tier: string; status: string }>(
    `SELECT tier, status FROM subscriptions WHERE user_id = '${escape(userId)}' AND status = 'active' LIMIT 1`
  );
  if (rows.length === 0) return { hasAccess: false, tier: null };
  const sub = rows[0];
  return { hasAccess: sub.tier === "community", tier: sub.tier };
}

// ── Server Function: Get Messages ──────────────────────────────
export const getMessages = createServerFn({ method: "GET" })
  .validator((d: unknown) => d as {
    state: string;
    channel: string;
    limit?: number;
    before?: string; // cursor for pagination (message id)
  })
  .handler(async ({ data }) => {
    const limit = data.limit ?? 50;
    const beforeClause = data.before
      ? `AND m.created_at < (SELECT created_at FROM community_messages WHERE id = '${escape(data.before)}')`
      : "";

    const sql = `
      SELECT m.id, m.user_id, m.hub_state, m.channel, m.content,
             m.parent_id, m.is_flagged, m.created_at,
             u.full_name AS user_name, u.role AS user_role, u.state AS user_state
      FROM community_messages m
      LEFT JOIN users u ON m.user_id = u.id
      WHERE m.hub_state = '${escape(data.state)}'
        AND m.channel = '${escape(data.channel)}'
        AND m.parent_id IS NULL
        ${beforeClause}
      ORDER BY m.created_at DESC
      LIMIT ${limit}
    `;

    const messages = await db<CommunityMessage>(sql);

    // For each top-level message, get replies
    const result = [];
    for (const msg of messages.reverse()) {
      const replySql = `
        SELECT m.id, m.user_id, m.hub_state, m.channel, m.content,
               m.parent_id, m.is_flagged, m.created_at,
               u.full_name AS user_name, u.role AS user_role, u.state AS user_state
        FROM community_messages m
        LEFT JOIN users u ON m.user_id = u.id
        WHERE m.parent_id = '${escape(msg.id)}'
        ORDER BY m.created_at ASC
        LIMIT 20
      `;
      const replies = await db<CommunityMessage>(replySql);
      result.push({ ...msg, replies });
    }

    return result;
  });

// ── Server Function: Post Message ──────────────────────────────
export const postMessage = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as {
    userId: string;
    state: string;
    channel: string;
    content: string;
    parentId?: string;
  })
  .handler(async ({ data }) => {
    // Verify access
    const access = await checkCommunityAccess(data.userId);
    if (!access.hasAccess) {
      throw new Error("Community access required. Upgrade to Community plan to post messages.");
    }

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const parentVal = data.parentId ? `'${escape(data.parentId)}'` : "NULL";
    const content = escape(data.content.trim());

    if (!content) throw new Error("Message cannot be empty.");
    if (content.length > 2000) throw new Error("Message too long (max 2000 characters).");

    await db(`
      INSERT INTO community_messages (id, user_id, hub_state, channel, content, parent_id, is_flagged, created_at, updated_at)
      VALUES ('${id}', '${escape(data.userId)}', '${escape(data.state)}', '${escape(data.channel)}', '${content}', ${parentVal}, 0, '${now}', '${now}')
    `);

    // Return the created message with user info
    const rows = await db<CommunityMessage>(`
      SELECT m.id, m.user_id, m.hub_state, m.channel, m.content,
             m.parent_id, m.is_flagged, m.created_at,
             u.full_name AS user_name, u.role AS user_role, u.state AS user_state
      FROM community_messages m
      LEFT JOIN users u ON m.user_id = u.id
      WHERE m.id = '${id}'
    `);
    return rows[0] ?? null;
  });

// ── Server Function: Flag Message ──────────────────────────────
export const flagMessage = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as { messageId: string })
  .handler(async ({ data }) => {
    await db(`
      UPDATE community_messages SET is_flagged = 1, updated_at = '${new Date().toISOString()}'
      WHERE id = '${escape(data.messageId)}'
    `);
    return { success: true };
  });

// ── Server Function: Get Channel Counts ────────────────────────
export const getChannelCounts = createServerFn({ method: "GET" })
  .validator((d: unknown) => d as { state: string })
  .handler(async ({ data }) => {
    const counts: Record<string, number> = {};
    for (const ch of CAREER_CHANNELS) {
      const rows = await db<{ cnt: number }>(`
        SELECT COUNT(*) as cnt FROM community_messages
        WHERE hub_state = '${escape(data.state)}' AND channel = '${escape(ch.slug)}'
      `);
      counts[ch.slug] = rows[0]?.cnt ?? 0;
    }
    return counts;
  });

// ── Server Function: Get All State Message Counts ──────────────
export const getAllStateCounts = createServerFn({ method: "GET" })
  .handler(async () => {
    const rows = await db<{ hub_state: string; cnt: number }>(`
      SELECT hub_state, COUNT(*) as cnt FROM community_messages GROUP BY hub_state
    `);
    const map: Record<string, number> = {};
    for (const r of rows) map[r.hub_state] = r.cnt;
    return map;
  });
