/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback, useMemo } from "react";
import { Navbar } from "~/components/Navbar";
import { PAYMENT_LINKS } from "~/lib/payment-links";
import {
  HEALTHCARE_ROLES, US_STATES, getStateComplianceNote,
} from "~/types/resume";

export const Route = createFileRoute("/products/roadmap")({
  component: RoadmapBuilder,
});

interface RoadmapStep {
  label: string;
  icon: string;
  description: string;
  detail: string;
}

// Generate roadmap steps based on role and state
function generateRoadmapSteps(roleSlug: string, stateCode: string, roleName: string): RoadmapStep[] {
  const stateName = US_STATES.find((s) => s.code === stateCode)?.name || "your state";
  const baseSteps: RoadmapStep[] = [
    {
      label: "Education",
      icon: "🎓",
      description: `Complete required education for ${roleName}`,
      detail: `Research accredited programs in ${stateName} offering ${roleName} training. Most programs take 4–12 weeks (CNA) to 2–4 years (RN). Check your state board's list of approved schools.`,
    },
    {
      label: "Clinical Training",
      icon: "🏥",
      description: "Complete required clinical hours",
      detail: `Complete the state-mandated number of clinical hours. ${stateName} typically requires ${roleSlug === "registered-nurse" ? "500–700 supervised hours" : "40–100 hours"} of hands-on training. Document all hours carefully.`,
    },
    {
      label: "Background Check",
      icon: "🔍",
      description: "Pass background screening",
      detail: `Complete fingerprint-based background check as required by ${stateName} regulations. Some states require Level 2 screening. Allow 2–6 weeks for processing.`,
    },
    {
      label: "Certification Exam",
      icon: "📝",
      description: "Pass the certification/licensing exam",
      detail: `Register for and pass the ${roleName} certification exam. Study guides available on MedPath AI (see Study Guides). Schedule early — testing centers can fill up weeks in advance.`,
    },
    {
      label: "State Licensure",
      icon: "📋",
      description: `Apply for ${stateName} state license`,
      detail: `Submit your application to the ${stateName} licensing board with all required documentation: exam results, transcripts, background check, and fees. Processing typically takes 4–8 weeks.`,
    },
    {
      label: "Job Search",
      icon: "💼",
      description: "Begin applying to positions",
      detail: `With your license in hand, start applying to ${roleName} positions in ${stateName}. Use MedPath AI's state-compliant resume builder and interview prep tools to maximize your chances.`,
    },
  ];

  return baseSteps;
}

function RoadmapBuilder() {
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const role = HEALTHCARE_ROLES.find((r) => r.slug === selectedRole);
  const stateName = US_STATES.find((s) => s.code === selectedState)?.name;
  const complianceNote = selectedRole && selectedState
    ? getStateComplianceNote(selectedState, selectedRole)
    : "";

  const steps = useMemo(() => {
    if (!selectedRole || !selectedState) return [];
    return generateRoadmapSteps(selectedRole, selectedState, role?.name || "");
  }, [selectedRole, selectedState, role]);

  const handlePurchase = useCallback(() => {
    window.location.href = PAYMENT_LINKS.roadmap;
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10 text-center">
            <span className="inline-flex items-center rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-700 ring-1 ring-inset ring-amber-700/10 mb-4">
              Career Roadmap
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Your Personalized Career Roadmap
            </h1>
            <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
              A step-by-step plan showing exactly what education, exams, and certifications you need —
              mapped to your state's specific requirements. From where you are to where you want to be.
            </p>
          </div>

          {/* Configuration */}
          <div className="mb-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">I want to become a...</h2>
              <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto">
                {HEALTHCARE_ROLES.map((r) => (
                  <button
                    key={r.slug}
                    onClick={() => setSelectedRole(r.slug)}
                    className={`rounded-lg border px-4 py-2 text-sm transition-colors ${
                      selectedRole === r.slug
                        ? "border-amber-600 bg-amber-50 text-amber-700 ring-1 ring-amber-600"
                        : "border-gray-200 hover:border-amber-300 hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">...in this state</h2>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none"
              >
                <option value="">Select your state...</option>
                {US_STATES.map((s) => (
                  <option key={s.code} value={s.code}>{s.name}</option>
                ))}
              </select>
              {selectedState && (
                <p className="mt-4 text-sm text-gray-600">
                  Roadmap will include <strong>{stateName}</strong>-specific requirements for licensing,
                  certification bodies, and mandatory training hours.
                </p>
              )}
            </div>
          </div>

          {/* State compliance note */}
          {complianceNote && (
            <div className="mb-10 rounded-xl bg-amber-50 border border-amber-200 p-5">
              <h3 className="text-sm font-semibold text-amber-800 mb-2">State-Specific Requirements</h3>
              <p className="text-sm text-amber-700">{complianceNote}</p>
            </div>
          )}

          {/* Roadmap Preview */}
          {steps.length > 0 ? (
            <div className="space-y-0">
              {steps.map((step, idx) => (
                <div key={step.label} className="relative flex gap-5">
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full text-xl shadow-md ${
                      idx === 0 ? "bg-amber-600 text-white" : "bg-amber-100"
                    }`}>
                      {step.icon}
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="w-0.5 flex-1 bg-amber-200 my-1" />
                    )}
                  </div>
                  {/* Content */}
                  <div className={`pb-8 ${idx < steps.length - 1 ? "" : ""}`}>
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                          {idx + 1}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900">{step.label}</h3>
                      </div>
                      <p className="text-sm font-medium text-amber-700 mb-2">{step.description}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : selectedRole || selectedState ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-300 py-16 text-center bg-white">
              <p className="text-gray-400 text-lg">
                {!selectedRole && !selectedState
                  ? "Select a role and state to see your personalized roadmap."
                  : !selectedRole
                  ? "Select a role to continue."
                  : "Select a state to continue."}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-gray-300 py-16 text-center bg-white">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-2xl mb-4">
                🗺️
              </div>
              <p className="text-gray-500 text-lg font-medium">Build Your Roadmap</p>
              <p className="mt-1 text-gray-400">Choose a healthcare role and state above to see your personalized career path.</p>
            </div>
          )}

          {/* Purchase CTA */}
          {steps.length > 0 && (
            <div className="mt-12 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 p-8 text-center text-white shadow-lg">
              <h3 className="text-2xl font-bold">Get Your Full Roadmap</h3>
              <p className="mt-2 text-amber-100 max-w-lg mx-auto">
                Unlock the complete step-by-step plan with detailed timelines, application checklists,
                cost estimates, and direct links to state licensing boards.
              </p>
              <div className="mt-4 flex items-baseline justify-center gap-1">
                <span className="text-4xl font-extrabold">$25</span>
                <span className="text-amber-200">one-time</span>
              </div>
              <p className="text-xs text-amber-200 mt-1">Includes free updates as regulations change</p>
              <button
                onClick={handlePurchase}
                disabled={loading}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-sm font-semibold text-amber-600 hover:bg-amber-50 disabled:opacity-50 transition-colors shadow-sm"
              >
                {loading ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Starting Checkout...
                  </>
                ) : (
                  <>Get Your Roadmap — $25</>
                )}
              </button>
              {error && (
                <p className="mt-3 text-sm text-red-200">{error}</p>
              )}
            </div>
          )}

          {/* Bottom note */}
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500">
              All major payment methods accepted. One-time purchase — no subscription required for roadmaps.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
