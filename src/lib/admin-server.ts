/// <reference types="vite/client" />

import { createServerFn } from "@tanstack/react-start";

const db = (sql: string) => {
  const { execSync } = require("node:child_process");
  try {
    return JSON.parse(execSync(`team-db ${JSON.stringify(sql)}`, {
      encoding: "utf-8", timeout: 10000, maxBuffer: 10 * 1024 * 1024,
    }));
  } catch { return []; }
};

// ── Auth ────────────────────────────────────────────
export const checkAdmin = createServerFn({ method: "POST" })
  .validator((data: { userId: string }) => data)
  .handler(async ({ data }) => {
    const rows = db(`SELECT is_admin FROM users WHERE id = '${data.userId}'`);
    return { isAdmin: rows.length > 0 && !!rows[0].is_admin };
  });

// ── KPI Overview ────────────────────────────────────
export const getAdminKPIs = createServerFn({ method: "POST" })
  .validator((data: {}) => data)
  .handler(async () => {
    const totalUsers = db("SELECT COUNT(*) as c FROM users");
    const totalOrders = db("SELECT COUNT(*) as c FROM orders WHERE status = 'paid'");
    const activeSubs = db("SELECT COUNT(*) as c FROM subscriptions WHERE status = 'active'");
    const flaggedMsgs = db("SELECT COUNT(*) as c FROM community_messages WHERE is_flagged = 1");
    const lorQueue = db("SELECT COUNT(*) as c FROM lor_requests WHERE status IN ('submitted','under_review')");
    const lorTotal = db("SELECT COUNT(*) as c FROM lor_requests");
    const lorApproved = db("SELECT COUNT(*) as c FROM lor_requests WHERE status = 'completed'");

    const c = (r: any[]) => (r && r[0] ? Number(r[0].c) : 0);
    
    return {
      totalUsers: c(totalUsers),
      totalOrders: c(totalOrders),
      activeSubscriptions: c(activeSubs),
      flaggedMessages: c(flaggedMsgs),
      lorQueueCount: c(lorQueue),
      lorTotal: c(lorTotal),
      lorCompleted: c(lorApproved),
    };
  });

// ── LOR Queue ───────────────────────────────────────
export const getLORRequests = createServerFn({ method: "POST" })
  .validator((data: {}) => data)
  .handler(async () => {
    const rows = db(`SELECT lr.*, u.email as user_email FROM lor_requests lr LEFT JOIN users u ON lr.user_id = u.id ORDER BY lr.created_at DESC`);
    return { requests: rows || [] };
  });

export const updateLORStatus = createServerFn({ method: "POST" })
  .validator((data: { requestId: string; status: string; reviewerId?: string; notes?: string }) => data)
  .handler(async ({ data }) => {
    const set: string[] = [`status = '${data.status}'`, `updated_at = datetime('now')`];
    if (data.reviewerId) set.push(`reviewer_id = '${data.reviewerId}'`);
    if (data.notes) set.push(`admin_notes = COALESCE(admin_notes,'') || '\n' || '${data.notes.replace(/'/g,"''")}'`);
    db(`UPDATE lor_requests SET ${set.join(", ")} WHERE id = '${data.requestId}'`);
    return { success: true };
  });

// ── Moderation ──────────────────────────────────────
export const getFlaggedMessages = createServerFn({ method: "POST" })
  .validator((data: {}) => data)
  .handler(async () => {
    const rows = db(`SELECT cm.*, u.email as author_email FROM community_messages cm LEFT JOIN users u ON cm.user_id = u.id WHERE cm.is_flagged = 1 ORDER BY cm.created_at DESC`);
    return { messages: rows || [] };
  });

export const moderateMessage = createServerFn({ method: "POST" })
  .validator((data: { messageId: string; action: "dismiss" | "delete" }) => data)
  .handler(async ({ data }) => {
    if (data.action === "dismiss") {
      db(`UPDATE community_messages SET is_flagged = 0 WHERE id = '${data.messageId}'`);
    } else {
      db(`DELETE FROM community_messages WHERE id = '${data.messageId}'`);
    }
    return { success: true };
  });

// ── Users ───────────────────────────────────────────
export const getUsersForAdmin = createServerFn({ method: "POST" })
  .validator((data: { search?: string }) => data)
  .handler(async ({ data }) => {
    let where = "1=1";
    if (data.search) {
      const s = data.search.replace(/'/g, "''");
      where = `(email LIKE '%${s}%' OR COALESCE(full_name,'') LIKE '%${s}%')`;
    }
    const rows = db(`SELECT u.*, s.tier as sub_tier FROM users u LEFT JOIN subscriptions s ON u.id = s.user_id AND s.status = 'active' WHERE ${where} ORDER BY u.created_at DESC LIMIT 200`);
    return { users: rows || [] };
  });
