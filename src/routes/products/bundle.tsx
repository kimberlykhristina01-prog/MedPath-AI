/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { Navbar } from "~/components/Navbar";
import { PAYMENT_LINKS } from "~/lib/payment-links";

export const Route = createFileRoute("/products/bundle")({
  component: BundlePage,
});

const included = [
  {
    title: "Resume Package",
    value: "$29–$49",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
    description: "State-compliant, ATS-optimized resume tailored to your role and state's licensing requirements.",
  },
  {
    title: "Interview Prep",
    value: "$19–$39",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
      </svg>
    ),
    description: "Role-specific question banks with AI-powered mock interviews and instant feedback.",
  },
  {
    title: "Certification Study Guide",
    value: "$15–$29",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    description: "State-aligned study guide for your certification exam — mapped to your state's regulatory body standards.",
  },
  {
    title: "Career Roadmap",
    value: "$25",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
      </svg>
    ),
    description: "Personalized step-by-step plan from where you are to where you want to be.",
  },
];

function BundlePage() {
  const [tier, setTier] = useState<"standard" | "premium">("standard");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const productKey = tier === "standard" ? "bundle_79" : "bundle_99";
  const price = tier === "standard" ? 79 : 99;
  const savings = tier === "standard" ? "up to $42" : "up to $42";

  const handlePurchase = useCallback(() => {
    window.location.href = PAYMENT_LINKS[selectedTier === "premium" ? "bundle_99" : "bundle_79"];
  }, [selectedTier]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10 mb-4">
              BEST VALUE
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              All-Access Bundle
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Get all four career tools at one discounted price. Everything you need to advance
              your healthcare career — state-compliant and role-specific.
            </p>
          </div>

          {/* What's Included */}
          <div className="rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden mb-10">
            <div className="bg-indigo-600 px-6 py-4">
              <h2 className="text-lg font-semibold text-white">Everything Included</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {included.map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <span className="text-sm text-indigo-600">{item.value} value</span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tier selector */}
          <div className="mb-8 text-center">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Choose Your Tier</h3>
            <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
              <button
                onClick={() => setTier("standard")}
                className={`rounded-md px-5 py-2 text-sm font-semibold transition-colors ${
                  tier === "standard"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                Standard
              </button>
              <button
                onClick={() => setTier("premium")}
                className={`rounded-md px-5 py-2 text-sm font-semibold transition-colors ${
                  tier === "premium"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                Premium
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              {tier === "standard"
                ? "Standard templates and study materials."
                : "Premium includes AI-powered enhancements on all products."}
            </p>
          </div>

          {/* Purchase CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-center text-white shadow-xl">
            <div className="text-sm text-indigo-200 line-through">${79 + 42} if purchased separately</div>
            <div className="mt-1 flex items-baseline justify-center gap-2">
              <span className="text-5xl font-extrabold">${price}</span>
              <span className="text-indigo-200">one-time</span>
            </div>
            <p className="mt-2 text-indigo-200">Save {savings} compared to individual purchases.</p>
            <button
              onClick={handlePurchase}
              disabled={loading}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-10 py-3.5 text-base font-semibold text-indigo-600 hover:bg-indigo-50 disabled:opacity-50 transition-colors shadow-sm"
            >
              {loading ? (
                <>
                  <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Starting Checkout...
                </>
              ) : (
                <>Get the Bundle — ${price}</>
              )}
            </button>
            {error && <p className="mt-3 text-sm text-red-200">{error}</p>}
            <p className="mt-4 text-xs text-indigo-200">
              All major payment methods accepted. One-time purchase — no subscription.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
