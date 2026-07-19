/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { checkAdmin, getAdminKPIs } from "~/lib/admin-server";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [kpis, setKpis] = useState<any>({});

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setChecking(false); return; }
    checkAdmin({ data: { userId: user.id } }).then(r => {
      if (!r.isAdmin) { setChecking(false); return; }
      setIsAdmin(true);
      getAdminKPIs({ data: {} }).then(setKpis).finally(() => setChecking(false));
    });
  }, [user, authLoading]);

  if (authLoading || checking) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><span className="text-gray-500">Loading...</span></div></>;
  if (!isAdmin) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><div className="text-center"><p className="text-gray-500">Access denied.</p><a href="/dashboard" className="mt-2 inline-block text-sm text-indigo-600 hover:underline">Go to Dashboard</a></div></div></>;

  const cards = [
    { label: "Total Users", value: kpis.totalUsers ?? "-", color: "indigo" },
    { label: "Total Orders", value: kpis.totalOrders ?? "-", color: "green" },
    { label: "Active Subscriptions", value: kpis.activeSubscriptions ?? "-", color: "violet" },
    { label: "Flagged Messages", value: kpis.flaggedMessages ?? "-", color: "red" },
    { label: "LOR Queue", value: `${kpis.lorQueueCount ?? "-"} / ${kpis.lorTotal ?? "-"}`, color: "amber" },
    { label: "LORs Completed", value: kpis.lorCompleted ?? "-", color: "emerald" },
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <div className="flex gap-2">
              <a href="/admin/lor" className="rounded-lg bg-white border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">LOR Queue</a>
              <a href="/admin/moderation" className="rounded-lg bg-white border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Moderation</a>
              <a href="/admin/users" className="rounded-lg bg-white border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Users</a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(c => (
              <div key={c.label} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-gray-500">{c.label}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{c.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
