// Production server for the built site. The TanStack Start build emits a portable
// fetch handler (dist/server/server.js) plus static client assets (dist/client);
// this wraps them in a Bun server on port 3000 — static files first, SSR for the
// rest. Run `bun run build` before starting. Restart it with `bun run publish`.
import handler from "./dist/server/server.js";

const PORT = 3000;
const HOST = "0.0.0.0";
const CLIENT_DIR = `${import.meta.dir}/dist/client`;

// ── Stripe Webhook Handler ───────────────────────────────────
async function stripeWebhook(req: Request): Promise<Response> {
  try {
    const Stripe = (await import("stripe")).default;
    const key = process.env.STRIPE_SECRET_KEY;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!key || !webhookSecret) {
      return new Response(JSON.stringify({ error: "Stripe not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const stripe = new Stripe(key, { apiVersion: "2025-06-30.acacia" as any });
    const body = await req.text();
    const signature = req.headers.get("stripe-signature") || "";
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);

    // DB write helper
    const { execSync } = await import("node:child_process");
    const db = (sql: string) => {
      execSync(`team-db ${JSON.stringify(sql)}`, {
        encoding: "utf-8", timeout: 10000, maxBuffer: 10 * 1024 * 1024,
      });
    };

    const now = new Date().toISOString();

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as any;
        const meta = session.metadata || {};

        if (session.mode === "payment") {
          const id = crypto.randomUUID();
          const type = meta.product_key?.split("_")[0] || "unknown";
          db(`INSERT OR REPLACE INTO orders (id, user_id, stripe_session_id, product_type, product_id, amount_cents, status, created_at, updated_at) VALUES ('${id}', '${meta.user_id || ""}', '${session.id}', '${type}', '${meta.product_key || "unknown"}', ${session.amount_total || 0}, 'paid', '${now}', '${now}')`);
        }

        if (session.mode === "subscription" && meta.user_id) {
          const subId = session.subscription as string;
          const id = crypto.randomUUID();
          const tier = meta.product_key?.includes("community") ? "community" : "core";
          db(`INSERT OR REPLACE INTO subscriptions (id, user_id, stripe_subscription_id, stripe_customer_id, tier, status, created_at, updated_at) VALUES ('${id}', '${meta.user_id}', '${subId}', '${session.customer}', '${tier}', 'active', '${now}', '${now}')`);
        }
        break;
      }

      case "customer.subscription.updated": {
        const sub = event.data.object as any;
        db(`UPDATE subscriptions SET status = '${sub.status}', updated_at = '${now}' WHERE stripe_subscription_id = '${sub.id}'`);
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as any;
        db(`UPDATE subscriptions SET status = 'cancelled', updated_at = '${now}' WHERE stripe_subscription_id = '${sub.id}'`);
        break;
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    console.error("Webhook error:", err.message);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// ── Port management ──────────────────────────────────────────
const freePort =
  `for _ in $(seq 1 25); do ` +
  `pids=$(lsof -t -iTCP:${String(PORT)} -sTCP:LISTEN 2>/dev/null || true); ` +
  `if [ -z "$pids" ]; then exit 0; fi; ` +
  `kill $pids 2>/dev/null || true; sleep 0.2; ` +
  `done`;

for (let attempt = 1; ; attempt++) {
  await Bun.$`sudo sh -c ${freePort}`.quiet().nothrow();
  try {
    Bun.serve({
      port: PORT,
      hostname: HOST,
      async fetch(req) {
        const { pathname } = new URL(req.url);

        // Stripe webhook endpoint
        if (pathname === "/api/webhooks/stripe" && req.method === "POST") {
          return stripeWebhook(req);
        }

        if (pathname !== "/") {
          const file = Bun.file(CLIENT_DIR + pathname);
          if (await file.exists()) return new Response(file);
        }
        return (
          handler as { fetch: (r: Request) => Response | Promise<Response> }
        ).fetch(req);
      },
    });
    break;
  } catch (err) {
    if (attempt >= 10) throw err;
    await Bun.sleep(200);
  }
}

console.log(`team-site serving on http://${HOST}:${String(PORT)}`);
