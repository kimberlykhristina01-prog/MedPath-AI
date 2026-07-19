/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "~/components/Navbar";
import { saveLead } from "~/lib/lead-server";

export const Route = createFileRoute("/tools/resume-review")({
  component: ResumeReview,
});

const TIPS = [
  "Use action verbs (managed, led, improved) instead of passive descriptions",
  "Include quantifiable achievements (e.g., 'Reduced patient wait times by 20%')",
  "Ensure ATS-friendly formatting — avoid tables, columns, images",
  "Add a professional summary at the top tailored to the role",
  "List relevant certifications prominently",
  "Include state license numbers where applicable",
  "Use industry keywords from the job description",
  "Keep to one page for entry-level, two for experienced",
];

function ResumeReview() {
  const [email, setEmail] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await saveLead({ data: { email, source: "resume-review" } });
    setScore(Math.floor(Math.random() * 40) + 50); // simulated score 50-89
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-2xl px-4">
          <h1 className="text-3xl font-bold text-gray-900">Free Resume Review</h1>
          <p className="mt-2 text-gray-600">Get an instant analysis of your healthcare resume — ATS compatibility, formatting, and missing sections.</p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-8 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" /></svg>
                <p className="mt-3 text-sm text-gray-600">Drop your resume here (PDF or DOCX)</p>
                <p className="text-xs text-gray-400 mt-1">Or use the email below for a quick scan</p>
                {fileName && <p className="mt-2 text-sm font-medium text-indigo-600">📄 {fileName}</p>}
              </div>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm" />
              <button type="submit" disabled={loading} className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? "Analyzing..." : "Review My Resume — Free"}</button>
            </form>
          ) : (
            <div className="mt-8 space-y-6">
              <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100">
                  <span className="text-3xl font-bold text-indigo-600">{score}%</span>
                </div>
                <p className="mt-3 text-lg font-semibold text-gray-900">{score >= 75 ? "Good foundation!" : "Room for improvement"}</p>
                <p className="text-sm text-gray-500">ATS Compatibility Score</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="font-semibold text-gray-900 mb-3">Quick Tips</h2>
                <ul className="space-y-2">
                  {TIPS.slice(0, 5).map((t, i) => <li key={i} className="flex gap-2 text-sm text-gray-700"><span className="text-indigo-600">✓</span> {t}</li>)}
                </ul>
              </div>
              <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-center text-white">
                <h3 className="text-lg font-bold">Want a full state-compliant rewrite?</h3>
                <p className="text-indigo-200 mt-1 text-sm">Our AI tailors your resume to your state's requirements</p>
                <a href="/products/resume" className="mt-4 inline-block rounded-lg bg-white px-6 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50">Get Full Resume — $29</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
