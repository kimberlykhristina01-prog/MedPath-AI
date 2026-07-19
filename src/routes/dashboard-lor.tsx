/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { getLORRequests, type LORRequest, LOR_STATUS_LABELS } from "~/lib/lor-server";
import { HEALTHCARE_ROLES } from "~/types/resume";

export const Route = createFileRoute("/dashboard-lor")({
  component: LORDashboard,
});

function LORDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [requests, setRequests] = useState<LORRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setLoading(false); return; }
    getLORRequests({ data: { userId: user.id } })
      .then(setRequests)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  if (authLoading) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><svg className="h-5 w-5 animate-spin text-gray-400" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg><span className="ml-2 text-gray-500">Loading...</span></div></>;

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg text-gray-500">Please log in to view your LOR requests.</p>
            <a href="/auth/login" className="mt-4 inline-block text-sm text-indigo-600 hover:underline">Log in →</a>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <a href="/dashboard" className="text-sm text-gray-500 hover:text-indigo-600">← Dashboard</a>
            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Your Letter of Recommendation Requests</h1>
            <p className="mt-1 text-gray-600">Track the status of your LOR requests. Typical turnaround: 5–7 business days.</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <svg className="h-6 w-6 animate-spin text-gray-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          ) : requests.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-300 py-16 text-center bg-white">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                </svg>
              </div>
              <p className="text-gray-500 text-lg font-medium">No LOR requests yet</p>
              <p className="mt-1 text-gray-400">Ready to get started?</p>
              <a href="/products/lor/submit" className="mt-4 inline-block rounded-lg bg-rose-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-rose-500 transition-colors shadow-sm">
                Request a Letter →
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => {
                const statusInfo = LOR_STATUS_LABELS[req.status] || { label: req.status, color: "bg-gray-100 text-gray-600" };
                const roleInfo = HEALTHCARE_ROLES.find((r) => r.slug === req.role);
                const date = new Date(req.created_at + "Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

                return (
                  <div key={req.id} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="flex items-start justify-between flex-wrap gap-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{roleInfo?.name || req.role}</h3>
                        <p className="text-sm text-gray-600 mt-1">{req.certification || "No certification specified"}</p>
                      </div>
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
                      <div>
                        <span className="text-gray-500">GPA</span>
                        <p className="font-semibold text-gray-900">
                          {req.gpa != null ? (
                            <span className="flex items-center gap-1">
                              {req.gpa.toFixed(2)}
                              {req.gpa_qualifies ? (
                                <span className="text-emerald-600" title="Meets 2.5 minimum">✅</span>
                              ) : (
                                <span className="text-red-500" title="Below 2.5 minimum">⚠️</span>
                              )}
                            </span>
                          ) : "—"}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Submitted</span>
                        <p className="font-semibold text-gray-900">{date}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Request ID</span>
                        <p className="font-semibold text-gray-900 font-mono text-xs">{req.id.slice(0, 8)}...</p>
                      </div>
                    </div>

                    {/* Status-specific messages */}
                    {req.status === "completed" && req.lor_pdf_url && (
                      <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
                        ✅ Your letter is ready!{" "}
                        <a href={req.lor_pdf_url} className="font-semibold underline">Download your LOR PDF →</a>
                      </div>
                    )}
                    {req.status === "transcript_rejected" && (
                      <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        ❌ Your transcript was rejected. Please re-upload a clear, legible transcript from an accredited institution.
                      </div>
                    )}
                    {req.status === "under_review" && (
                      <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-700">
                        ⏳ Your request is being reviewed by a licensed professional. You'll be notified when the status changes.
                      </div>
                    )}
                    {req.status === "submitted" && (
                      <div className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                        📬 Your request has been submitted and is in the queue. Typical turnaround: 5–7 business days.
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="text-center pt-6">
                <a href="/products/lor/submit" className="inline-flex items-center gap-2 rounded-lg border border-rose-300 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors">
                  + Request Another Letter
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
