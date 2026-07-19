import Stripe from "stripe";

// Initialize Stripe — will fail gracefully if key not set (free plan)
function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || key === "sk_test_placeholder") return null;
  return new Stripe(key, { apiVersion: "2025-06-30.acacia" as any });
}

// ── Pricing (from business plan) ─────────────────────────────
export const ONE_TIME_PRODUCTS: Record<string, { name: string; amount: number; currency: string }> = {
  resume_29: { name: "Resume Package — Basic", amount: 2900, currency: "usd" },
  resume_49: { name: "Resume Package — Premium", amount: 4900, currency: "usd" },
  interview_19: { name: "Interview Prep — Basic", amount: 1900, currency: "usd" },
  interview_39: { name: "Interview Prep — Premium", amount: 3900, currency: "usd" },
  study_guide_15: { name: "Certification Study Guide — Single", amount: 1500, currency: "usd" },
  study_guide_29: { name: "Certification Study Guide — Premium", amount: 2900, currency: "usd" },
  roadmap: { name: "Career Roadmap", amount: 2500, currency: "usd" },
  bundle_79: { name: "All-Access Bundle", amount: 7900, currency: "usd" },
  bundle_99: { name: "All-Access Bundle — Premium", amount: 9900, currency: "usd" },
  lor: { name: "Letter of Recommendation", amount: 14900, currency: "usd" },
};

export const SUBSCRIPTION_PRODUCTS: Record<string, { name: string; amount: number; currency: string; interval: "month" | "year" }> = {
  core_monthly: { name: "Core Plan — Monthly", amount: 900, currency: "usd", interval: "month" },
  core_yearly: { name: "Core Plan — Yearly", amount: 7900, currency: "usd", interval: "year" },
  community_monthly: { name: "Community Plan — Monthly", amount: 1900, currency: "usd", interval: "month" },
  community_yearly: { name: "Community Plan — Yearly", amount: 14900, currency: "usd", interval: "year" },
};

// ── Checkout Session Creator ──────────────────────────────────
export interface CheckoutParams {
  productKey: string;
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
  userId?: string;
  metadata?: Record<string, string>;
}

export async function createCheckoutSession(params: CheckoutParams) {
  const stripe = getStripe();
  if (!stripe) {
    throw new Error("Stripe is not configured. Set STRIPE_SECRET_KEY environment variable.");
  }

  // Check if it's a one-time product or subscription
  const oneTime = ONE_TIME_PRODUCTS[params.productKey];
  const subscription = SUBSCRIPTION_PRODUCTS[params.productKey];

  if (!oneTime && !subscription) {
    throw new Error(`Unknown product key: ${params.productKey}`);
  }

  const metadata = {
    product_key: params.productKey,
    user_id: params.userId || "",
    ...params.metadata,
  };

  if (oneTime) {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: params.customerEmail,
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      metadata,
      line_items: [{
        price_data: {
          currency: oneTime.currency,
          product_data: { name: oneTime.name },
          unit_amount: oneTime.amount,
        },
        quantity: 1,
      }],
    });
    return { url: session.url, sessionId: session.id };
  }

  if (subscription) {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer_email: params.customerEmail,
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      metadata,
      line_items: [{
        price_data: {
          currency: subscription.currency,
          product_data: { name: subscription.name },
          unit_amount: subscription.amount,
          recurring: { interval: subscription.interval },
        },
        quantity: 1,
      }],
    });
    return { url: session.url, sessionId: session.id };
  }

  throw new Error("Invalid product configuration");
}

// ── Customer Portal ───────────────────────────────────────────
export async function createPortalSession(customerId: string, returnUrl: string) {
  const stripe = getStripe();
  if (!stripe) throw new Error("Stripe is not configured.");

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
  return { url: session.url };
}

// ── Webhook Handler ──────────────────────────────────────────
export async function handleStripeWebhook(body: string, signature: string) {
  const stripe = getStripe();
  if (!stripe) throw new Error("Stripe is not configured.");

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) throw new Error("STRIPE_WEBHOOK_SECRET not set.");

  const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  return event;
}

// ── DB helpers for orders/subscriptions ───────────────────────
import { execSync } from "node:child_process";

function db(sql: string): void {
  try {
    execSync(`team-db ${JSON.stringify(sql)}`, {
      encoding: "utf-8",
      timeout: 10000,
      maxBuffer: 10 * 1024 * 1024,
    });
  } catch (err) {
    console.error("stripe db write failed:", err);
  }
}

export function recordOrder(params: {
  id: string;
  userId: string;
  stripeSessionId: string;
  productType: string;
  productId: string;
  amountCents: number;
  status: string;
}) {
  const now = new Date().toISOString();
  const sql = `INSERT OR REPLACE INTO orders (id, user_id, stripe_session_id, product_type, product_id, amount_cents, status, created_at, updated_at) VALUES ('${params.id}', '${params.userId}', '${params.stripeSessionId}', '${params.productType}', '${params.productId}', ${params.amountCents}, '${params.status}', '${now}', '${now}')`;
  db(sql);
}

export function recordSubscription(params: {
  id: string;
  userId: string;
  stripeSubscriptionId: string;
  stripeCustomerId: string;
  tier: string;
  status: string;
}) {
  const now = new Date().toISOString();
  const sql = `INSERT OR REPLACE INTO subscriptions (id, user_id, stripe_subscription_id, stripe_customer_id, tier, status, created_at, updated_at) VALUES ('${params.id}', '${params.userId}', '${params.stripeSubscriptionId}', '${params.stripeCustomerId}', '${params.tier}', '${params.status}', '${now}', '${now}')`;
  db(sql);
}

export function updateSubscriptionStatus(stripeSubscriptionId: string, status: string) {
  const now = new Date().toISOString();
  db(`UPDATE subscriptions SET status = '${status}', updated_at = '${now}' WHERE stripe_subscription_id = '${stripeSubscriptionId}'`);
}
