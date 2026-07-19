/// <reference types="vite/client" />

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { checkCommunityAccess, getMessages, postMessage, flagMessage, CAREER_CHANNELS, type CommunityMessage } from "~/lib/community-server";

const STATE_NAMES: Record<string, string> = {
  al: "Alabama", ak: "Alaska", az: "Arizona", ar: "Arkansas", ca: "California",
  co: "Colorado", ct: "Connecticut", de: "Delaware", fl: "Florida", ga: "Georgia",
  hi: "Hawaii", id: "Idaho", il: "Illinois", in: "Indiana", ia: "Iowa",
  ks: "Kansas", ky: "Kentucky", la: "Louisiana", me: "Maine", md: "Maryland",
  ma: "Massachusetts", mi: "Michigan", mn: "Minnesota", ms: "Mississippi", mo: "Missouri",
  mt: "Montana", ne: "Nebraska", nv: "Nevada", nh: "New Hampshire", nj: "New Jersey",
  nm: "New Mexico", ny: "New York", nc: "North Carolina", nd: "North Dakota", oh: "Ohio",
  ok: "Oklahoma", or: "Oregon", pa: "Pennsylvania", ri: "Rhode Island", sc: "South Carolina",
  sd: "South Dakota", tn: "Tennessee", tx: "Texas", ut: "Utah", vt: "Vermont",
  va: "Virginia", wa: "Washington", wv: "West Virginia", wi: "Wisconsin", wy: "Wyoming",
};

const POLL_INTERVAL = 4000;

function formatTime(ts: string) {
  const d = new Date(ts + "Z");
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  if (diff < 60000) return "Just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function CareerChat() {
  const { user, loading: authLoading } = useAuth();
  const params = useMemo(() => new URLSearchParams(typeof window !== "undefined" ? window.location.search : ""), []);
  const stateCode = params.get("state") || "";
  const careerSlug = params.get("channel") || "";
  const sc = stateCode.toLowerCase();
  const cs = careerSlug.toLowerCase();
  const stateName = STATE_NAMES[sc] || sc.toUpperCase();
  const upperState = sc.toUpperCase();
  const channelInfo = CAREER_CHANNELS.find((c) => c.slug === cs);

  const [hasAccess, setHasAccess] = useState(false);
  const [accessLoading, setAccessLoading] = useState(true);
  const [messages, setMessages] = useState<(CommunityMessage & { replies: CommunityMessage[] })[]>([]);
  const [msgLoading, setMsgLoading] = useState(true);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); };

  const loadMessages = useCallback(async (showLoading = false) => {
    if (showLoading) setMsgLoading(true);
    try {
      const msgs = await getMessages({ data: { state: upperState, channel: cs, limit: 50 } });
      setMessages(msgs);
    } catch {} finally { setMsgLoading(false); }
  }, [upperState, cs]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setAccessLoading(false); return; }
    checkCommunityAccess(user.id).then((access) => {
      setHasAccess(access.hasAccess);
      setAccessLoading(false);
      if (access.hasAccess) loadMessages(true);
    }).catch(() => setAccessLoading(false));
  }, [user, authLoading, loadMessages]);

  useEffect(() => {
    if (!hasAccess) return;
    loadMessages();
    pollRef.current = setInterval(() => loadMessages(), POLL_INTERVAL);
    return () => { if (pollRef.current) clearInterval(pollRef.current); };
  }, [hasAccess, loadMessages]);

  useEffect(() => { scrollToBottom(); }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !user || sending) return;
    setSending(true); setError("");
    try {
      await postMessage({ data: { userId: user.id, state: upperState, channel: cs, content: input.trim(), parentId: replyTo ?? undefined } });
      setInput(""); setReplyTo(null);
      await loadMessages();
    } catch (err: any) { setError(err.message || "Failed to send message"); }
    finally { setSending(false); }
  };

  const handleFlag = async (messageId: string) => {
    try {
      await flagMessage({ data: { messageId } });
      setMessages((prev) => prev.map((m) => ({ ...m, is_flagged: m.id === messageId ? 1 : m.is_flagged, replies: m.replies.map((r) => ({ ...r, is_flagged: r.id === messageId ? 1 : r.is_flagged })) })));
    } catch {}
  };

  if (authLoading || accessLoading) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><svg className="h-5 w-5 animate-spin text-gray-400" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg><span className="ml-2 text-gray-500">Loading...</span></div></>;

  if (!channelInfo) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center"><div className="text-center"><p className="text-lg text-gray-500">Channel not found.</p><a href="/community" className="mt-4 inline-block text-sm text-indigo-600 hover:underline">← Back to Community</a></div></div></>;

  if (!hasAccess) return <><Navbar /><div className="min-h-screen bg-gray-50 pt-24 pb-20"><div className="mx-auto max-w-3xl px-4"><a href={`/community?state=${sc}`} className="text-sm text-gray-500 hover:text-indigo-600">← Back to {stateName} Hub</a><div className="mt-8 rounded-xl border-2 border-dashed border-gray-200 bg-white p-12 text-center"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 mb-4"><svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg></div><h2 className="text-xl font-semibold text-gray-900 mb-2">{user ? "Community Plan Required" : "Join the Community"}</h2><p className="text-gray-600 max-w-md mx-auto mb-6">{user ? `The ${channelInfo.name} channel requires a Community subscription ($19/month).` : "Create an account and subscribe to join the conversation."}</p><a href={user ? "/pricing" : "/auth/signup?tier=community"} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm">{user ? "Upgrade to Community — $19/mo" : "Get Started"}</a></div></div></div></>;

  return (
    <>
      <Navbar />
      <div className="flex h-screen flex-col bg-gray-50 pt-16">
        <div className="border-b border-gray-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <a href={`/community?state=${sc}`} className="text-sm text-gray-500 hover:text-indigo-600 flex-shrink-0">← Hub</a>
            <div className="h-4 w-px bg-gray-200" />
            <div><h2 className="text-sm font-semibold text-gray-900">{channelInfo.name}</h2><p className="text-xs text-gray-500">{stateName} · {channelInfo.description}</p></div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
          {msgLoading && messages.length === 0 ? (
            <div className="flex items-center justify-center h-full"><svg className="h-6 w-6 animate-spin text-gray-400" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg></div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-center"><div><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 mb-3"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" /></svg></div><p className="text-sm text-gray-500">No messages yet. Start the conversation!</p></div></div>
          ) : (
            <div className="space-y-1">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} currentUserId={user?.id || ""} onReply={(id) => { setReplyTo(id); setInput(""); }} onFlag={handleFlag} />
              ))}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        {replyTo && (
          <div className="border-t border-indigo-200 bg-indigo-50 px-4 py-2 sm:px-6">
            <div className="flex items-center gap-2 text-sm"><span className="text-indigo-700">Replying to a message</span><button onClick={() => setReplyTo(null)} className="text-indigo-500 hover:text-indigo-700 text-xs font-medium">Cancel</button></div>
          </div>
        )}
        {error && <div className="bg-red-50 border-t border-red-200 px-4 py-2"><p className="text-sm text-red-600">{error}</p></div>}
        <div className="border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }} placeholder={replyTo ? "Write a reply..." : `Message #${channelInfo.name.toLowerCase()}...`} className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none" maxLength={2000} disabled={sending} />
            <button onClick={handleSend} disabled={!input.trim() || sending} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm">{sending ? <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> : <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" /></svg>}</button>
          </div>
          <p className="mt-1.5 text-xs text-gray-400">{input.length}/2000</p>
        </div>
      </div>
    </>
  );
}

// Message Bubble
function MessageBubble({ msg, currentUserId, onReply, onFlag }: { msg: CommunityMessage & { replies: CommunityMessage[] }; currentUserId: string; onReply: (id: string) => void; onFlag: (id: string) => void }) {
  const [showActions, setShowActions] = useState(false);
  const initials = (msg.user_name || "?").split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  const isOwn = msg.user_id === currentUserId;

  return (
    <div className={`group rounded-lg px-4 py-3 transition-colors hover:bg-gray-50 ${msg.is_flagged ? "opacity-50" : ""}`} onMouseEnter={() => setShowActions(true)} onMouseLeave={() => setShowActions(false)}>
      <div className="flex items-start gap-3">
        <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${isOwn ? "bg-indigo-600 text-white" : "bg-indigo-100 text-indigo-700"}`}>{initials}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-sm font-semibold text-gray-900">{msg.user_name || "Unknown"}</span>
            {msg.user_role && <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">{msg.user_role.replace(/-/g, " ")}</span>}
            {msg.user_state && <span className="text-xs text-gray-400">{msg.user_state}</span>}
            <span className="text-xs text-gray-400">{formatTime(msg.created_at)}</span>
            {msg.is_flagged ? <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-xs text-red-600">🚩 Flagged</span> : null}
          </div>
          <p className="mt-1 text-sm text-gray-800 whitespace-pre-wrap break-words">{msg.content}</p>
          {showActions && (
            <div className="mt-1.5 flex items-center gap-3">
              <button onClick={() => onReply(msg.id)} className="text-xs text-gray-400 hover:text-indigo-600 transition-colors">Reply</button>
              {!msg.is_flagged && <button onClick={() => onFlag(msg.id)} className="text-xs text-gray-400 hover:text-red-600 transition-colors">Flag</button>}
            </div>
          )}
          {msg.replies.length > 0 && (
            <div className="mt-3 ml-2 border-l-2 border-indigo-200 pl-4 space-y-2">
              {msg.replies.map((reply) => (
                <div key={reply.id} className={reply.is_flagged ? "opacity-50" : ""}>
                  <div className="flex items-baseline gap-2"><span className="text-sm font-semibold text-gray-900">{reply.user_name || "Unknown"}</span>{reply.user_role && <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-xs text-gray-600">{reply.user_role.replace(/-/g, " ")}</span>}<span className="text-xs text-gray-400">{formatTime(reply.created_at)}</span>{reply.is_flagged ? <span className="text-xs text-red-600">🚩</span> : null}</div>
                  <p className="mt-0.5 text-sm text-gray-800 whitespace-pre-wrap break-words">{reply.content}</p>
                  {showActions && !reply.is_flagged && <button onClick={() => onFlag(reply.id)} className="mt-1 text-xs text-gray-400 hover:text-red-600 transition-colors">Flag</button>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
