/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { checkAdmin } from "~/lib/admin-server";
import { getMarketingStats } from "~/lib/analytics-server";

export const Route = createFileRoute("/admin/marketing")({
  component: AdminMarketing,
});

function AdminMarketing() {
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setChecking(false); return; }
    checkAdmin({ data: { userId: user.id } }).then(r => {
      if (!r.isAdmin) { setChecking(false); return; }
      setIsAdmin(true);
      getMarketingStats({ data: {} }).then(setStats).finally(() => setChecking(false));
    });
  }, [user, authLoading]);

  if (authLoading || checking) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><span className="text-gray-500">Loading...</span></div></>;
  if (!isAdmin) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><p className="text-gray-500">Access denied.</p></div></>;

  const productLabels: Record<string, string> = {
    resume_29: "Resume $29", resume_49: "Resume $49",
    interview_19: "Interview $19", interview_39: "Interview $39",
    study_guide_15: "Study Guide $15", study_guide_29: "Study Guide $29",
    roadmap: "Roadmap $25",
    bundle_79: "Bundle $79", bundle_99: "Bundle $99",
    lor: "LOR $149",
    unknown: "Other",
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Marketing Dashboard</h1>
            <div className="flex gap-2">
              <a href="/admin" className="text-sm text-indigo-600 hover:underline">← Admin</a>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid gap-4 sm:grid-cols-3 mb-8">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-gray-500">Total Signups</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalUsers ?? "-"}</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-gray-500">Total Orders</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalOrders ?? "-"}</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">${((stats.totalRevenue ?? 0) / 100).toFixed(2)}</p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Signups by Day */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Signups by Day (Last 30)</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {(stats.signupsByDay || []).map((row: any) => (
                  <div key={row.day} className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{row.day}</span>
                    <span className="text-sm font-semibold text-gray-900">{row.count}</span>
                  </div>
                ))}
                {(!stats.signupsByDay || stats.signupsByDay.length === 0) && (
                  <p className="text-sm text-gray-400">No signups yet.</p>
                )}
              </div>
            </div>

            {/* Orders by Product */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Orders by Product</h2>
              <div className="space-y-3">
                {(stats.ordersByProduct || []).map((row: any) => (
                  <div key={row.product_id} className="flex items-center gap-3">
                    <span className="flex-1 text-sm text-gray-600">{productLabels[row.product_id] || row.product_id}</span>
                    <span className="text-sm font-semibold text-gray-900">{row.count} orders</span>
                    <span className="text-xs text-gray-400">${((row.revenue || 0) / 100).toFixed(2)}</span>
                  </div>
                ))}
                {(!stats.ordersByProduct || stats.ordersByProduct.length === 0) && (
                  <p className="text-sm text-gray-400">No orders yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
