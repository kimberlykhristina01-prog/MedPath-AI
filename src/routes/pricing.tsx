/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "~/components/Navbar";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
});

const oneTimeProducts = [
  {
    product: "Resume Package",
    range: "$29 – $49",
    detail: "Role-specific, state-compliant, ATS-optimized. Includes one free revision.",
    href: "/products/resume",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
  },
  {
    product: "Interview Prep",
    range: "$19 – $39",
    detail: "Question banks + AI mock interviews. Role-specific with state regulatory questions.",
    href: "/products/interview-prep",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
      </svg>
    ),
  },
  {
    product: "Certification Study Guide",
    range: "$15 – $29",
    detail: "Per exam, state-aligned where applicable. Covers CNA, RN, phlebotomy, surgical tech, and more.",
    href: "/products/study-guides",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    product: "Career Roadmap",
    range: "$25",
    detail: "Personalized step-by-step state-specific plan. Includes free updates as regulations change.",
    href: "/products/roadmap",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
      </svg>
    ),
  },
  {
    product: "All-Access Bundle",
    range: "$79 – $99",
    detail: "Resume + Interview Prep + Study Guide + Career Roadmap. Save up to $42 vs. individual purchases.",
    href: "/products/bundle",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
    featured: true,
  },
  {
    product: "Letter of Recommendation",
    range: "$149",
    detail: "Written by accredited professionals — not AI-generated. Requires 2.5 GPA min. 5–7 day turnaround.",
    href: "/products/lor",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
];

const subscriptionTiers = [
  {
    name: "Core",
    price: "$9",
    period: "/month",
    yearly: "$79/year",
    productKey: "core_monthly",
    features: [
      "Unlimited resume regenerations",
      "Job alerts for your role & state",
      "Application tracking dashboard",
      "Monthly study material updates",
    ],
    cta: "Start Free Trial",
    href: "/auth/signup?tier=core",
    featured: false,
  },
  {
    name: "Community",
    price: "$19",
    period: "/month",
    yearly: "$149/year",
    productKey: "community_monthly",
    features: [
      "Everything in Core",
      "State-based discussion hubs",
      "Career-path-specific chat channels",
      "Peer networking & mentorship threads",
      "Professionally moderated community",
    ],
    cta: "Start Free Trial",
    href: "/auth/signup?tier=community",
    featured: true,
  },
];

function PricingPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Pay for what you need — no hidden fees, no surprises. All major payment methods accepted.
            </p>
          </div>

          {/* One-time Products Table */}
          <div className="mt-16">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">One-Time Products</h2>
            <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-4 font-semibold text-gray-900">Product</th>
                    <th className="px-6 py-4 font-semibold text-gray-900">Price</th>
                    <th className="hidden px-6 py-4 font-semibold text-gray-900 md:table-cell">Details</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {oneTimeProducts.map((p) => (
                    <tr key={p.product} className={`hover:bg-gray-50 transition-colors ${p.featured ? "bg-indigo-50/50" : ""}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                            {p.icon}
                          </span>
                          <div>
                            <span className="font-medium text-gray-900">{p.product}</span>
                            {p.featured && (
                              <span className="ml-2 inline-block rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                                BEST VALUE
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-indigo-600 whitespace-nowrap">{p.range}</td>
                      <td className="hidden px-6 py-4 text-gray-600 md:table-cell">{p.detail}</td>
                      <td className="px-6 py-4">
                        <a
                          href={p.href}
                          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm whitespace-nowrap"
                        >
                          Get Started
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Subscription Plans */}
          <div className="mt-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">Subscription Plans</h2>
            <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
              {subscriptionTiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`relative rounded-2xl border-2 p-8 ${
                    tier.featured
                      ? "border-indigo-600 bg-white shadow-xl shadow-indigo-100"
                      : "border-gray-200 bg-white shadow-sm"
                  }`}
                >
                  {tier.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white shadow-sm">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-2xl font-bold text-gray-900">{tier.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {tier.name === "Core"
                      ? "Essential career tools"
                      : "Full platform access with community"}
                  </p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-5xl font-extrabold text-gray-900">{tier.price}</span>
                    <span className="text-gray-500">{tier.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{tier.yearly} when billed annually</p>
                  <ul className="mt-8 space-y-4">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={tier.href}
                    className={`mt-8 block rounded-lg px-6 py-3.5 text-center text-sm font-semibold transition-all ${
                      tier.featured
                        ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-200"
                        : "border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                    }`}
                  >
                    {tier.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Payments footer */}
          <div className="mt-16 border-t border-gray-200 pt-8 text-center">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Accepted Payment Methods</h3>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <span className="rounded-lg bg-gray-50 px-3 py-1.5">💳 Credit/Debit Cards</span>
              <span className="rounded-lg bg-gray-50 px-3 py-1.5">🏦 ACH Bank Transfer</span>
              <span className="rounded-lg bg-gray-50 px-3 py-1.5">🅿️ PayPal</span>
              <span className="rounded-lg bg-gray-50 px-3 py-1.5">🍎 Apple Pay</span>
              <span className="rounded-lg bg-gray-50 px-3 py-1.5">🤖 Google Pay</span>
              <span className="rounded-lg bg-gray-50 px-3 py-1.5">💵 Cash App</span>
              <span className="rounded-lg bg-gray-50 px-3 py-1.5">🔄 Afterpay / Klarna</span>
              <span className="rounded-lg bg-gray-50 px-3 py-1.5">🏥 HSA / FSA</span>
            </div>
          </div>

          {/* FAQ — pricing-specific */}
          <div className="mt-16 mx-auto max-w-2xl">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                { q: "Are there any hidden fees?", a: "No. All prices listed are the final price. No setup fees, processing fees, or surprise charges." },
                { q: "Can I upgrade from Core to Community?", a: "Yes! You can upgrade, downgrade, or cancel anytime from your account dashboard. Changes take effect at the next billing cycle." },
                { q: "What's the difference between Basic and Premium products?", a: "Premium products include AI-powered features. For example, Premium Interview Prep includes AI mock interviews with real-time feedback. Premium Resume includes AI-enhanced formatting and language." },
                { q: "Do you offer refunds?", a: "One-time products come with a 30-day satisfaction guarantee. Subscriptions can be cancelled anytime — you'll retain access until the end of your billing period." },
                { q: "Can I use HSA/FSA funds?", a: "Yes! Career development services may be eligible for HSA/FSA reimbursement. Check with your plan administrator. We code transactions appropriately for healthcare career expenses." },
              ].map((faq, i) => (
                <details key={i} className="group rounded-xl border border-gray-200 bg-white">
                  <summary className="flex cursor-pointer items-center justify-between px-6 py-4 text-sm font-semibold text-gray-900 group-open:rounded-t-xl">
                    {faq.q}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-4 text-sm text-gray-600">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-20 text-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-10">
            <h2 className="text-2xl font-bold text-white">Ready to Advance Your Career?</h2>
            <p className="mt-2 text-indigo-100 max-w-md mx-auto">
              Thousands of healthcare professionals trust MedPath AI. Start with a free trial — no credit card required.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="/auth/signup"
                className="w-full sm:w-auto rounded-lg bg-white px-8 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm"
              >
                Create Free Account
              </a>
              <a
                href="/products"
                className="w-full sm:w-auto rounded-lg border border-indigo-400 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Explore Products
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
