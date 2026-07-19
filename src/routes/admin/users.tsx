/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { checkAdmin, getUsersForAdmin } from "~/lib/admin-server";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsers,
});

function AdminUsers() {
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const load = (s?: string) => getUsersForAdmin({ data: { search: s || "" } }).then(r => setUsers(r.users || []));

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setChecking(false); return; }
    checkAdmin({ data: { userId: user.id } }).then(r => {
      if (!r.isAdmin) { setChecking(false); return; }
      setIsAdmin(true);
      load().finally(() => setChecking(false));
    });
  }, [user, authLoading]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    load(search);
  };

  if (authLoading || checking) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><span className="text-gray-500">Loading...</span></div></>;
  if (!isAdmin) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><p className="text-gray-500">Access denied.</p></div></>;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Users</h1>
            <a href="/admin" className="text-sm text-indigo-600 hover:underline">← Admin</a>
          </div>
          <form onSubmit={handleSearch} className="mb-6 flex gap-2">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by email or name..."
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500" />
            <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">Search</button>
          </form>
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Subscription</th>
                  <th className="px-4 py-3 font-medium">Admin</th>
                  <th className="px-4 py-3 font-medium">Signed Up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((u: any) => (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-900">{u.email}</td>
                    <td className="px-4 py-3 text-gray-600">{u.full_name || "-"}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        u.sub_tier === "community" ? "bg-violet-100 text-violet-800" :
                        u.sub_tier === "core" ? "bg-blue-100 text-blue-800" :
                        "bg-gray-100 text-gray-600"
                      }`}>{u.sub_tier || "none"}</span>
                    </td>
                    <td className="px-4 py-3">{u.is_admin ? <span className="text-xs font-medium text-green-700 bg-green-100 rounded px-2 py-0.5">Admin</span> : <span className="text-gray-400">-</span>}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{u.created_at}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-500">No users found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
