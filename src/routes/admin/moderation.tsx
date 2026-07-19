/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { checkAdmin, getFlaggedMessages, moderateMessage } from "~/lib/admin-server";

export const Route = createFileRoute("/admin/moderation")({
  component: AdminModeration,
});

function AdminModeration() {
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [messages, setMessages] = useState<any[]>([]);
  const [acting, setActing] = useState<string | null>(null);

  const load = () => getFlaggedMessages({ data: {} }).then(r => setMessages(r.messages || []));

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setChecking(false); return; }
    checkAdmin({ data: { userId: user.id } }).then(r => {
      if (!r.isAdmin) { setChecking(false); return; }
      setIsAdmin(true);
      load().finally(() => setChecking(false));
    });
  }, [user, authLoading]);

  const handleAction = async (mid: string, action: "dismiss" | "delete") => {
    setActing(mid);
    await moderateMessage({ data: { messageId: mid, action } });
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
            <h1 className="text-2xl font-bold text-gray-900">Flagged Messages</h1>
            <a href="/admin" className="text-sm text-indigo-600 hover:underline">← Admin</a>
          </div>
          {messages.length === 0 ? (
            <p className="text-gray-500">No flagged messages.</p>
          ) : (
            <div className="space-y-3">
              {messages.map((msg: any) => (
                <div key={msg.id} className="rounded-xl border border-red-200 bg-red-50/50 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-red-700 bg-red-100 rounded px-2 py-0.5">{msg.state} / {msg.career_channel}</span>
                        <span className="text-xs text-gray-500">{msg.author_email || msg.user_id}</span>
                        <span className="text-xs text-gray-400">{msg.created_at}</span>
                      </div>
                      <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">{msg.content}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => handleAction(msg.id, "dismiss")} disabled={acting === msg.id}
                        className="rounded bg-gray-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-500 disabled:opacity-50">Dismiss Flag</button>
                      <button onClick={() => handleAction(msg.id, "delete")} disabled={acting === msg.id}
                        className="rounded bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-50">Delete</button>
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
