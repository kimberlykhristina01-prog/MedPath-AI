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

export const getMarketingStats = createServerFn({ method: "POST" })
  .validator((data: {}) => data)
  .handler(async () => {
    // Signups by day (last 30 days)
    const signups = db(`SELECT date(created_at) as day, COUNT(*) as count FROM users GROUP BY day ORDER BY day DESC LIMIT 30`);

    // Orders by product
    const orders = db(`SELECT product_id, COUNT(*) as count, SUM(amount_cents) as revenue FROM orders WHERE status = 'paid' GROUP BY product_id ORDER BY count DESC`);

    // Total signups
    const totalUsers = db("SELECT COUNT(*) as c FROM users");
    const totalOrders = db("SELECT COUNT(*) as c FROM orders WHERE status = 'paid'");
    const totalRevenue = db("SELECT SUM(amount_cents) as c FROM orders WHERE status = 'paid'");

    const c = (r: any[]) => (r && r[0] ? Number(r[0].c) : 0);

    return {
      signupsByDay: signups || [],
      ordersByProduct: orders || [],
      totalUsers: c(totalUsers),
      totalOrders: c(totalOrders),
      totalRevenue: c(totalRevenue),
    };
  });
