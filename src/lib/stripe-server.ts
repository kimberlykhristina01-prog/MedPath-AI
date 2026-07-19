import { createServerFn } from "@tanstack/react-start";
import { createCheckoutSession } from "~/lib/stripe";

export const stripeCheckout = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as {
    productKey: string;
    customerEmail?: string;
    userId?: string;
  })
  .handler(async ({ data }) => {
    const origin = process.env.PUBLIC_SITE_URL || "http://localhost:3000";
    const session = await createCheckoutSession({
      productKey: data.productKey,
      successUrl: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${origin}/checkout/cancel`,
      customerEmail: data.customerEmail,
      userId: data.userId,
    });
    return session;
  });
