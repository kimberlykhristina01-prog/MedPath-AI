/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "~/components/Navbar";
import { saveLead } from "~/lib/lead-server";
import { HEALTHCARE_ROLES, US_STATES } from "~/types/resume";

export const Route = createFileRoute("/tools/state-checklist")({
  component: StateChecklist,
});

const CHECKLIST_DATA: Record<string, string[]> = {
  "certified-nursing-assistant": ["Complete state-approved CNA training program (75-150 hours)", "Pass state competency exam", "Submit to state CNA registry", "Complete background check & fingerprinting", "CPR/BLS certification"],
  "registered-nurse": ["Graduate from accredited nursing program (ADN or BSN)", "Pass NCLEX-RN exam", "Apply for state RN license", "Background check & fingerprinting", "Complete continuing education requirements"],
  "licensed-practical-nurse": ["Complete state-approved LPN program", "Pass NCLEX-PN exam", "Apply for state LPN license", "Background check", "IV therapy certification (in some states)"],
  "phlebotomist": ["Complete phlebotomy training program", "Obtain national certification (ASCP, NHA, etc.)", "Apply for state phlebotomy license if required", "Document required venipunctures/clinical hours", "BLS certification"],
  "medical-assistant": ["Complete accredited MA program or on-the-job training", "Pass CMA/RMA certification exam", "State registration (if applicable)", "CPR certification", "Continuing education for recertification"],
};

function StateChecklist() {
  const [role, setRole] = useState("");
  const [state, setState] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const roleLabel = HEALTHCARE_ROLES.find(r => r.value === role)?.label || role;
  const stateLabel = US_STATES.find(s => s.value === state)?.label || state.toUpperCase();
  const steps = CHECKLIST_DATA[role] || [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !role || !state) return;
    setLoading(true);
    await saveLead({ data: { email, source: "state-checklist", role, state } });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-2xl px-4">
          <h1 className="text-3xl font-bold text-gray-900">State Requirements Checklist</h1>
          <p className="mt-2 text-gray-600">Get a personalized checklist of all licensing and certification requirements for your role and state.</p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <select value={role} onChange={e => setRole(e.target.value)} required className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm">
                <option value="">Select your role</option>
                {HEALTHCARE_ROLES.filter(r => Object.keys(CHECKLIST_DATA).includes(r.value)).map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
              <select value={state} onChange={e => setState(e.target.value)} required className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm">
                <option value="">Select your state</option>
                {US_STATES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm" />
              <button type="submit" disabled={loading} className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? "Generating..." : "Get Your Checklist"}</button>
            </form>
          ) : (
            <div className="mt-8 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">{roleLabel} — {stateLabel}</h2>
              <p className="text-sm text-gray-500 mt-1">Licensing & Certification Requirements</p>
              <ol className="mt-6 space-y-3">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">{i + 1}</span>
                    <span className="text-gray-700 pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-lg bg-indigo-50 p-4 text-center">
                <p className="text-sm text-indigo-800">Checklist sent to {email}. Ready for the next step?</p>
                <a href="/products/resume" className="mt-3 inline-block rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500">Build Your Resume → $29</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
