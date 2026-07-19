/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { checkAdmin, getLORRequests, updateLORStatus } from "~/lib/admin-server";

export const Route = createFileRoute("/admin/lor")({
  component: AdminLOR,
});

const STATUSES = ["submitted", "under_review", "transcript_rejected", "in_progress", "completed", "cancelled"];
const STATUS_LABELS: Record<string, string> = {
  submitted: "Submitted", under_review: "Under Review", transcript_rejected: "Transcript Rejected",
  in_progress: "In Progress", completed: "Completed", cancelled: "Cancelled",
};

function AdminLOR() {
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [requests, setRequests] = useState<any[]>([]);
  const [acting, setActing] = useState<string | null>(null);

  const load = () => getLORRequests({ data: {} }).then(r => setRequests(r.requests || []));

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setChecking(false); return; }
    checkAdmin({ data: { userId: user.id } }).then(r => {
      if (!r.isAdmin) { setChecking(false); return; }
      setIsAdmin(true);
      load().finally(() => setChecking(false));
    });
  }, [user, authLoading]);

  const handleStatus = async (rid: string, status: string) => {
    setActing(rid);
    await updateLORStatus({ data: { requestId: rid, status } });
    await load();
    setActing(null);
  };

  if (authLoading || checking) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><span className="text-gray-500">Loading...</span></div></>;
  if (!isAdmin) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><p className="text-gray-500">Access denied.</p></div></>;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">LOR Review Queue</h1>
            <a href="/admin" className="text-sm text-indigo-600 hover:underline">← Admin</a>
          </div>
          {requests.length === 0 ? (
            <p className="text-gray-500">No LOR requests found.</p>
          ) : (
            <div className="space-y-4">
              {requests.map((req: any) => (
                <div key={req.id} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-semibold text-gray-900">{req.user_email || req.user_id}</span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          req.status === "submitted" ? "bg-yellow-100 text-yellow-800" :
                          req.status === "under_review" ? "bg-blue-100 text-blue-800" :
                          req.status === "completed" ? "bg-green-100 text-green-800" :
                          "bg-gray-100 text-gray-800"
                        }`}>{STATUS_LABELS[req.status] || req.status}</span>
                      </div>
                      <p className="text-sm text-gray-600">Role: {req.target_role} | Cert: {req.certification_type || "N/A"}</p>
                      <p className="text-sm text-gray-500">GPA: {req.gpa} | Submitted: {req.created_at}</p>
                      {req.admin_notes && <p className="mt-2 text-sm text-gray-500 italic">Notes: {req.admin_notes}</p>}
                    </div>
                    <div className="flex flex-wrap gap-2 ml-4">
                      {req.status === "submitted" && (
                        <button onClick={() => handleStatus(req.id, "under_review")} disabled={acting === req.id}
                          className="rounded bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-50">Start Review</button>
                      )}
                      {req.status === "under_review" && (
                        <>
                          <button onClick={() => handleStatus(req.id, "in_progress")} disabled={acting === req.id}
                            className="rounded bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">Approve</button>
                          <button onClick={() => handleStatus(req.id, "transcript_rejected")} disabled={acting === req.id}
                            className="rounded bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-50">Reject Transcript</button>
                        </>
                      )}
                      {req.status === "in_progress" && (
                        <button onClick={() => handleStatus(req.id, "completed")} disabled={acting === req.id}
                          className="rounded bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-500 disabled:opacity-50">Mark Completed</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
