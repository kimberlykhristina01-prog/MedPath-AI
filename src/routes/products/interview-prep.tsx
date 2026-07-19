/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { Navbar } from "~/components/Navbar";
import { PAYMENT_LINKS } from "~/lib/payment-links";
import {
  HEALTHCARE_ROLES, US_STATES, getStateComplianceNote,
} from "~/types/resume";

export const Route = createFileRoute("/products/interview-prep")({
  component: InterviewPrep,
});

type InterviewTier = "basic" | "premium";

const TIER_CONFIG: Record<InterviewTier, {
  label: string;
  price: number;
  productKey: string;
  features: string[];
}> = {
  basic: {
    label: "Basic",
    price: 19,
    productKey: "interview_19",
    features: [
      "30 role-specific questions",
      "Behavioral & clinical scenarios",
      "Printable question bank",
      "Answer guidelines included",
    ],
  },
  premium: {
    label: "Premium",
    price: 39,
    productKey: "interview_39",
    features: [
      "Everything in Basic",
      "AI-powered mock interview",
      "Real-time feedback on answers",
      "State-specific regulatory questions",
      "Unlimited practice sessions",
    ],
  },
};

function InterviewPrep() {
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedTier, setSelectedTier] = useState<InterviewTier>("premium");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const role = HEALTHCARE_ROLES.find((r) => r.slug === selectedRole);
  const complianceNote = selectedRole && selectedState
    ? getStateComplianceNote(selectedState, selectedRole)
    : "";

  const handlePurchase = useCallback(() => {
    window.location.href = PAYMENT_LINKS[TIER_CONFIG[selectedTier].productKey];
  }, [selectedTier]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10 text-center">
            <span className="inline-flex items-center rounded-full bg-violet-100 px-4 py-1.5 text-sm font-medium text-violet-700 ring-1 ring-inset ring-violet-700/10 mb-4">
              Interview Preparation
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Ace Your Healthcare Interview
            </h1>
            <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
              Role-specific question banks and AI-powered mock interviews with instant feedback.
              Practice behavioral, clinical, and state-specific regulatory questions.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Left: Configuration */}
            <div className="space-y-8">
              {/* Role selector */}
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">1. Choose Your Role</h2>
                <div className="flex flex-wrap gap-2">
                  {HEALTHCARE_ROLES.map((r) => (
                    <button
                      key={r.slug}
                      onClick={() => setSelectedRole(r.slug)}
                      className={`rounded-lg border px-4 py-2 text-sm transition-colors ${
                        selectedRole === r.slug
                          ? "border-violet-600 bg-violet-50 text-violet-700 ring-1 ring-violet-600"
                          : "border-gray-200 hover:border-violet-300 hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* State selector */}
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">2. Choose Your State</h2>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none sm:w-64"
                >
                  <option value="">Select your state...</option>
                  {US_STATES.map((s) => (
                    <option key={s.code} value={s.code}>{s.name}</option>
                  ))}
                </select>
                {selectedRole && selectedState && role && (
                  <p className="mt-3 text-sm text-gray-600">
                    We'll include <strong>{role.name}</strong> regulatory questions specific to{" "}
                    <strong>{US_STATES.find((s) => s.code === selectedState)?.name}</strong>.
                  </p>
                )}
              </div>

              {/* Tier selector */}
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">3. Choose Your Plan</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {(Object.entries(TIER_CONFIG) as [InterviewTier, typeof TIER_CONFIG["basic"]][]).map(([key, tier]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedTier(key)}
                      className={`rounded-xl border-2 p-5 text-left transition-colors ${
                        selectedTier === key
                          ? "border-violet-600 bg-violet-50"
                          : "border-gray-200 hover:border-violet-300"
                      }`}
                    >
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold text-gray-900">${tier.price}</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 mt-1">{tier.label}</p>
                      <ul className="mt-3 space-y-1.5">
                        {tier.features.map((f) => (
                          <li key={f} className="text-xs text-gray-600 flex items-start gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-3 w-3 flex-shrink-0 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </button>
                  ))}
                </div>
              </div>

              {/* Purchase button */}
              <button
                onClick={handlePurchase}
                disabled={loading || !selectedRole || !selectedState}
                className="w-full rounded-xl bg-violet-600 px-8 py-4 text-base font-semibold text-white hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-lg shadow-violet-200"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Starting Checkout...
                  </span>
                ) : (
                  <>Get Interview Prep — ${TIER_CONFIG[selectedTier].price}</>
                )}
              </button>
              {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
              )}
              {(!selectedRole || !selectedState) && (
                <p className="text-xs text-gray-500 text-center">
                  Select a role and state above to continue.
                </p>
              )}
            </div>

            {/* Right: Preview */}
            <div className="space-y-8">
              {/* What's included */}
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">What's Included</h2>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">Role-Specific Questions</h3>
                      <p className="text-sm text-gray-600">Curated question banks tailored to your specific healthcare role — CNA, RN, surgical tech, and more.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Zm3.75 11.625a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">State Regulatory Compliance</h3>
                      <p className="text-sm text-gray-600">Questions covering your state board's specific regulations — scope of practice, reporting, and legal requirements.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">AI Mock Interview (Premium)</h3>
                      <p className="text-sm text-gray-600">Practice with real-time AI feedback on your answers. Get scored on clarity, relevance, and professionalism.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* State compliance note */}
              {complianceNote && (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5">
                  <h3 className="text-sm font-semibold text-amber-800 mb-2">
                    State-Specific Requirements
                  </h3>
                  <p className="text-sm text-amber-700">{complianceNote}</p>
                  <p className="mt-2 text-xs text-amber-600">
                    Our interview questions will cover these state-specific regulations.
                  </p>
                </div>
              )}

              {/* Sample questions */}
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Sample Questions You'll Practice</h2>
                <div className="space-y-3">
                  {[
                    "Tell us about a time you had to handle a difficult patient. How did you de-escalate the situation?",
                    "What steps do you take to ensure accurate patient documentation in the EHR system?",
                    "How do you stay current with changes in state healthcare regulations?",
                    "Describe your experience working as part of an interdisciplinary care team.",
                    "How do you prioritize tasks during a busy shift with multiple patient needs?",
                  ].map((q, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-lg bg-gray-50 p-3">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700">
                        {i + 1}
                      </span>
                      <p className="text-sm text-gray-700">{q}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-gray-500">
                  Your actual question bank will be role-specific and state-aligned.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
