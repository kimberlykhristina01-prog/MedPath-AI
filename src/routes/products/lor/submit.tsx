/// <reference types="vite/client" />

import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState, useCallback, useRef, type FormEvent } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { PAYMENT_LINKS } from "~/lib/payment-links";
import { submitLORRequest } from "~/lib/lor-server";
import { HEALTHCARE_ROLES } from "~/types/resume";

export const Route = createFileRoute("/products/lor/submit")({
  component: LORSubmitForm,
});

const CERT_OPTIONS = [
  "CNA Certification",
  "RN License (NCLEX-RN)",
  "LPN/LVN License (NCLEX-PN)",
  "CMA (AAMA) Certification",
  "CCMA (NHA) Certification",
  "Phlebotomy Technician (ASCP)",
  "CST (NBSTSA) Certification",
  "ARRT Radiography",
  "RRT (NBRC) Certification",
  "CPC (AAPC) Medical Coding",
  "RHIT (AHIMA) Certification",
  "Other Certification",
];

type Step = 0 | 1 | 2 | 3;
const STEP_LABELS: Record<Step, string> = {
  0: "Role & Certification",
  1: "Upload Transcript",
  2: "GPA Verification",
  3: "Review & Pay",
};

function LORSubmitForm() {
  const { user, loading: authLoading } = useAuth();

  // Redirect if not logged in
  if (!authLoading && !user) {
    // Client-side redirect
    if (typeof window !== "undefined") {
      window.location.href = "/auth/login?redirect=/products/lor/submit";
    }
    return null;
  }

  const [step, setStep] = useState<Step>(0);
  const [role, setRole] = useState("");
  const [certification, setCertification] = useState("");
  const [transcriptFile, setTranscriptFile] = useState<File | null>(null);
  const [transcriptBase64, setTranscriptBase64] = useState("");
  const [gpa, setGpa] = useState("");
  const [gpaCheck, setGpaCheck] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const gpaNum = parseFloat(gpa);

  // GPA auto-check
  const checkGpa = (val: string) => {
    setGpa(val);
    const n = parseFloat(val);
    if (isNaN(n)) { setGpaCheck(null); return; }
    setGpaCheck(n >= 2.5);
  };

  // Handle file upload
  const handleFile = (e: FormEvent<HTMLInputElement>) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    setTranscriptFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setTranscriptBase64(result.split(",")[1] || result);
    };
    reader.readAsDataURL(file);
  };

  // Submit and pay
  const handleSubmit = useCallback(async () => {
    if (!user || !transcriptBase64 || !transcriptFile) return;
    setLoading(true);
    setError("");

    try {
      // Create LOR request
      await submitLORRequest({
        data: {
          userId: user.id,
          orderId: "",
          role,
          certification,
          transcriptData: transcriptBase64,
          transcriptName: transcriptFile.name,
          gpa: gpaNum,
        },
      });

      // Redirect to Stripe payment link
      window.location.href = PAYMENT_LINKS.lor;
    } catch (err: any) {
      setError(err.message || "Submission failed. Please try again.");
      setLoading(false);
    }
  }, [user, transcriptBase64, transcriptFile, role, certification, gpaNum]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <a href="/products/lor" className="text-sm text-gray-500 hover:text-rose-600">← Back to LOR Info</a>
            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Request a Letter of Recommendation</h1>
            <p className="mt-1 text-gray-600">Complete all steps to submit your request. $149 per letter.</p>
          </div>

          {/* Step indicator */}
          <div className="mb-8 flex items-center gap-2">
            {([0, 1, 2, 3] as Step[]).map((s) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <button
                  onClick={() => s <= step && setStep(s)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    s < step ? "bg-rose-600 text-white" : s === step ? "bg-rose-600 text-white ring-4 ring-rose-100" : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {s < step ? "✓" : s + 1}
                </button>
                {s < 3 && <div className={`mx-1 h-0.5 flex-1 ${s < step ? "bg-rose-600" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
            {/* Step 0: Role & Certification */}
            {step === 0 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">What role is this letter for?</h2>
                  <p className="text-sm text-gray-500 mt-1">The recommending professional should be in the same field.</p>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
                  >
                    <option value="">Select your role...</option>
                    {HEALTHCARE_ROLES.map((r) => (
                      <option key={r.slug} value={r.slug}>{r.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Which certification or license?</h2>
                  <p className="text-sm text-gray-500 mt-1">The letter will reference this credential.</p>
                  <select
                    value={certification}
                    onChange={(e) => setCertification(e.target.value)}
                    className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
                  >
                    <option value="">Select certification...</option>
                    {CERT_OPTIONS.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Step 1: Upload Transcript */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Upload Your Transcript</h2>
                  <p className="text-sm text-gray-500 mt-1">Accepted formats: PDF, PNG, JPG. This is required for GPA verification.</p>
                </div>
                <label className="flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-gray-300 p-10 text-center cursor-pointer hover:border-rose-400 hover:bg-rose-50/30 transition-colors">
                  {transcriptFile ? (
                    <>
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{transcriptFile.name}</p>
                        <p className="text-xs text-gray-500">{(transcriptFile.size / 1024 / 1024).toFixed(1)} MB</p>
                      </div>
                      <button onClick={(e) => { e.preventDefault(); setTranscriptFile(null); setTranscriptBase64(""); }} className="text-xs text-rose-600 hover:underline">Remove & upload a different file</button>
                    </>
                  ) : (
                    <>
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Click to upload your transcript</p>
                        <p className="text-xs text-gray-500">PDF, PNG, or JPG up to 10MB</p>
                      </div>
                    </>
                  )}
                  <input ref={fileRef} type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={handleFile} className="hidden" />
                </label>
              </div>
            )}

            {/* Step 2: GPA Verification */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Enter Your Cumulative GPA</h2>
                  <p className="text-sm text-gray-500 mt-1">Minimum 2.5 (C+) required to qualify.</p>
                </div>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="4.0"
                  value={gpa}
                  onChange={(e) => checkGpa(e.target.value)}
                  placeholder="e.g. 3.45"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg text-gray-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
                />
                {gpaCheck !== null && (
                  <div className={`rounded-xl p-4 flex items-center gap-3 ${gpaCheck ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"}`}>
                    <span className="text-2xl">{gpaCheck ? "✅" : "❌"}</span>
                    <div>
                      <p className={`text-sm font-semibold ${gpaCheck ? "text-emerald-800" : "text-red-800"}`}>
                        {gpaCheck ? "GPA Qualifies! 🎉" : "GPA Does Not Qualify"}
                      </p>
                      <p className={`text-sm ${gpaCheck ? "text-emerald-700" : "text-red-700"}`}>
                        {gpaCheck
                          ? `${gpaNum.toFixed(2)} meets the 2.5 minimum requirement.`
                          : `${gpaNum.toFixed(2)} is below the 2.5 minimum. You can still submit, but approval is not guaranteed.`}
                      </p>
                    </div>
                  </div>
                )}
                {gpaNum >= 2.5 && (
                  <p className="text-sm text-gray-500">
                    Great! Your GPA exceeds the minimum requirement and will be highlighted in the reviewer's assessment.
                  </p>
                )}
              </div>
            )}

            {/* Step 3: Review & Pay */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Review Your Request</h2>
                <div className="space-y-3 rounded-xl bg-gray-50 p-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Role</span>
                    <span className="font-semibold text-gray-900">{HEALTHCARE_ROLES.find((r) => r.slug === role)?.name || role}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Certification</span>
                    <span className="font-semibold text-gray-900">{certification || "—"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Transcript</span>
                    <span className="font-semibold text-gray-900">{transcriptFile?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">GPA</span>
                    <span className={`font-semibold ${gpaCheck ? "text-emerald-600" : "text-red-600"}`}>
                      {gpaNum.toFixed(2)} {gpaCheck ? "✅" : "⚠️"}
                    </span>
                  </div>
                  <hr className="border-gray-200" />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-gray-900">Total</span>
                    <span className="text-rose-600">$149.00</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 text-center">By submitting, you agree that your transcript will be reviewed by a licensed professional. 5–7 business day turnaround.</p>
              </div>
            )}

            {/* Error */}
            {error && <p className="mt-4 text-sm text-red-600 text-center">{error}</p>}
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => (s > 0 ? (s - 1) as Step : s))}
              disabled={step === 0}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              ← Back
            </button>
            {step < 3 ? (
              <button
                onClick={() => setStep((s) => (s + 1) as Step)}
                disabled={
                  (step === 0 && (!role || !certification)) ||
                  (step === 1 && !transcriptFile) ||
                  (step === 2 && gpa === "")
                }
                className="rounded-lg bg-rose-600 px-6 py-2 text-sm font-semibold text-white hover:bg-rose-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="rounded-lg bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-500 disabled:opacity-40 transition-colors shadow-lg shadow-rose-200"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  <>Pay $149 & Submit</>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
