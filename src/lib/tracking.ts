/// <reference types="vite/client" />

const GA4_ID = process.env.VITE_GA4_MEASUREMENT_ID || "G-XXXXXXXXXX";

export function captureUTM() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const val = params.get(key);
    if (val) utm[key] = val;
  }
  if (Object.keys(utm).length > 0) {
    sessionStorage.setItem("medpath_utm", JSON.stringify(utm));
    sessionStorage.setItem("medpath_landing", window.location.pathname);
  }
}

export function getUTM(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(sessionStorage.getItem("medpath_utm") || "{}"); } catch { return {}; }
}

declare global { interface Window { gtag?: (...args: any[]) => void; } }

function gtag(...args: any[]) {
  if (typeof window !== "undefined" && window.gtag) { window.gtag(...args); }
}

export function trackSignup(userId?: string) {
  const utm = getUTM();
  gtag("event", "signup", { method: "email", ...utm, user_id: userId });
}

export function trackPurchaseClick(productKey: string) {
  const utm = getUTM();
  gtag("event", "purchase_click", { product: productKey, ...utm });
}

export function trackResumeComplete() {
  gtag("event", "resume_complete", { ...getUTM() });
}

export function trackPageView(path: string) {
  gtag("event", "page_view", { page_path: path, page_title: document.title });
}
